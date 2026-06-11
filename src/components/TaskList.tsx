import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { TaskCard } from './TaskCard';
import type { TaskStatus } from '../types';
import { STATUS_LABELS } from '../utils/constants';

export const TaskList: React.FC = () => {
  const { tasks, tasksLoading } = useTaskContext();
  const [filter, setFilter] = useState<TaskStatus | 'all'>('all');

  const filteredTasks =
    filter === 'all'
      ? tasks
      : tasks.filter((task) => task.status === filter);

  const statuses: (TaskStatus | 'all')[] = [
    'all',
    'to_do',
    'pending',
    'in_progress',
    'done',
  ];

  return (
    <div>
      {/* Filter Tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              filter === status
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {status === 'all'
              ? `All Tasks (${tasks.length})`
              : `${STATUS_LABELS[status]} (${tasks.filter((t) => t.status === status).length})`}
          </button>
        ))}
      </div>

      {/* Task Cards Grid */}
      {tasksLoading ? (
        <div className="text-center py-24">
          <div className="inline-flex items-center gap-2 text-slate-500">
            <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeDasharray="31.4 31.4" fill="none" />
            </svg>
            Loading tasks...
          </div>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="text-center py-16">
          <svg
            className="w-16 h-16 text-slate-300 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="text-lg font-semibold text-slate-900 mb-1">
            No tasks found
          </h3>
          <p className="text-slate-600">
            {filter === 'all'
              ? 'Create your first task to get started.'
              : `No tasks in ${STATUS_LABELS[filter as TaskStatus]} status yet.`}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
};
