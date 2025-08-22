'use server';
/**
 * @fileOverview Determines the top three brand archetypes based on user-selected keywords.
 *
 * - determineBrandArchetype - A function that handles the archetype determination process.
 * - DetermineBrandArchetypeInput - The input type for the determineBrandArchetype function.
 * - DetermineBrandArchetypeOutput - The return type for the determineBrandArchetype function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetermineBrandArchetypeInputSchema = z.object({
  keywords: z.array(z.string()).describe('An array of keywords selected by the user.'),
});
export type DetermineBrandArchetypeInput = z.infer<typeof DetermineBrandArchetypeInputSchema>;

const DetermineBrandArchetypeOutputSchema = z.object({
  archetypes: z.array(z.string()).describe('The top three brand archetypes determined from the keywords.'),
});
export type DetermineBrandArchetypeOutput = z.infer<typeof DetermineBrandArchetypeOutputSchema>;

export async function determineBrandArchetype(input: DetermineBrandArchetypeInput): Promise<DetermineBrandArchetypeOutput> {
  return determineBrandArchetypeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'determineBrandArchetypePrompt',
  input: {schema: DetermineBrandArchetypeInputSchema},
  output: {schema: DetermineBrandArchetypeOutputSchema},
  prompt: `Determine the top three brand archetypes based on the following keywords:

{{#if keywords}}
Keywords: {{#each keywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{else}}
No keywords were provided. Please provide keywords to determine the brand archetypes.
{{/if}}

Brand Archetypes (choose from these):
Casual/Natural, Traditional/Clásico, Elegante/Sofisticado, Romántico, Seductor, Creativo, Dramático, Zen

Return the top three archetypes as a JSON array of strings. If no keywords are provided, return an empty array.
`,
});

const determineBrandArchetypeFlow = ai.defineFlow(
  {
    name: 'determineBrandArchetypeFlow',
    inputSchema: DetermineBrandArchetypeInputSchema,
    outputSchema: DetermineBrandArchetypeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
