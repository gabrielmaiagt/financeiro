'use client';
import { useState, useEffect, useMemo } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { useMemoFirebase } from '@/firebase/provider';
import { collection, query } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { FraseDoDia } from './QuoteCard';

const QuoteOfTheDay = () => {
  const firestore = useFirestore();
  const [quote, setQuote] = useState<FraseDoDia | null>(null);

  const quotesQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'frases')) : null),
    [firestore]
  );
  const { data: quotes, isLoading } = useCollection<FraseDoDia>(quotesQuery);

  useEffect(() => {
    if (quotes && quotes.length > 0) {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setQuote(quotes[randomIndex]);
    }
  }, [quotes]);

  if (isLoading || !quote) {
    return <Skeleton className="w-full h-12" />;
  }

  return (
    <div className="hidden lg:flex flex-col items-end justify-center text-right">
      <p className="text-sm italic text-muted-foreground">"{quote.text}"</p>
      {quote.author && <span className="text-xs font-semibold text-primary/80">- {quote.author}</span>}
    </div>
  );
};

export default QuoteOfTheDay;
