import React, { useState, useEffect } from 'react';
import { Task, TaskFormState } from '../../types';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';

interface TaskFormProps {
  task?: Task;
  onSubmit: (taskData: Partial<Task>) => void;
  onCancel: () => void;
}

export const TaskForm = ({ task, onSubmit, onCancel }: TaskFormProps) => {
  const [formData, setFormData] = useState<TaskFormState>({
    title: task?.title || '',
    description: task?.description || '',
    dueDate: task?.dueDate ? new Date(task.dueDate) : null,
    priority: task?.priority || 'medium',
    errors: {},
    isSubmitting: false,
    submitSuccess: false,
  });

  useEffect(() => {
    if (task) {
      setFormData(prev => ({
        ...prev,
        title: task.title || '',
        description: task.description || '',
        dueDate: task.dueDate ? new Date(task.dueDate) : null,
        priority: task.priority || 'medium',
      }));
    }
  }, [task]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'dueDate' ? new Date(value) : value,
      errors: { ...prev.errors, [name]: undefined }
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: { [field: string]: string[] } = {};

    if (!formData.title.trim()) {
      newErrors.title = ['Title is required'];
    } else if (formData.title.length < 1 || formData.title.length > 100) {
      newErrors.title = ['Title must be between 1 and 100 characters'];
    }

    if (formData.dueDate && formData.dueDate < new Date()) {
      newErrors.dueDate = ['Due date must be in the future'];
    }

    setFormData(prev => ({ ...prev, errors: newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setFormData(prev => ({ ...prev, isSubmitting: true }));

    try {
      onSubmit({
        title: formData.title,
        description: formData.description,
        dueDate: formData.dueDate || undefined,
        priority: formData.priority,
      });
    } catch (error) {
      setFormData(prev => ({
        ...prev,
        isSubmitting: false,
        errors: { submit: [(error as Error).message] }
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {formData.errors.submit && (
        <div className="bg-error/10 text-error p-3 rounded-md text-sm">
          {formData.errors.submit[0]}
        </div>
      )}
      
      <Input
        label="Title *"
        name="title"
        type="text"
        value={formData.title}
        onChange={handleChange}
        error={formData.errors.title?.[0]}
        placeholder="Enter task title"
        required
      />
      
      <div>
        <label className="block text-sm font-medium text-text-primary mb-1">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="block w-full rounded-md border border-border px-3 py-2 text-text-primary shadow-sm placeholder:text-text-secondary focus:border-primary focus:ring-primary sm:text-sm"
          placeholder="Enter task description"
        />
        {formData.errors.description && (
          <p className="mt-1 text-sm text-error">{formData.errors.description[0]}</p>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Due Date
          </label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate ? formData.dueDate.toISOString().split('T')[0] : ''}
            onChange={handleChange}
            className="block w-full rounded-md border border-border px-3 py-2 text-text-primary shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          />
          {formData.errors.dueDate && (
            <p className="mt-1 text-sm text-error">{formData.errors.dueDate[0]}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Priority
          </label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="block w-full rounded-md border border-border px-3 py-2 text-text-primary shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>
      
      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={formData.isSubmitting}>
          {formData.isSubmitting 
            ? (task ? 'Updating...' : 'Creating...') 
            : (task ? 'Update Task' : 'Create Task')}
        </Button>
      </div>
    </form>
  );
};