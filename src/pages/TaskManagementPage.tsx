import React from 'react';
import { Header } from '../components/Header';
import { UserSelector } from '../components/UserSelector';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';

export const TaskManagementPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* User Selector */}
      <UserSelector />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Create Task Section */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Create a new task
            </h2>
            <TaskForm />
          </section>

          {/* Tasks List Section */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Your Tasks
            </h2>
            <TaskList />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="border-t border-slate-800 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-white font-semibold mb-2">About Task Manager</h3>
                <p className="text-sm">
                  A simple yet powerful task management solution with complete audit trails
                  to track every change and who made it.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-2">Features</h3>
                <ul className="text-sm space-y-1">
                  <li>✓ Create and manage tasks</li>
                  <li>✓ Track status changes with audit logs</li>
                  <li>✓ View complete change history</li>
                  <li>✓ Responsive design</li>
                </ul>
              </div>
            </div>
            <div className="text-center text-xs border-t border-slate-800 pt-4">
              <p>© 2026 Task Manager. Built with React + TypeScript + Tailwind CSS</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
