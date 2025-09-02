'use client';

import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

interface WorkflowSuggestionCardProps {
  suggestion: string;
}

export function WorkflowSuggestionCard({ suggestion }: WorkflowSuggestionCardProps) {
  return (
    <Card className="group hover:bg-card/90 transition-colors">
      <CardContent className="p-4 flex items-center justify-between">
        <p className="text-sm font-medium flex-1 pr-4">{suggestion}</p>
        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowRight className="w-4 h-4" />
          <span className="sr-only">Use template</span>
        </Button>
      </CardContent>
    </Card>
  );
}
