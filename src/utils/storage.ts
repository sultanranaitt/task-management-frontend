import type { Task, AuditLog } from '../types';

const TASKS_KEY = 'tasks';
const AUDIT_LOGS_KEY = 'auditLogs';

export const storage = {
  tasks: {
    get: (): Task[] => {
      const data = localStorage.getItem(TASKS_KEY);
      return data ? JSON.parse(data) : [];
    },
    set: (tasks: Task[]): void => {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    },
  },
  auditLogs: {
    get: (): AuditLog[] => {
      const data = localStorage.getItem(AUDIT_LOGS_KEY);
      return data ? JSON.parse(data) : [];
    },
    set: (logs: AuditLog[]): void => {
      localStorage.setItem(AUDIT_LOGS_KEY, JSON.stringify(logs));
    },
  },
  clear: (): void => {
    localStorage.removeItem(TASKS_KEY);
    localStorage.removeItem(AUDIT_LOGS_KEY);
  },
};
