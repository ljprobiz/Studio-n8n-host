'use client';

import { Button } from '@/components/ui/button';
import { InstanceCard } from '@/components/InstanceCard';
import type { Instance } from '@/lib/types';
import Link from 'next/link';
import { PlusCircle, BotMessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getWorkflowSuggestionsAction } from '@/lib/actions';
import { WorkflowSuggestionCard } from '@/components/WorkflowSuggestionCard';
import { Skeleton } from '@/components/ui/skeleton';

const mockInstances: Instance[] = [
  {
    id: '1',
    name: 'Marketing Automations',
    subdomain: 'acme-marketing',
    url: 'https://acme-marketing.n8nhost.com',
    status: 'Running',
    createdAt: '2023-10-26T10:00:00Z',
  },
  {
    id: '2',
    name: 'DevOps Pipelines',
    subdomain: 'devops-ci',
    url: 'https://devops-ci.n8nhost.com',
    status: 'Stopped',
    createdAt: '2023-10-25T12:30:00Z',
  },
  {
    id: '3',
    name: 'Social Media Bot',
    subdomain: 'social-ninja',
    url: 'https://social-ninja.n8nhost.com',
    status: 'Error',
    createdAt: '2023-10-24T15:00:00Z',
  },
];

function WorkflowSuggestions() {
  const [role, setRole] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would come from the user's profile.
    // We use localStorage for demo purposes, set during signup.
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setRole(storedRole);
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (role) {
      setLoading(true);
      getWorkflowSuggestionsAction(role)
        .then((res) => {
          if (res.success && res.suggestions) {
            setSuggestions(res.suggestions);
          }
        })
        .finally(() => setLoading(false));
    }
  }, [role]);

  if (!role && !loading) {
    return null; // Don't show if no role is set
  }

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <BotMessageSquare className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold tracking-tight font-headline">AI Workflow Suggestions for a {role}</h2>
      </div>
      <p className="text-muted-foreground mb-4">
        Here are some ideas to get you started with your new n8n instance.
      </p>
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {suggestions.map((suggestion, index) => (
            <WorkflowSuggestionCard key={index} suggestion={suggestion} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-0">
      <WorkflowSuggestions />
      
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Your Instances</h1>
        <Button asChild>
          <Link href="/dashboard/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Instance
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockInstances.map((instance) => (
          <InstanceCard key={instance.id} instance={instance} />
        ))}
      </div>
    </div>
  );
}
