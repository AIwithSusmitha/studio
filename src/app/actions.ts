"use server";

import { investmentCalculatorSchema } from '@/lib/schema';
import type { InvestmentCalculatorSchema } from '@/lib/schema';
import { format } from 'date-fns';
import { fetchInterestRate } from '@/ai/flows/fetch-interest-rate';
import { suggestInvestmentScenarios } from '@/ai/flows/suggest-investment-scenarios';
import { z } from 'zod';

export type CalculationResult = {
  maturityAmount: number;
  totalInterest: number;
  interestRate: number;
};

export type ActionResponse = {
  success: boolean;
  results?: CalculationResult;
  suggestions?: string[];
  error?: string;
};

export async function getInvestmentDetails(
  data: InvestmentCalculatorSchema
): Promise<ActionResponse> {
  const validation = investmentCalculatorSchema.safeParse(data);

  if (!validation.success) {
    return {
      success: false,
      error: 'Invalid input data. Please check the form.',
    };
  }

  const {
    depositAmount,
    depositType,
    durationMonths,
    durationDays,
    startDate,
    isSeniorCitizen,
  } = validation.data;

  try {
    const aiPayload = {
      depositAmount,
      depositType,
      durationMonths,
      startDate: format(startDate, 'yyyy-MM-dd'),
      isSeniorCitizen,
    };
    
    const [rateResponse, scenariosResponse] = await Promise.all([
      fetchInterestRate(aiPayload),
      suggestInvestmentScenarios({ ...aiPayload, durationDays }),
    ]);

    const interestRate = rateResponse.interestRate;
    const P = depositAmount; // Principal
    const R = interestRate / 100; // Annual interest rate
    const T = durationMonths / 12 + durationDays / 365; // Time in years
    const N = 4; // Compounded quarterly

    let maturityAmount: number;

    // NOTE: This logic assumes 'depositAmount' is a lump sum for both types to align with the AI model inputs.
    // A real-world recurring deposit would involve monthly installments and a different calculation.
    maturityAmount = P * Math.pow(1 + R / N, N * T);
    
    const totalInterest = maturityAmount - P;

    const results: CalculationResult = {
      maturityAmount,
      totalInterest,
      interestRate,
    };

    return {
      success: true,
      results,
      suggestions: scenariosResponse.scenarios,
    };
  } catch (e) {
    console.error(e);
    // This will be caught by the client and displayed in a toast
    if (e instanceof z.ZodError) {
       return { success: false, error: 'Received invalid data from AI model.' };
    }
    return { success: false, error: 'An unexpected error occurred.' };
  }
}
