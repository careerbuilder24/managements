'use client';

import { useAuth } from '@/app/auth-context';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MOCK_TASKS } from '@/lib/mock-data';
import { BarChart3, Users, CheckSquare, Briefcase } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    { icon: CheckSquare, label: 'Total Tasks', value: MOCK_TASKS.length, color: 'bg-blue-100' },
    { icon: Users, label: 'Team Members', value: 4, color: 'bg-purple-100' },
    { icon: Briefcase, label: 'Active Projects', value: 2, color: 'bg-orange-100' },
    { icon: BarChart3, label: 'Completion Rate', value: '65%', color: 'bg-green-100' },
  ];

  const recentTasks = MOCK_TASKS.slice(0, 5);

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">
            {user?.role === 'admin' && 'You have full access to all features and data.'}
            {user?.role === 'manager' && 'Manage your team and track project progress.'}
            {user?.role === 'agent' && 'View and manage your assigned tasks.'}
            {user?.role === 'customer' && 'Track your submitted tasks and requests.'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6 bg-white border-border/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Recent Tasks */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          <Card className="p-6 bg-white border-border/50">
            <h2 className="text-xl font-bold text-foreground mb-4">Recent Tasks</h2>
            <div className="space-y-3">
              {recentTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">{task.title}</p>
                    <p className="text-sm text-muted-foreground">{task.clientName}</p>
                  </div>
                  <Badge variant="outline">
                    {task.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Role Information */}
        <Card className="p-6 bg-primary/5 border-primary/20">
          <h3 className="font-semibold text-foreground mb-2">Your Role Permissions</h3>
          <div className="text-sm text-foreground/80">
            {user?.role === 'admin' && (
              <ul className="list-disc list-inside space-y-1">
                <li>Full access to all features</li>
                <li>Manage users and teams</li>
                <li>Create and view all reports</li>
              </ul>
            )}
            {user?.role === 'manager' && (
              <ul className="list-disc list-inside space-y-1">
                <li>View all team tasks</li>
                <li>Assign tasks to team members</li>
                <li>Generate team reports</li>
              </ul>
            )}
            {user?.role === 'agent' && (
              <ul className="list-disc list-inside space-y-1">
                <li>View your assigned tasks</li>
                <li>Update task status</li>
                <li>Collaborate with team members</li>
              </ul>
            )}
            {user?.role === 'customer' && (
              <ul className="list-disc list-inside space-y-1">
                <li>View your submitted tasks</li>
                <li>Track task progress</li>
                <li>Communicate with agents</li>
              </ul>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
