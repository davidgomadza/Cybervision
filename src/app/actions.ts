'use server';

import {
  threatLikelihoodAssessment,
  type ThreatLikelihoodAssessmentInput,
  type ThreatLikelihoodAssessmentOutput,
} from '@/ai/flows/threat-likelihood-assessment';

export async function assessThreats(
  input: ThreatLikelihoodAssessmentInput
): Promise<ThreatLikelihoodAssessmentOutput> {
  try {
    const result = await threatLikelihoodAssessment(input);
    return result;
  } catch (error) {
    console.error('Error in threat assessment:', error);
    throw new Error('Failed to assess threat likelihood.');
  }
}
