'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { ScheduleFormSchema, type ScheduleFormInput } from '../schema';
import type { Schedule } from '../types';

interface ScheduleFormProps {
  employees: Array<{ id: string; name?: string; email: string }>;
  schedule?: Schedule; // For edit mode
  onSubmit: (data: ScheduleFormInput) => Promise<void>;
  onCancel: () => void;
}

export function ScheduleForm({
  employees,
  schedule,
  onSubmit,
  onCancel,
}: ScheduleFormProps) {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ScheduleFormInput>({
    resolver: zodResolver(ScheduleFormSchema),
    defaultValues: schedule
      ? {
          employeeId: schedule.employeeId,
          date: schedule.date,
          startTime: schedule.startTime,
          endTime: schedule.endTime,
          location: schedule.location || '',
          notes: schedule.notes || '',
        }
      : undefined,
  });

  const handleFormSubmit = async (data: ScheduleFormInput) => {
    try {
      await onSubmit(data);
      onCancel(); // Close form after successful submit
    } catch (error) {
      const message = error instanceof Error ? error.message : '오류가 발생했습니다';
      toast({
        description: message,
        variant: 'destructive',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Employee Select */}
      <div className="space-y-3">
        <Label htmlFor="employeeId" className="text-gray-700 font-medium">
          직원 선택 *
        </Label>
        <select
          id="employeeId"
          disabled={isSubmitting}
          {...register('employeeId')}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-white hover:bg-gray-50 disabled:opacity-50"
        >
          <option value="">직원을 선택하세요</option>
          {employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.name || employee.email}
            </option>
          ))}
        </select>
        {errors.employeeId && (
          <p className="text-sm text-red-500 font-medium">{errors.employeeId.message}</p>
        )}
      </div>

      {/* Date Input */}
      <div className="space-y-3">
        <Label htmlFor="date" className="text-gray-700 font-medium">
          날짜 *
        </Label>
        <Input
          id="date"
          type="date"
          disabled={isSubmitting}
          {...register('date')}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-gray-50 hover:bg-white disabled:opacity-50"
        />
        {errors.date && <p className="text-sm text-red-500 font-medium">{errors.date.message}</p>}
      </div>

      {/* Time Inputs */}
      <div className="grid grid-cols-2 gap-4">
        {/* Start Time */}
        <div className="space-y-3">
          <Label htmlFor="startTime" className="text-gray-700 font-medium">
            시작 시간 *
          </Label>
          <Input
            id="startTime"
            type="time"
            disabled={isSubmitting}
            {...register('startTime')}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-gray-50 hover:bg-white disabled:opacity-50"
          />
          {errors.startTime && (
            <p className="text-sm text-red-500 font-medium">{errors.startTime.message}</p>
          )}
        </div>

        {/* End Time */}
        <div className="space-y-3">
          <Label htmlFor="endTime" className="text-gray-700 font-medium">
            종료 시간 *
          </Label>
          <Input
            id="endTime"
            type="time"
            disabled={isSubmitting}
            {...register('endTime')}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-gray-50 hover:bg-white disabled:opacity-50"
          />
          {errors.endTime && (
            <p className="text-sm text-red-500 font-medium">{errors.endTime.message}</p>
          )}
        </div>
      </div>

      {/* Location Input */}
      <div className="space-y-3">
        <Label htmlFor="location" className="text-gray-700 font-medium">
          장소
        </Label>
        <Input
          id="location"
          type="text"
          placeholder="예: 매장1호점"
          disabled={isSubmitting}
          {...register('location')}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-gray-50 hover:bg-white disabled:opacity-50"
        />
        {errors.location && (
          <p className="text-sm text-red-500 font-medium">{errors.location.message}</p>
        )}
      </div>

      {/* Notes Input */}
      <div className="space-y-3">
        <Label htmlFor="notes" className="text-gray-700 font-medium">
          메모
        </Label>
        <textarea
          id="notes"
          placeholder="추가 설명이나 요청사항..."
          disabled={isSubmitting}
          {...register('notes')}
          rows={3}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-gray-50 hover:bg-white disabled:opacity-50 resize-none"
        />
        {errors.notes && <p className="text-sm text-red-500 font-medium">{errors.notes.message}</p>}
      </div>

      {/* Form Actions */}
      <div className="flex gap-3 pt-4">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              {schedule ? '수정 중...' : '생성 중...'}
            </span>
          ) : schedule ? (
            '수정'
          ) : (
            '생성'
          )}
        </Button>
        <Button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          variant="outline"
          className="flex-1 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          취소
        </Button>
      </div>
    </form>
  );
}
