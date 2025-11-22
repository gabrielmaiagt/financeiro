'use client';

import { useState, useMemo } from 'react';
import { collection, query, orderBy, where, Timestamp } from 'firebase/firestore';
import { useFirestore, useCollection, useUser, useAuth } from '@/firebase';
import { useMemoFirebase } from '@/firebase/provider';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { doc } from 'firebase/firestore';
import { startOfWeek, startOfMonth, startOfYear, endOfDay, subDays } from 'date-fns';

import Header from '@/components/dashboard/Header';
import SummaryCards from '@/components/dashboard/SummaryCards';
import OperationsTable from '@/components/dashboard/OperationsTable';
import SummaryDateFilter from '@/components/dashboard/SummaryDateFilter';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export interface Operacao {
  id?: string;
  data: Timestamp;
  descricao: string;
  faturamentoLiquido: number;
  gastoAnuncio: number;
  taxaGateway: number;
  lucroLiquido: number;
  percentualCabral: number;
  percentualBiel: number;
  percentualSoares: number;
  valorCabral: number;
  valorBiel: number;
  valorSoares: number;
  totalCabral: number;
}

export type DateRange = 'today' | 'week' | 'month' | 'year' | 'all';


export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<string>('');
  const [summaryDateRange, setSummaryDateRange] = useState<DateRange>('month');
  const { isUserLoading, user } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();

  const operacoesRef = useMemoFirebase(
    () => (firestore ? collection(firestore, 'operacoesSocios') : null),
    [firestore]
  );

  const allOperacoesQuery = useMemoFirebase(() => {
    if (!operacoesRef) return null;
    return query(operacoesRef, orderBy('data', 'desc'));
  }, [operacoesRef]);

  const { data: allOperacoes, isLoading: isLoadingAllOperacoes } = useCollection<Operacao>(allOperacoesQuery);


  const operacoesForTable = useMemo(() => {
    if (!allOperacoes) return [];
    if (!selectedMonth) return allOperacoes;

    const [year, month] = selectedMonth.split('-');
    const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
    const endDate = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59);

    return allOperacoes.filter(op => {
        const opDate = op.data.toDate();
        return opDate >= startDate && opDate <= endDate;
    });
  }, [allOperacoes, selectedMonth]);


  const filteredOperacoesForTable = useMemo(() => {
    if (!operacoesForTable) return [];
    return operacoesForTable.filter(op =>
      op.descricao.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [operacoesForTable, searchTerm]);

  const uniqueMonths = useMemo(() => {
    if (!allOperacoes) return [];
    const months = new Set<string>();
    allOperacoes.forEach(op => {
      if (op.data && op.data.toDate) {
        const date = op.data.toDate();
        const monthYear = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
        months.add(monthYear);
      }
    });
    return Array.from(months).sort().reverse();
  }, [allOperacoes]);

  const operacoesForSummary = useMemo(() => {
    if (!allOperacoes) return [];
    const now = new Date();
    
    switch(summaryDateRange) {
        case 'today':
            const startOfToday = new Date(now.setHours(0, 0, 0, 0));
            return allOperacoes.filter(op => op.data.toDate() >= startOfToday);
        case 'week':
            const startOfThisWeek = startOfWeek(now);
            return allOperacoes.filter(op => op.data.toDate() >= startOfThisWeek);
        case 'month':
            const startOfThisMonth = startOfMonth(now);
            return allOperacoes.filter(op => op.data.toDate() >= startOfThisMonth);
        case 'year':
            const startOfThisYear = startOfYear(now);
            return allOperacoes.filter(op => op.data.toDate() >= startOfThisYear);
        case 'all':
        default:
            return allOperacoes;
    }
  }, [allOperacoes, summaryDateRange]);


  if (isUserLoading) {
    return <div className="flex items-center justify-center min-h-screen bg-background text-foreground">Carregando...</div>;
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background">
        <Card className="w-full max-w-md p-8 text-center">
          <CardContent className="pt-6">
            <h2 className="text-2xl font-bold mb-4 text-primary">Acesso ao Painel Financeiro</h2>
            <p className="mb-6 text-muted-foreground">
              Para garantir a segurança dos dados e o registro das operações, o acesso anônimo é necessário.
            </p>
            <Button onClick={() => auth && initiateAnonymousSignIn(auth)}>
              Entrar no Painel
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleDeleteOperation = (id: string) => {
    if (!firestore) return;
    const docRef = doc(firestore, 'operacoesSocios', id);
    deleteDocumentNonBlocking(docRef);
  };


  return (
    <div className="min-h-screen w-full bg-background text-foreground p-4 md:p-8 flex flex-col gap-4 md:gap-8">
        <Header />
        
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <h2 className="text-xl md:text-2xl font-bold">Resumo Financeiro</h2>
            <SummaryDateFilter selectedRange={summaryDateRange} onRangeChange={setSummaryDateRange} />
        </div>

        <SummaryCards operacoes={operacoesForSummary || []} />

        <div className="mt-4">
            <OperationsTable
              operacoes={filteredOperacoesForTable || []}
              isLoading={isLoadingAllOperacoes}
              onDelete={handleDeleteOperation}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedMonth={selectedMonth}
              setSelectedMonth={setSelectedMonth}
              availableMonths={uniqueMonths || []}
            />
        </div>
    </div>
  );
}
