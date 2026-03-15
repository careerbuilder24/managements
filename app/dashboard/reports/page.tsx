'use client';

import { Card } from '@/components/ui/card';
import { useAuth } from '@/app/auth-context';

export default function ReportsPage() {
  const { user } = useAuth();

  // Only allow admin and manager to view reports
  if (user?.role !== 'admin' && user?.role !== 'manager') {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <Card className="p-8 bg-white border-border/50">
          <p className="text-destructive text-center">You don't have permission to access reports.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-background p-8">
      <h1 className="text-3xl font-bold text-foreground mb-6">Reports</h1>
      <Card className="p-8 bg-white border-border/50">
        <p className="text-muted-foreground text-center">Reports management coming soon</p>
      </Card>
    </div>
  );
}
