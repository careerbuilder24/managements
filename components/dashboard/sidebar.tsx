
'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { User } from '@/lib/types';
import { useAuth } from '@/app/auth-context';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  CheckSquare,
  BarChart3,
  MessageSquare,
  Settings,
  HelpCircle,
  ChevronDown,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  user: User;
}

export function Sidebar({ user }: SidebarProps) {
  const { logout } = useAuth();
  const [expandedItems, setExpandedItems] = useState<string[]>(['Tasks']);

  const toggleExpand = (item: string) => {
    setExpandedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const navigationItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: Users, label: 'Leads', href: '/dashboard/leads' },
    { icon: Briefcase, label: 'Opportunities', href: '/dashboard/opportunities' },
    {
      icon: CheckSquare,
      label: 'Tasks',
      href: '/dashboard/tasks',
      subItems: ['Assignments', 'Calendar', 'Reminders'],
    },
    { icon: BarChart3, label: 'Reports', href: '/dashboard/reports' },
  ];

  const bottomItems = [
    { icon: MessageSquare, label: 'Contacts', count: 0 },
    { icon: MessageSquare, label: 'Messages', count: 6 },
  ];

  return (
    <div className="w-64 h-screen flex flex-col bg-gradient-to-b from-orange-200 via-orange-100 to-orange-50 border-r border-orange-100">

      {/* HEADER */}
      <div className="p-5">

        <div className="flex items-center gap-3 mb-6">

          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
            O
          </div>

          <div>
            <h2 className="font-semibold text-gray-800">Overlay</h2>
          </div>

        </div>

        {/* WORKSPACE CARD */}
        <div className="bg-white rounded-xl p-3 shadow-sm flex items-center gap-3">

          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm">
            W
          </div>

          <div>
            <p className="text-sm font-medium text-gray-800">{user.workspace}</p>
            <p className="text-xs text-gray-500">{user.name}</p>
          </div>

        </div>

      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">

        {navigationItems.map((item) => (
          <div key={item.label}>

            <div className="flex items-center justify-between">

              <Link href={item.href} className="flex-1">

                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-orange-200 transition">

                  <item.icon className="w-4 h-4 text-gray-600" />

                  <span className="text-gray-700">{item.label}</span>

                </button>

              </Link>

              {item.subItems && (
                <button
                  onClick={() => toggleExpand(item.label)}
                  className="p-2 rounded hover:bg-orange-200"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedItems.includes(item.label) ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              )}

            </div>

            {item.subItems && expandedItems.includes(item.label) && (
              <div className="ml-9 space-y-1">

                {item.subItems.map((subItem) => (
                  <button
                    key={subItem}
                    className="w-full text-left text-xs px-3 py-2 rounded hover:bg-orange-200 transition"
                  >
                    {subItem}
                  </button>
                ))}

              </div>
            )}

          </div>
        ))}

      </nav>

      {/* USERS */}
      <div className="px-3 py-4 border-t border-orange-100">

        <p className="text-xs font-semibold uppercase text-gray-500 px-3 mb-2">
          Users
        </p>

        {bottomItems.map((item) => (
          <button
            key={item.label}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-orange-200 transition"
          >

            <item.icon className="w-4 h-4 text-gray-600" />

            <span className="flex-1 text-left text-gray-700">
              {item.label}
            </span>

            {item.count > 0 && (
              <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                {item.count}
              </span>
            )}

          </button>
        ))}

      </div>

      {/* OTHER */}
      <div className="px-3 pb-4 space-y-1">

        <p className="text-xs font-semibold uppercase text-gray-500 px-3">
          Other
        </p>

        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-orange-200 text-sm">
          <Settings className="w-4 h-4 text-gray-600" />
          Configuration
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-orange-200 text-sm">
          <MessageSquare className="w-4 h-4 text-gray-600" />
          Invoice
        </button>

      </div>

      {/* FOOTER */}
      <div className="p-3 border-t border-orange-100 space-y-1">

        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-orange-200 text-sm">
          <HelpCircle className="w-4 h-4" />
          Help center
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-orange-200 text-sm">
          <Settings className="w-4 h-4" />
          Settings
        </button>

        <Button
          onClick={logout}
          variant="outline"
          className="w-full justify-start mt-2 text-red-600 border-red-200 hover:bg-red-50"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>

      </div>

    </div>
  );
}