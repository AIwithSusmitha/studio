// src/ai/flows/suggest-investment-scenarios.ts
'use server';

/**
 * @fileOverview Suggests different types of investment scenarios based on user input.
 *
 * - suggestInvestmentScenarios - A function that suggests investment scenarios.
 * - SuggestInvestmentScenariosInput - The input type for the suggestInvestmentScenarios function.
 * - SuggestInvestmentScenariosOutput - The return type for the suggestInvestmentScenarios function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestInvestmentScenariosInputSchema = z.object({
  depositAmount: z.number().describe('The amount to deposit.'),
  depositType: z.string().describe('The type of deposit (e.g., fixed, recurring).'),
  durationMonths: z.number().describe('The duration of the deposit in months.'),
  durationDays: z.number().describe('The duration of the deposit in days.'),
  startDate: z.string().describe('The start date of the deposit (YYYY-MM-DD).'),
  isSeniorCitizen: z.boolean().describe('Whether the depositor is a senior citizen.'),
});
export type SuggestInvestmentScenariosInput = z.infer<
  typeof SuggestInvestmentScenariosInputSchema
>;

const SuggestInvestmentScenariosOutputSchema = z.object({
  scenarios: z
    .array(z.string())
    .describe('An array of suggested investment scenarios.'),
});
export type SuggestInvestmentScenariosOutput = z.infer<
  typeof SuggestInvestmentScenariosOutputSchema
>;

export async function suggestInvestmentScenarios(
  input: SuggestInvestmentScenariosInput
): Promise<SuggestInvestmentScenariosOutput> {
  return suggestInvestmentScenariosFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestInvestmentScenariosPrompt',
  input: {schema: SuggestInvestmentScenariosInputSchema},
  output: {schema: SuggestInvestmentScenariosOutputSchema},
  prompt: `Based on the following investment parameters, suggest different investment scenarios:

Deposit Amount: {{{depositAmount}}}
Deposit Type: {{{depositType}}}
Duration (Months): {{{durationMonths}}}
Duration (Days): {{{durationDays}}}
Start Date: {{{startDate}}}
Is Senior Citizen: {{{isSeniorCitizen}}}

Suggest at least three different investment scenarios, each with a brief description.
`,
});

const suggestInvestmentScenariosFlow = ai.defineFlow(
  {
    name: 'suggestInvestmentScenariosFlow',
    inputSchema: SuggestInvestmentScenariosInputSchema,
    outputSchema: SuggestInvestmentScenariosOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
