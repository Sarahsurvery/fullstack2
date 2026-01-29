import React from 'react';
import { Task } from '../../types';
import { Button } from '../../ui/button';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (taskId: string) => void;
  onEdit: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

export const TaskItem = ({ task, onToggleComplete, onEdit, onDelete }: TaskItemProps) => {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  return (
    <div 
      className={`border border-border rounded-lg p-4 flex items-start gap-3 ${
        task.completed ? 'bg-success/10' : 'bg-background'
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
        className="mt-1 h-5 w-5 rounded border-border text-primary focus:ring-primary"
      />
      
      <div className="flex-1 min-w-0">
        <h3 
          className={`font-medium truncate ${
            task.completed 
              ? 'text-text-disabled line-through' 
              : 'text-text-primary'
          }`}
        >
          {task.title}
        </h3>
        
        {task.description && (
          <p className="text-text-secondary text-sm mt-1 truncate">
            {task.description}
          </p>
        )}
        
        <div className="flex items-center gap-2 mt-2 text-xs text-text-secondary">
          {task.priority && (
            <span 
              className={`px-2 py-1 rounded-full ${
                task.priority === 'high' 
                  ? 'bg-error/20 text-error' 
                  : task.priority === 'medium' 
                    ? 'bg-warning/20 text-warning' 
                    : 'bg-success/20 text-success'
              }`}
            >
              {task.priority}
            </span>
          )}
          
          {task.dueDate && (
            <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
          )}
        </div>
      </div>
      
      <div className="flex gap-2">
        <Button 
          variant="secondary" 
          size="sm"
          onClick={() => onEdit(task.id)}
        >
          Edit
        </Button>
        <Button 
          variant="destructive" 
          size="sm"
          onClick={handleDelete}
        >
          Delete
        </Button>
      </div>
    </div>
  );
};