export type UserRole = 'admin' | 'manager' | 'agent' | 'customer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  workspace?: string;
}

export interface Task {
  id: string;
  title: string;
  clientName: string;
  priority: 'Urgent' | 'High' | 'Medium' | 'Low';
  dueDate: string;
  status: 'backlog' | 'in-progress' | 'review' | 'completed';
  assignedTo?: string;
  assignedByEmail?: string;
  group: string;
}

export interface Group {
  id: string;
  name: string;
  color: string;
}

export type RolePermissions = {
  [key in UserRole]: {
    canViewAllTasks: boolean;
    canViewAllUsers: boolean;
    canAssignTasks: boolean;
    canDeleteTasks: boolean;
    canCreateReports: boolean;
    canManageUsers: boolean;
  };
};
