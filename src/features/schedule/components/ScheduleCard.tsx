'use client';

import { Calendar, MapPin, Trash2, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatDate, formatTimeRange } from '../lib/utils';
import type { Schedule, ScheduleWithEmployee } from '../types';

interface ScheduleCardProps {
  schedule: ScheduleWithEmployee | Schedule;
  isManager?: boolean;
  onEdit?: (schedule: Schedule) => void;
  onDelete?: (scheduleId: string) => void;
}

export function ScheduleCard({
  schedule,
  isManager = false,
  onEdit,
  onDelete,
}: ScheduleCardProps) {
  const employee = 'employee' in schedule ? schedule.employee : null;
  const displayName = employee?.name || employee?.email || '직원';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return '완료';
      case 'cancelled':
        return '취소됨';
      default:
        return '예정됨';
    }
  };

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="space-y-3">
        {/* Employee Name */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold text-gray-900">{displayName}</p>
            <p className="text-sm text-gray-600">{employee?.email}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(schedule.status)}`}>
            {getStatusLabel(schedule.status)}
          </span>
        </div>

        {/* Date and Time */}
        <div className="flex items-center gap-2 text-gray-700">
          <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
          <span className="text-sm">{formatDate(schedule.date)}</span>
          <span className="text-gray-400">•</span>
          <span className="text-sm font-medium">{formatTimeRange(schedule.startTime, schedule.endTime)}</span>
        </div>

        {/* Location */}
        {schedule.location && (
          <div className="flex items-center gap-2 text-gray-700">
            <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0" />
            <span className="text-sm">{schedule.location}</span>
          </div>
        )}

        {/* Notes */}
        {schedule.notes && <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded border border-gray-200">{schedule.notes}</p>}

        {/* Actions */}
        {isManager && (onEdit || onDelete) && (
          <div className="flex gap-2 pt-2 border-t border-gray-200">
            {onEdit && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onEdit(schedule as Schedule)}
                className="flex-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              >
                <Edit2 className="w-4 h-4 mr-1" />
                수정
              </Button>
            )}
            {onDelete && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onDelete(schedule.id)}
                className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                삭제
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
