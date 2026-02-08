'use client';

import { useState } from 'react';
import ChatInterface from '@/components/ChatInterface';
import TodoList from '@/components/TodoList';
import RecurringTasksList from '@/components/RecurringTasksList';
import RecurringTaskForm from '@/components/RecurringTaskForm';
import AuthForm from '@/components/AuthForm';
import { useAuth } from '@/contexts/AuthContext';
import { RecurringRule } from '@/lib/api';

type Tab = 'tasks' | 'recurring' | 'chat';

export default function Home() {
  const { isAuthenticated, loading, user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('tasks');
  const [refreshKey, setRefreshKey] = useState(0);
  const [recurringRefreshKey, setRecurringRefreshKey] = useState(0);
  const [showRecurringForm, setShowRecurringForm] = useState(false);
  const [editingRule, setEditingRule] = useState<RecurringRule | null>(null);

  const handleTaskCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleRecurringCreated = () => {
    setRecurringRefreshKey(prev => prev + 1);
    setShowRecurringForm(false);
    setEditingRule(null);
  };

  const handleEditRule = (rule: RecurringRule) => {
    setEditingRule(rule);
    setShowRecurringForm(true);
  };

  const handleCloseForm = () => {
    setShowRecurringForm(false);
    setEditingRule(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthForm />;
  }

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                AI Todo Chatbot
              </h1>
              <p className="text-gray-600">
                Manage your tasks with the help of AI
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-2">
                Welcome, <span className="font-medium">{user?.email}</span>
              </p>
              <button
                onClick={logout}
                className="text-sm text-red-600 hover:text-red-800 underline"
              >
                Sign Out
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-6 border-b border-gray-300">
            <button
              onClick={() => setActiveTab('tasks')}
              className={`px-4 py-2 font-medium transition ${
                activeTab === 'tasks'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              📋 Tasks
            </button>
            <button
              onClick={() => setActiveTab('recurring')}
              className={`px-4 py-2 font-medium transition ${
                activeTab === 'recurring'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              🔄 Recurring
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-4 py-2 font-medium transition ${
                activeTab === 'chat'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              💬 AI Chat
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="grid grid-cols-1 gap-8">
          {activeTab === 'tasks' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <TodoList key={refreshKey} />
              <ChatInterface onTaskCreated={handleTaskCreated} />
            </div>
          )}

          {activeTab === 'recurring' && (
            <RecurringTasksList
              onCreateClick={() => setShowRecurringForm(true)}
              onEditClick={handleEditRule}
              refreshTrigger={recurringRefreshKey}
            />
          )}

          {activeTab === 'chat' && (
            <div className="max-w-3xl mx-auto">
              <ChatInterface onTaskCreated={handleTaskCreated} />
            </div>
          )}
        </div>

        <footer className="mt-8 text-center text-sm text-gray-500">
          <p>Powered by FastAPI & Next.js 16</p>
        </footer>
      </div>

      {/* Recurring Task Form Modal */}
      {showRecurringForm && (
        <RecurringTaskForm
          onClose={handleCloseForm}
          onSuccess={handleRecurringCreated}
          editRule={editingRule}
        />
      )}
    </main>
  );
}
