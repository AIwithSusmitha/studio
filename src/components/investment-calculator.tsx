'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useToast } from '@/hooks/use-toast';
import {
  investmentCalculatorSchema,
  type InvestmentCalculatorSchema,
} from '@/lib/schema';
import { getInvestmentDetails, type CalculationResult } from '@/app/actions';

import { Card, CardContent } from '@/components/ui/card';
import { CalculatorForm } from './calculator-form';
import { ResultsDisplay } from './results-display';
import { ScenarioSuggestions } from './scenario-suggestions';
import { ResultsSkeleton } from './results-skeleton';

export default function InvestmentCalculator() {
  const [results, setResults] = useState<CalculationResult | null>(null);
  const [suggestions, setSuggestions] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<InvestmentCalculatorSchema>({
    resolver: zodResolver(investmentCalculatorSchema),
    defaultValues: {
      depositAmount: 100000,
      depositType: 'fixed-deposit',
      durationMonths: 12,
      durationDays: 0,
      startDate: new Date(),
      isSeniorCitizen: false,
    },
  });

  async function onSubmit(data: InvestmentCalculatorSchema) {
    setIsLoading(true);
    setResults(null);
    setSuggestions(null);

    const response = await getInvestmentDetails(data);

    setIsLoading(false);

    if (response.success && response.results) {
      setResults(response.results);
      setSuggestions(response.suggestions ?? null);
    } else {
      toast({
        variant: 'destructive',
        title: 'Calculation Failed',
        description:
          response.error || 'An unexpected error occurred. Please try again.',
      });
    }
  }

  return (
    <Card className="shadow-2xl shadow-primary/10">
      <CardContent className="p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <CalculatorForm
            form={form}
            onSubmit={onSubmit}
            isLoading={isLoading}
          />
          <div className="space-y-8 mt-8 lg:mt-0">
            {isLoading && <ResultsSkeleton />}
            {!isLoading && results && <ResultsDisplay results={results} />}
            {!isLoading && suggestions && (
              <ScenarioSuggestions suggestions={suggestions} />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
