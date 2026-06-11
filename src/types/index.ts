export type TaskStatus = 'to_do' | 'pending' | 'in_progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  taskId: string;
  actor: string;
  previousStatus: TaskStatus;
  newStatus: TaskStatus;
  timestamp: string;
  changedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
