'use client';

import { Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface ScenarioSuggestionsProps {
  suggestions: string[];
}

export function ScenarioSuggestions({ suggestions }: ScenarioSuggestionsProps) {
  return (
    <Card className="bg-accent/10 border-accent/20 animate-in fade-in-50 duration-500 delay-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-accent">
          <Lightbulb className="h-5 w-5" />
          Investment Scenarios
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 text-sm text-foreground/80 list-disc pl-5">
          {suggestions.map((scenario, index) => (
            <li key={index}>{scenario}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
