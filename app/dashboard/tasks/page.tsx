'use client';

import { useState } from 'react';
import { useAuth } from '@/app/auth-context';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, LayoutGrid, List } from 'lucide-react';
import { TaskList } from '@/components/dashboard/task-list';
import { KanbanBoard } from '@/components/dashboard/kanban-board';
import { MOCK_TASKS, MOCK_GROUPS } from '@/lib/mock-data';
import type { Task } from '@/lib/types';

export default function TasksPage() {
  const { user } = useAuth();
  const [view, setView] = useState<'list' | 'kanban' | 'calendar'>('list');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter tasks based on user role
  let filteredTasks = MOCK_TASKS;
  if (user?.role === 'agent') {
    filteredTasks = MOCK_TASKS.filter((task) => task.assignedTo === user.email);
  } else if (user?.role === 'customer') {
    filteredTasks = MOCK_TASKS.filter((task) => task.assignedByEmail === user.email);
  }

  // Apply search filter
  if (searchTerm) {
    filteredTasks = filteredTasks.filter(
      (task) =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.clientName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  const tasksByGroup = MOCK_GROUPS.map((group) => ({
    ...group,
    tasks: filteredTasks.filter((task) => task.group === group.name),
  }));

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Header */}
      <div className="border-b border-border/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button className="text-muted-foreground hover:text-foreground">←</button>
            <h1 className="text-2xl font-bold text-foreground">Tasks</h1>
          </div>
          <Input
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-56"
          />
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between">
          <Tabs defaultValue="list" className="w-full" onValueChange={(v) => setView(v as any)}>
            <TabsList className="bg-transparent border-b border-border/50 rounded-none p-0 h-auto gap-0">
              <TabsTrigger
                value="list"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
              >
                List
              </TabsTrigger>
              <TabsTrigger
                value="kanban"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
              >
                Kanban
              </TabsTrigger>
              <TabsTrigger
                value="calendar"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
              >
                Calendar
              </TabsTrigger>
            </TabsList>

            <TabsContent value="list" className="mt-6 space-y-6">
              {tasksByGroup.map(
                (group) =>
                  group.tasks.length > 0 && (
                    <TaskList key={group.id} tasks={group.tasks} groupTitle={group.name} />
                  )
              )}
            </TabsContent>

            <TabsContent value="kanban" className="mt-6">
              <KanbanBoard tasks={filteredTasks} />
            </TabsContent>

            <TabsContent value="calendar" className="mt-6 p-4">
              <div className="bg-secondary/20 rounded-lg p-8 text-center">
                <p className="text-muted-foreground">Calendar view coming soon</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
