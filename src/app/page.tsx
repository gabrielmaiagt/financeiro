'use client';

import { useState, useMemo } from 'react';
import { collection, query, orderBy, where, Timestamp } from 'firebase/firestore';
import { useFirestore, useCollection, useUser, useAuth } from '@/firebase';
import { useMemoFirebase } from '@/firebase/provider';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { doc } from 'firebase/firestore';

import Header from '@/components/dashboard/Header';
import SummaryCards from '@/components/dashboard/SummaryCards';
import OperationsTable from '@/components/dashboard/OperationsTable';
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

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<string>('');
  const { isUserLoading, user } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();

  const operacoesRef = useMemoFirebase(
    () => (firestore ? collection(firestore, 'operacoesSocios') : null),
    [firestore]
  );

  const operacoesQuery = useMemoFirebase(() => {
    if (!operacoesRef) return null;

    let q = query(operacoesRef, orderBy('data', 'desc'));

    if (selectedMonth) {
      const [year, month] = selectedMonth.split('-');
      const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
      const endDate = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59);
      q = query(
        q,
        where('data', '>=', Timestamp.fromDate(startDate)),
        where('data', '<=', Timestamp.fromDate(endDate))
      );
    }
    return q;
  }, [operacoesRef, selectedMonth]);

  const { data: operacoes, isLoading: isLoadingOperacoes } = useCollection<Operacao>(operacoesQuery);

  const filteredOperacoes = useMemo(() => {
    if (!operacoes) return [];
    return operacoes.filter(op =>
      op.descricao.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [operacoes, searchTerm]);

  const uniqueMonths = useMemo(() => {
    if (!operacoes) return [];
    const months = new Set<string>();
    operacoes.forEach(op => {
      if (op.data && op.data.toDate) {
        const date = op.data.toDate();
        const monthYear = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
        months.add(monthYear);
      }
    });
    return Array.from(months).sort().reverse();
  }, [operacoes]);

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
        <SummaryCards operacoes={operacoes || []} />

        <div className="mt-4">
            <OperationsTable
              operacoes={filteredOperacoes || []}
              isLoading={isLoadingOperacoes}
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
