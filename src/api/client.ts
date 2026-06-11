import type { Task, AuditLog, User, TaskStatus } from '../types';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api';

// simple junior-friendly response shape
type SimpleResult<T> = { ok: true; data: T } | { ok: false; error: string };

async function safeParse<T>(res: Response): Promise<SimpleResult<T>> {
  const text = await res.text();
  let body: any = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch (e) {
    body = text;
  }
  if (res.ok) return { ok: true, data: body } as any;
  return { ok: false, error: (body && body.error) || res.statusText || 'Unknown error' };
}

async function request<T>(input: RequestInfo, init?: RequestInit): Promise<SimpleResult<T>> {
  try {
    const res = await fetch(input, init);
    return safeParse<T>(res);
  } catch (error: any) {
    return { ok: false, error: error?.message || 'Network error' };
  }
}

export async function getTasks(): Promise<SimpleResult<Task[]>> {
  return request<Task[]>(`${API_BASE}/tasks`);
}

export async function createTask(payload: { title: string; description?: string; createdBy: string }): Promise<SimpleResult<Task>> {
  return request<Task>(`${API_BASE}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function updateTaskStatus(id: string, payload: { newStatus: TaskStatus; actorId: string }): Promise<SimpleResult<{ task: Task; auditLog: AuditLog }>> {
  return request<{ task: Task; auditLog: AuditLog }>(`${API_BASE}/tasks/${id}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function deleteTask(id: string): Promise<SimpleResult<null>> {
  return request<null>(`${API_BASE}/tasks/${id}`, { method: 'DELETE' });
}

export async function getAuditLogs(taskId: string): Promise<SimpleResult<AuditLog[]>> {
  return request<AuditLog[]>(`${API_BASE}/tasks/${taskId}/audit-logs`);
}

export async function getUsers(): Promise<SimpleResult<User[]>> {
  const res = await fetch(`${API_BASE}/users`);
  return safeParse<User[]>(res);
}

export type { SimpleResult };
