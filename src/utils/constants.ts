import type { User } from '../types';

export const AVAILABLE_USERS: User[] = [
  { id: '1', name: 'John Doe', email: 'john.doe@example.com' },
  { id: '2', name: 'Jane Smith', email: 'jane.smith@example.com' },
  { id: '3', name: 'Mike Johnson', email: 'mike.johnson@example.com' },
  { id: '4', name: 'Sarah Williams', email: 'sarah.williams@example.com' },
  { id: '5', name: 'Tom Brown', email: 'tom.brown@example.com' },
];

export const STATUS_FLOW = {
  to_do: 'pending',
  pending: 'in_progress',
  in_progress: 'done',
  done: null, // Can't change from done
} as const;

export const STATUS_LABELS = {
  to_do: 'To Do',
  pending: 'Pending',
  in_progress: 'In Progress',
  done: 'Done',
} as const;
