'use client';

import { Card } from '@/components/ui/card';

export default function LeadsPage() {
  return (
    <div className="flex-1 flex flex-col bg-background p-8">
      <h1 className="text-3xl font-bold text-foreground mb-6">Leads</h1>
      <Card className="p-8 bg-white border-border/50">
        <p className="text-muted-foreground text-center">Leads management coming soon</p>
      </Card>
    </div>
  );
}
