-- Add manager_id column to user_profiles table
ALTER TABLE public.user_profiles
ADD COLUMN manager_id uuid REFERENCES public.user_profiles(id) ON DELETE SET NULL;

CREATE INDEX idx_user_profiles_manager_id ON public.user_profiles(manager_id);

-- Create schedules table
CREATE TABLE public.schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  manager_id uuid NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  employee_id uuid NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  date date NOT NULL,
  start_time time NOT NULL,
  end_time time NOT NULL,
  location text,
  notes text,
  status text NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  created_at timestamptz DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamptz DEFAULT timezone('utc'::text, now()) NOT NULL,

  -- Constraint: start_time must be before end_time
  CONSTRAINT valid_time_range CHECK (start_time < end_time)
);

-- Indexes for performance
CREATE INDEX idx_schedules_employee_id ON public.schedules(employee_id);
CREATE INDEX idx_schedules_manager_id ON public.schedules(manager_id);
CREATE INDEX idx_schedules_date ON public.schedules(date);
CREATE INDEX idx_schedules_employee_date ON public.schedules(employee_id, date);

-- Enable Row Level Security
ALTER TABLE public.schedules ENABLE ROW LEVEL SECURITY;

-- RLS Policies for managers to view schedules for their team
CREATE POLICY "Managers can view their team's schedules"
  ON public.schedules FOR SELECT
  USING (
    manager_id = auth.uid()
    OR
    EXISTS (
      SELECT 1 FROM public.user_profiles
      WHERE id = schedules.employee_id
      AND manager_id = auth.uid()
    )
  );

-- RLS Policies for managers to create schedules for their team
CREATE POLICY "Managers can create schedules for their team"
  ON public.schedules FOR INSERT
  WITH CHECK (
    manager_id = auth.uid()
    AND
    EXISTS (
      SELECT 1 FROM public.user_profiles
      WHERE id = schedules.employee_id
      AND manager_id = auth.uid()
    )
  );

-- RLS Policies for managers to update schedules they created
CREATE POLICY "Managers can update their schedules"
  ON public.schedules FOR UPDATE
  USING (manager_id = auth.uid())
  WITH CHECK (manager_id = auth.uid());

-- RLS Policies for managers to delete schedules they created
CREATE POLICY "Managers can delete their schedules"
  ON public.schedules FOR DELETE
  USING (manager_id = auth.uid());

-- RLS Policies for employees to view their own schedules
CREATE POLICY "Employees can view their schedules"
  ON public.schedules FOR SELECT
  USING (employee_id = auth.uid());

-- Trigger for updated_at timestamp
CREATE TRIGGER handle_schedules_updated_at
  BEFORE UPDATE ON public.schedules
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
