'use server';

/**
 * @fileOverview Provides personalized n8n workflow suggestions to new users based on their role or industry.
 *
 * - providePersonalizedWorkflowSuggestions - A function that returns personalized n8n workflow suggestions.
 * - ProvidePersonalizedWorkflowSuggestionsInput - The input type for the providePersonalizedWorkflowSuggestions function.
 * - ProvidePersonalizedWorkflowSuggestionsOutput - The return type for the providePersonalizedWorkflowSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvidePersonalizedWorkflowSuggestionsInputSchema = z.object({
  roleOrIndustry: z.string().describe('The role or industry of the user.'),
});
export type ProvidePersonalizedWorkflowSuggestionsInput = z.infer<
  typeof ProvidePersonalizedWorkflowSuggestionsInputSchema
>;

const ProvidePersonalizedWorkflowSuggestionsOutputSchema = z.object({
  workflowSuggestions: z
    .array(z.string())
    .describe('A list of personalized n8n workflow suggestions.'),
});
export type ProvidePersonalizedWorkflowSuggestionsOutput = z.infer<
  typeof ProvidePersonalizedWorkflowSuggestionsOutputSchema
>;

export async function providePersonalizedWorkflowSuggestions(
  input: ProvidePersonalizedWorkflowSuggestionsInput
): Promise<ProvidePersonalizedWorkflowSuggestionsOutput> {
  return providePersonalizedWorkflowSuggestionsFlow(input);
}

const getWorkflowSuggestions = ai.defineTool({
  name: 'getWorkflowSuggestions',
  description: 'Returns a list of n8n workflow suggestions based on the user role or industry.',
  inputSchema: z.object({
    roleOrIndustry: z.string().describe('The role or industry of the user.'),
  }),
  outputSchema: z.array(z.string()),
},
async (input) => {
  const workflowSuggestions = await Promise.resolve([
    `Example workflow 1 for ${input.roleOrIndustry}`, 
    `Example workflow 2 for ${input.roleOrIndustry}`
  ])
  return workflowSuggestions
});

const prompt = ai.definePrompt({
  name: 'providePersonalizedWorkflowSuggestionsPrompt',
  tools: [getWorkflowSuggestions],
  input: {schema: ProvidePersonalizedWorkflowSuggestionsInputSchema},
  output: {schema: ProvidePersonalizedWorkflowSuggestionsOutputSchema},
  prompt: `Based on the user's role or industry, suggest a list of n8n workflows that would be helpful for them. Use the getWorkflowSuggestions tool to get the workflows.

Role or Industry: {{{roleOrIndustry}}}`, 
});

const providePersonalizedWorkflowSuggestionsFlow = ai.defineFlow(
  {
    name: 'providePersonalizedWorkflowSuggestionsFlow',
    inputSchema: ProvidePersonalizedWorkflowSuggestionsInputSchema,
    outputSchema: ProvidePersonalizedWorkflowSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
