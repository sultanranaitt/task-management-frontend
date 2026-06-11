import React from 'react';
import type { TaskStatus } from '../types';
import { STATUS_FLOW, STATUS_LABELS } from '../utils/constants';

interface StatusButtonProps {
  currentStatus: TaskStatus;
  onStatusChange: (newStatus: TaskStatus) => void;
  disabled?: boolean;
}

export const StatusButton: React.FC<StatusButtonProps> = ({
  currentStatus,
  onStatusChange,
  disabled = false,
}) => {
  const nextStatus = STATUS_FLOW[currentStatus];

  if (!nextStatus) {
    return (
      <button
        disabled
        className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm font-medium cursor-not-allowed"
      >
        Completed
      </button>
    );
  }

  const buttonConfig: Record<TaskStatus, string> = {
    to_do: 'bg-slate-500 hover:bg-slate-600',
    pending: 'bg-yellow-500 hover:bg-yellow-600',
    in_progress: 'bg-blue-500 hover:bg-blue-600',
    done: 'bg-slate-500 hover:bg-slate-600',
  };

  const config = buttonConfig[currentStatus];

  return (
    <button
      onClick={() => onStatusChange(nextStatus as TaskStatus)}
      disabled={disabled}
      className={`px-4 py-2 ${config} text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      Move to {STATUS_LABELS[nextStatus]}
    </button>
  );
};
