import React, { useState } from 'react';
import type { Task, AuditLog } from '../types';
import { AVAILABLE_USERS } from '../utils/constants';
import { useTaskContext } from '../context/TaskContext';
import { AvatarBadge } from './AvatarBadge';
import { StatusBadge } from './StatusBadge';
import { StatusButton } from './StatusButton';
import { AuditLogModal } from './AuditLogModal';
import { formatDateShort } from '../utils/helpers';

interface TaskCardProps {
  task: Task;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const { updateTaskStatus, deleteTask, getTaskAuditLogs, fetchTaskAuditLogs, updatingIds, deletingIds } = useTaskContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);
  const [logsError, setLogsError] = useState<string | null>(null);
  const cachedLogs = getTaskAuditLogs(task.id);
  const createdByUser = AVAILABLE_USERS.find((u) => u.id === task.createdBy);

  const handleStatusChange = (newStatus: Parameters<typeof updateTaskStatus>[1]) => {
    updateTaskStatus(task.id, newStatus);
  };

  React.useEffect(() => {
    if (!isModalOpen || logs.length > 0) return;
    setLogsLoading(true);
    setLogsError(null);
    fetchTaskAuditLogs(task.id)
      .then(() => {
        setLogs(getTaskAuditLogs(task.id));
      })
      .catch((err) => {
        setLogsError(err?.message || 'Unable to load audit history');
      })
      .finally(() => setLogsLoading(false));
  }, [isModalOpen, task.id, fetchTaskAuditLogs, getTaskAuditLogs, logs.length]);

  return (
    <>
      <div className="bg-white rounded-lg border border-slate-200 hover:shadow-lg transition-all duration-300 overflow-hidden">
        {/* Card Header with Task Title */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {task.title}
              </h3>
              <p className="text-slate-600 text-sm line-clamp-2">
                {task.description}
              </p>
            </div>
            <StatusBadge status={task.status} />
          </div>
        </div>

        {/* Card Body */}
        <div className="px-6 py-4 space-y-4">
          {/* Metadata */}
          <div className="grid grid-cols-2 gap-4 text-xs text-slate-600">
            <div>
              <p className="text-slate-500 font-medium">Created By</p>
              <div className="flex items-center gap-2 mt-2">
                <AvatarBadge name={createdByUser?.name || 'Unknown'} size="sm" />
                <span className="font-medium">{createdByUser?.name}</span>
              </div>
            </div>
            <div>
              <p className="text-slate-500 font-medium">Created Date</p>
              <p className="mt-2 font-medium">{formatDateShort(task.createdAt)}</p>
            </div>
          </div>

          {/* Change Log Info */}
          <div className="bg-slate-50 rounded-lg p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-slate-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm text-slate-700">
                {cachedLogs.length} status change{cachedLogs.length !== 1 ? 's' : ''}
              </span>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
            >
              View History
            </button>
          </div>
        </div>

        {/* Card Footer - Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          <StatusButton
            currentStatus={task.status}
            onStatusChange={handleStatusChange}
            disabled={!!(updatingIds && updatingIds[task.id]) || !!(deletingIds && deletingIds[task.id])}
          />
          <button
            onClick={() => deleteTask(task.id)}
            disabled={!!(deletingIds && deletingIds[task.id])}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {deletingIds && deletingIds[task.id] ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      <AuditLogModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        logs={logs}
        taskTitle={task.title}
        loading={logsLoading}
        error={logsError}
      />
    </>
  );
};
