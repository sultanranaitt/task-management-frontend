import React from 'react';
import type { AuditLog } from '../types';
import { AVAILABLE_USERS } from '../utils/constants';
import { AvatarBadge } from './AvatarBadge';
import { StatusBadge } from './StatusBadge';
import { formatDate } from '../utils/helpers';

interface AuditLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  logs: AuditLog[];
  taskTitle: string;
  loading?: boolean;
  error?: string | null;
}

export const AuditLogModal: React.FC<AuditLogModalProps> = ({
  isOpen,
  onClose,
  logs,
  taskTitle,
  loading = false,
  error = null,
}) => {
  if (!isOpen) return null;

  const getUserName = (userId: string) => {
    return AVAILABLE_USERS.find((u) => u.id === userId)?.name || 'Unknown User';
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">Change History</h2>
              <p className="text-blue-100 text-sm mt-1">{taskTitle}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(80vh-120px)] p-6">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-slate-500 text-lg">Loading audit history...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-500 text-lg">{error}</p>
              </div>
            ) : logs.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-500 text-lg">No change history yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {logs.map((log, index) => (
                  <div
                    key={log.id}
                    className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <AvatarBadge name={getUserName(log.actor)} size="sm" />
                        <div className="flex-1">
                          <p className="font-medium text-slate-900">
                            {getUserName(log.actor)}
                          </p>
                          <p className="text-sm text-slate-500 mt-1">
                            Changed status from{' '}
                            <StatusBadge status={log.previousStatus} /> to{' '}
                            <StatusBadge status={log.newStatus} />
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500 whitespace-nowrap">
                          {formatDate(log.timestamp)}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          Change #{index + 1}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-slate-200 px-6 py-4 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
