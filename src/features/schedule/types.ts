// Core schedule entity
export interface Schedule {
  id: string;
  managerId: string;
  employeeId: string;
  date: string; // ISO date string (YYYY-MM-DD)
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
  location?: string;
  notes?: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

// Schedule with employee information
export interface ScheduleWithEmployee extends Schedule {
  employee: {
    id: string;
    name?: string;
    email: string;
  };
}

// Filter options for schedule queries
export interface ScheduleFilters {
  employeeId?: string;
  startDate?: string;
  endDate?: string;
  status?: Schedule['status'];
}

// Week view data
export interface WeekSchedule {
  weekStart: string;
  weekEnd: string;
  schedules: ScheduleWithEmployee[];
}
