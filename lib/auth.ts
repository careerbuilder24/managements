import type { User, RolePermissions, UserRole } from './types';

export const ROLE_PERMISSIONS: RolePermissions = {
  admin: {
    canViewAllTasks: true,
    canViewAllUsers: true,
    canAssignTasks: true,
    canDeleteTasks: true,
    canCreateReports: true,
    canManageUsers: true,
  },
  manager: {
    canViewAllTasks: true,
    canViewAllUsers: true,
    canAssignTasks: true,
    canDeleteTasks: true,
    canCreateReports: true,
    canManageUsers: false,
  },
  agent: {
    canViewAllTasks: false,
    canViewAllUsers: false,
    canAssignTasks: false,
    canDeleteTasks: false,
    canCreateReports: false,
    canManageUsers: false,
  },
  customer: {
    canViewAllTasks: false,
    canViewAllUsers: false,
    canAssignTasks: false,
    canDeleteTasks: false,
    canCreateReports: false,
    canManageUsers: false,
  },
};

// Mock users for demonstration
export const MOCK_USERS: { [key: string]: User & { password: string } } = {
  'admin@overlay.com': {
    id: '1',
    email: 'admin@overlay.com',
    name: 'Admin User',
    role: 'admin',
    workspace: 'John\'s workspace',
    password: 'admin123',
  },
  'manager@overlay.com': {
    id: '2',
    email: 'manager@overlay.com',
    name: 'Manager User',
    role: 'manager',
    workspace: 'John\'s workspace',
    password: 'manager123',
  },
  'agent@overlay.com': {
    id: '3',
    email: 'agent@overlay.com',
    name: 'Agent User',
    role: 'agent',
    workspace: 'John\'s workspace',
    password: 'agent123',
  },
  'customer@overlay.com': {
    id: '4',
    email: 'customer@overlay.com',
    name: 'Customer User',
    role: 'customer',
    workspace: 'John\'s workspace',
    password: 'customer123',
  },
};

export function validateCredentials(email: string, password: string): User | null {
  const user = MOCK_USERS[email];
  if (user && user.password === password) {
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  return null;
}

export function hasPermission(role: UserRole, permission: keyof (typeof ROLE_PERMISSIONS)[UserRole]): boolean {
  return ROLE_PERMISSIONS[role][permission];
}
