'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Task } from '@/lib/types';

interface KanbanBoardProps {
  tasks: Task[];
}

const STATUSES = [
  { key: 'backlog', label: 'Backlog', color: 'bg-gray-100' },
  { key: 'in-progress', label: 'In progress', color: 'bg-blue-100' },
  { key: 'review', label: 'Review', color: 'bg-purple-100' },
  { key: 'completed', label: 'Completed', color: 'bg-green-100' },
];

export function KanbanBoard({ tasks }: KanbanBoardProps) {
  const tasksByStatus = STATUSES.map((status) => ({
    ...status,
    tasks: tasks.filter((task) => task.status === (status.key as any)),
  }));

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'Urgent':
        return 'bg-red-100 text-red-700';
      case 'High':
        return 'bg-orange-100 text-orange-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'Low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="grid grid-cols-4 gap-4 pb-4">
      {tasksByStatus.map((status) => (
        <div key={status.key} className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              {status.label}
            </h3>
            <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
              {status.tasks.length}
            </span>
          </div>

          <div className={`${status.color} rounded-lg p-3 min-h-96 space-y-3`}>
            {status.tasks.map((task) => (
              task.title && task.clientName && (
                <Card key={task.id} className="bg-white p-3 hover:shadow-md transition-shadow cursor-move">
                  <p className="text-sm font-medium text-foreground mb-2">{task.title}</p>
                  {task.clientName && (
                    <p className="text-xs text-muted-foreground mb-3">Client: {task.clientName}</p>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className={`${getPriorityStyles(task.priority)} text-xs`}>
                      {task.priority}
                    </Badge>
                    {task.dueDate && <span className="text-xs text-muted-foreground">Due: {task.dueDate}</span>}
                  </div>
                </Card>
              )
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
