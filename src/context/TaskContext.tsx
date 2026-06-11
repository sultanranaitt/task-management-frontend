import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Task, AuditLog, TaskStatus } from '../types';
import { STATUS_FLOW } from '../utils/constants';
import { getTasks, createTask as apiCreateTask, updateTaskStatus as apiUpdateTaskStatus, deleteTask as apiDeleteTask, getAuditLogs as apiGetAuditLogs } from '../api/client';

interface TaskContextType {
  tasks: Task[];
  auditLogs: AuditLog[];
  currentUser: string;
  setCurrentUser: (userId: string) => void;
  createTask: (title: string, description: string) => void;
  updateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  deleteTask: (taskId: string) => void;
  getTaskAuditLogs: (taskId: string) => AuditLog[];
  fetchTaskAuditLogs: (taskId: string) => Promise<void>;
  tasksLoading?: boolean;
  creating?: boolean;
  updatingIds?: Record<string, boolean>;
  deletingIds?: Record<string, boolean>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [currentUser, setCurrentUser] = useState<string>('1');
  const [tasksLoading, setTasksLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [updatingIds, setUpdatingIds] = useState<Record<string, boolean>>({});
  const [deletingIds, setDeletingIds] = useState<Record<string, boolean>>({});
  

  // Load data from API on mount
  useEffect(() => {
    let mounted = true;
    setTasksLoading(true);
    async function load() {
      const res = await getTasks();
      if (!mounted) return;
      if (res.ok) {
        setTasks(res.data || []);
      } else {
        console.error('Failed to load tasks', res.error);
      }
      setTasksLoading(false);
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const createTask = (title: string, description: string) => {
    setCreating(true);
    apiCreateTask({ title, description, createdBy: currentUser })
      .then((res) => {
        if (res.ok) {
          setTasks((prev) => [res.data, ...prev]);
        } else {
          console.error('Create task error:', res.error);
        }
      })
      .finally(() => setCreating(false));
  };

  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    // Idempotent: no-op
    if (task.status === newStatus) return;

    // Validate status flow
    const nextStatus = STATUS_FLOW[task.status as keyof typeof STATUS_FLOW];
    if (nextStatus !== newStatus) {
      console.warn(`Invalid status transition: ${task.status} -> ${newStatus}`);
      return;
    }

    // Mark updating
    setUpdatingIds((prev) => ({ ...prev, [taskId]: true }));

    apiUpdateTaskStatus(taskId, { newStatus, actorId: currentUser }).then((res) => {
      if (res.ok) {
        setTasks((prev) => prev.map((t) => (t.id === taskId ? res.data.task : t)));
        // append audit log
        setAuditLogs((prev) => [...prev, res.data.auditLog]);
      } else {
        console.error('Update status error:', res.error);
      }
    })
      .finally(() =>
        setUpdatingIds((prev) => {
          const copy = { ...prev };
          delete copy[taskId];
          return copy;
        })
      );
  };

  const deleteTask = (taskId: string) => {
    setDeletingIds((prev) => ({ ...prev, [taskId]: true }));
    apiDeleteTask(taskId)
      .then((res) => {
        if (res.ok) {
          setTasks((prev) => prev.filter((t) => t.id !== taskId));
        } else {
          console.error('Delete task error:', res.error);
        }
      })
      .finally(() =>
        setDeletingIds((prev) => {
          const copy = { ...prev };
          delete copy[taskId];
          return copy;
        })
      );
  };

  const getTaskAuditLogs = (taskId: string): AuditLog[] => {
    return auditLogs
      .filter((log) => log.taskId === taskId)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  };

  const fetchTaskAuditLogs = async (taskId: string) => {
    const res = await apiGetAuditLogs(taskId);
    if (res.ok) {
      setAuditLogs((prev) => {
        const others = prev.filter((l) => l.taskId !== taskId);
        return [...others, ...res.data.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())];
      });
    } else {
      console.error('Fetch audit logs error:', res.error);
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        auditLogs,
        currentUser,
        setCurrentUser,
        createTask,
        updateTaskStatus,
        deleteTask,
        getTaskAuditLogs,
        fetchTaskAuditLogs,
        tasksLoading,
        creating,
        updatingIds,
        deletingIds,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within TaskProvider');
  }
  return context;
};
