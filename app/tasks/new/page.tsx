'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Task } from '../../../types';
import { apiClient } from '../../../lib/api';
import { TaskForm } from '../../../components/tasks/task-form';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';

export default function NewTaskPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (taskData: Partial<Task>) => {
    try {
      const userId = localStorage.getItem('current_user')
        ? JSON.parse(localStorage.getItem('current_user')!).id
        : null;
      
      if (!userId) {
        setError('User not found');
        return;
      }

      await apiClient.createTask(userId, taskData);
      router.push('/dashboard');
      router.refresh();
    } catch (error) {
      setError((error as Error).message || 'Failed to create task');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Create New Task</CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="bg-error/10 text-error p-3 rounded-md mb-4">
              {error}
            </div>
          )}
          
          <TaskForm 
            onSubmit={handleSubmit} 
            onCancel={() => router.back()} 
          />
        </CardContent>
      </Card>
    </div>
  );
}