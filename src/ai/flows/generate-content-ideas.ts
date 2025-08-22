'use server';

/**
 * @fileOverview A content idea generator for brand archetypes.
 *
 * - generateContentIdeas - A function that generates content ideas based on brand archetypes.
 * - GenerateContentIdeasInput - The input type for the generateContentIdeas function.
 * - GenerateContentIdeasOutput - The return type for the generateContentIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateContentIdeasInputSchema = z.object({
  brandName: z.string().describe('The name of the brand.'),
  dominantStyles: z.array(z.string()).describe('An array of dominant brand archetypes.'),
});
export type GenerateContentIdeasInput = z.infer<typeof GenerateContentIdeasInputSchema>;

const ContentIdeaSchema = z.object({
  styleName: z.string().describe('The name of the brand archetype.'),
  hook: z.string().describe('A catchy hook for the archetype.'),
  storytelling: z.string().describe('A storytelling idea for the archetype.'),
});

const GenerateContentIdeasOutputSchema = z.array(ContentIdeaSchema);
export type GenerateContentIdeasOutput = z.infer<typeof GenerateContentIdeasOutputSchema>;

export async function generateContentIdeas(input: GenerateContentIdeasInput): Promise<GenerateContentIdeasOutput> {
  return generateContentIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateContentIdeasPrompt',
  input: {schema: GenerateContentIdeasInputSchema},
  output: {schema: GenerateContentIdeasOutputSchema},
  prompt: `You are a marketing expert who specializes in generating content ideas for brands based on their dominant brand archetypes.

  Given the brand name and a list of dominant brand archetypes, generate a catchy hook and a storytelling idea for each archetype.

  Brand Name: {{{brandName}}}
  Dominant Styles: {{#each dominantStyles}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Format your response as a JSON array of objects. Each object should have the following keys:
  - styleName: The name of the brand archetype.
  - hook: A catchy hook for the archetype.
  - storytelling: A storytelling idea for the archetype.

  Example:
  [
    {
      "styleName": "Casual/Natural",
      "hook": "Menos poses, más alma.",
      "storytelling": "Muestra el detrás de cámaras sin filtros. Comparte los procesos reales, los pequeños errores y las grandes pasiones."
    },
    {
      "styleName": "Traditional/Classic",
      "hook": "La calidad no es negociable.",
      "storytelling": "Narra la history of your method, the discipline and years of experience that back your quality."
    }
  ]
  `,
});

const generateContentIdeasFlow = ai.defineFlow(
  {
    name: 'generateContentIdeasFlow',
    inputSchema: GenerateContentIdeasInputSchema,
    outputSchema: GenerateContentIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
