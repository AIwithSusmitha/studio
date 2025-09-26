import InvestmentCalculator from '@/components/investment-calculator';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-6xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">
            Investimate
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Your smart investment planning assistant.
          </p>
        </header>
        <InvestmentCalculator />
      </div>
    </main>
  );
}
