'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Instance } from '@/lib/types';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Circle, CircleDot, CircleHelp, Copy, ExternalLink, Play, Square, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

interface InstanceCardProps {
  instance: Instance;
}

const statusConfig = {
  Running: {
    label: 'Running',
    icon: CircleDot,
    color: 'bg-green-500',
    actions: [{ label: 'Stop', icon: Square, variant: 'default' as const }],
  },
  Stopped: {
    label: 'Stopped',
    icon: Circle,
    color: 'bg-gray-400',
    actions: [{ label: 'Start', icon: Play, variant: 'default' as const }],
  },
  Error: {
    label: 'Error',
    icon: CircleHelp,
    color: 'bg-red-500',
    actions: [{ label: 'Restart', icon: Play, variant: 'default' as const }],
  },
};

export function InstanceCard({ instance }: InstanceCardProps) {
  const { toast } = useToast();
  const currentStatus = statusConfig[instance.status];
  const Icon = currentStatus.icon;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(instance.url);
    toast({ title: 'Copied to clipboard!', description: instance.url });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="font-headline text-xl">{instance.name}</CardTitle>
            <CardDescription className="flex items-center gap-2 pt-1">
              <div className={cn('w-2 h-2 rounded-full', currentStatus.color)} />
              {currentStatus.label}
            </CardDescription>
          </div>
          <Badge variant="outline">
            {new Date(instance.createdAt).toLocaleDateString()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between p-3 bg-secondary rounded-md">
            <a href={instance.url} target="_blank" rel="noopener noreferrer" className="text-sm font-mono truncate hover:underline">
                {instance.url}
            </a>
            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={copyToClipboard}>
                <Copy className="h-4 w-4" />
            </Button>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        {currentStatus.actions.map(action => (
            <Button key={action.label} variant={action.variant} className="flex-1">
                <action.icon className="mr-2 h-4 w-4" />
                {action.label}
            </Button>
        ))}
        <Button variant="outline" asChild className="flex-1">
            <a href={instance.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Open
            </a>
        </Button>
         <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="destructive" size="icon" className="w-10">
                    <Trash2 className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                    Delete Instance
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
}
