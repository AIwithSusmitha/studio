'use client';

import { formatCurrency } from '@/lib/utils';
import type { CalculationResult } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { AnimatedNumber } from './animated-number';

interface ResultsDisplayProps {
  results: CalculationResult;
}

export function ResultsDisplay({ results }: ResultsDisplayProps) {
  return (
    <div className="space-y-4 animate-in fade-in-50 duration-500">
      <ResultCard
        title="Interest Rate"
        value={results.interestRate}
        isPercentage
      />
      <ResultCard
        title="Total Interest Earned"
        value={results.totalInterest}
        isCurrency
      />
      <ResultCard
        title="Maturity Amount"
        value={results.maturityAmount}
        isCurrency
      />
    </div>
  );
}

interface ResultCardProps {
  title: string;
  value: number;
  isCurrency?: boolean;
  isPercentage?: boolean;
}

function ResultCard({ title, value, isCurrency, isPercentage }: ResultCardProps) {
  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium text-primary/80">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-primary">
          <AnimatedNumber
            value={value}
            formatter={
              isCurrency
                ? val => formatCurrency(val)
                : val =>
                    `${val.toFixed(2)}${isPercentage ? '%' : ''}`
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}
