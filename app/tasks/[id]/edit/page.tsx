'use client';

import { useRouter, useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Task } from '../../../../types';
import { apiClient } from '../../../../lib/api';
import { TaskForm } from '../../../../components/tasks/task-form';
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';

export default function EditTaskPage() {
  const router = useRouter();
  const params = useParams();
  const taskId = params.id as string;
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const userId = localStorage.getItem('current_user')
          ? JSON.parse(localStorage.getItem('current_user')!).id
          : null;
        
        if (!userId) {
          setError('User not found');
          setLoading(false);
          return;
        }

        const response = await apiClient.getTask(userId, taskId);
        setTask(response.task);
      } catch (error) {
        setError((error as Error).message || 'Failed to load task');
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [taskId]);

  const handleSubmit = async (taskData: Partial<Task>) => {
    try {
      const userId = localStorage.getItem('current_user')
        ? JSON.parse(localStorage.getItem('current_user')!).id
        : null;
      
      if (!userId) {
        setError('User not found');
        return;
      }

      await apiClient.updateTask(userId, taskId, taskData);
      router.push('/dashboard');
      router.refresh();
    } catch (error) {
      setError((error as Error).message || 'Failed to update task');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-text-secondary">Loading task...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center p-6 bg-background border border-border rounded-lg max-w-md">
          <h2 className="text-xl font-bold text-text-primary mb-2">Error Loading Task</h2>
          <p className="text-text-secondary mb-4">{error}</p>
          <button 
            onClick={() => router.back()}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-hover"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Edit Task</CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="bg-error/10 text-error p-3 rounded-md mb-4">
              {error}
            </div>
          )}
          
          {task && (
            <TaskForm 
              task={task}
              onSubmit={handleSubmit} 
              onCancel={() => router.back()} 
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}