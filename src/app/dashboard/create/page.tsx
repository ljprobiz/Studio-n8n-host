'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { suggestSubdomainAction } from '@/lib/actions';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState, useTransition, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { debounce } from 'lodash';

const formSchema = z.object({
  projectName: z.string().min(3, 'Project name must be at least 3 characters.'),
  subdomain: z.string().min(3, 'Subdomain must be at least 3 characters.'),
});

export default function CreateInstancePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectName: '',
      subdomain: '',
    },
  });

  const handleGetSuggestion = useCallback(
    (prefix: string) => {
      if (prefix.length < 3) {
        setSuggestion(null);
        return;
      }
      setIsSuggesting(true);
      const formData = new FormData();
      formData.append('desiredPrefix', prefix);
      startTransition(async () => {
        const result = await suggestSubdomainAction(formData);
        if (result.success && result.subdomain) {
          setSuggestion(result.subdomain);
        } else {
          setSuggestion(null);
          toast({ variant: 'destructive', title: 'Error', description: result.error });
        }
        setIsSuggesting(false);
      });
    },
    [toast]
  );
  
  const debouncedSuggest = useCallback(debounce(handleGetSuggestion, 500), [handleGetSuggestion]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
    // Mock instance creation logic
    startTransition(() => {
      toast({
        title: 'Instance Created!',
        description: `Your instance "${values.projectName}" is now being provisioned.`,
      });
      router.push('/dashboard');
    });
  };
  
  const useSuggestion = () => {
    if (suggestion) {
      form.setValue('subdomain', suggestion, { shouldValidate: true });
      setSuggestion(null);
    }
  }

  return (
    <div>
      <Button variant="ghost" asChild className="mb-4">
        <Link href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
      </Button>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Create New Instance</CardTitle>
          <CardDescription>Fill in the details to launch your new n8n instance.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="projectName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Name</FormLabel>
                    <FormControl>
                      <Input placeholder="My Awesome Project" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="subdomain"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subdomain</FormLabel>
                    <div className="flex items-center gap-2">
                       <FormControl>
                        <Input 
                          placeholder="my-awesome-project" 
                          {...field}
                          onChange={(e) => {
                            field.onChange(e);
                            debouncedSuggest(e.target.value);
                          }}
                        />
                      </FormControl>
                      <span className="text-muted-foreground">.n8nhost.com</span>
                      <Button type="button" variant="outline" size="icon" onClick={() => handleGetSuggestion(field.value)} disabled={isSuggesting || field.value.length < 3}>
                        <RefreshCw className={cn('h-4 w-4', isSuggesting && 'animate-spin')} />
                      </Button>
                    </div>
                    {suggestion && (
                      <div className="text-sm text-muted-foreground mt-2">
                        Suggested: <Button type="button" variant="link" className="p-0 h-auto" onClick={useSuggestion}>{suggestion}</Button>
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-2">
                <Button variant="outline" asChild>
                  <Link href="/dashboard">Cancel</Link>
                </Button>
                <Button type="submit" disabled={isPending}>
                  {isPending ? 'Creating...' : 'Create Instance'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
