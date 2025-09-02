'use server';

import { providePersonalizedWorkflowSuggestions } from '@/ai/flows/provide-personalized-workflow-suggestions';
import { suggestCreativeSubdomain } from '@/ai/flows/suggest-creative-subdomain';
import { z } from 'zod';

const subdomainSchema = z.object({
  desiredPrefix: z.string(),
});

export async function suggestSubdomainAction(formData: FormData) {
  try {
    const validatedData = subdomainSchema.parse({
      desiredPrefix: formData.get('desiredPrefix'),
    });
    const result = await suggestCreativeSubdomain(validatedData);
    return { success: true, subdomain: result.suggestedSubdomain };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { success: false, error: message };
  }
}

const workflowSchema = z.object({
  roleOrIndustry: z.string(),
});

export async function getWorkflowSuggestionsAction(roleOrIndustry: string) {
  try {
    const validatedData = workflowSchema.parse({ roleOrIndustry });
    const result = await providePersonalizedWorkflowSuggestions(validatedData);
    return { success: true, suggestions: result.workflowSuggestions };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { success: false, error: message };
  }
}
