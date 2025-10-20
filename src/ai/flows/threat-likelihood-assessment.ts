'use server';

/**
 * @fileOverview An AI agent to assess the likelihood of a major security incident based on current vulnerabilities.
 *
 * - threatLikelihoodAssessment - A function that handles the threat likelihood assessment process.
 * - ThreatLikelihoodAssessmentInput - The input type for the threatLikelihoodAssessment function.
 * - ThreatLikelihoodAssessmentOutput - The return type for the threatLikelihoodAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ThreatLikelihoodAssessmentInputSchema = z.object({
  activeVulnerabilities: z
    .array(z.string())
    .describe('A list of descriptions of the currently active vulnerabilities.'),
});
export type ThreatLikelihoodAssessmentInput = z.infer<typeof ThreatLikelihoodAssessmentInputSchema>;

const ThreatLikelihoodAssessmentOutputSchema = z.object({
  likelihood: z
    .string()
    .describe(
      'An assessment of the likelihood of a major security incident, based on the current vulnerabilities.'
    ),
  justification: z
    .string()
    .describe('A justification for the likelihood assessment, explaining the reasoning.'),
});
export type ThreatLikelihoodAssessmentOutput = z.infer<typeof ThreatLikelihoodAssessmentOutputSchema>;

export async function threatLikelihoodAssessment(
  input: ThreatLikelihoodAssessmentInput
): Promise<ThreatLikelihoodAssessmentOutput> {
  return threatLikelihoodAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'threatLikelihoodAssessmentPrompt',
  input: {schema: ThreatLikelihoodAssessmentInputSchema},
  output: {schema: ThreatLikelihoodAssessmentOutputSchema},
  prompt: `You are a cybersecurity expert assessing the likelihood of a major security incident.

  Based on the following list of active vulnerabilities, provide a likelihood assessment and a justification for your assessment.

  Active Vulnerabilities:
  {{#each activeVulnerabilities}}- {{{this}}}
  {{/each}}

  Likelihood Assessment:
  Justification:`, // Ensure the LLM knows what is expected
});

const threatLikelihoodAssessmentFlow = ai.defineFlow(
  {
    name: 'threatLikelihoodAssessmentFlow',
    inputSchema: ThreatLikelihoodAssessmentInputSchema,
    outputSchema: ThreatLikelihoodAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
