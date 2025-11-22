'use client';

import { Operacao } from '@/app/page';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useMemo } from 'react';
import { DollarSign, TrendingDown, TrendingUp, PiggyBank, Briefcase, User } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon }) => (
  <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{label}</CardTitle>
      {icon}
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);


const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};


const SummaryCards = ({ operacoes }: { operacoes: Operacao[] }) => {
  const totals = useMemo(() => {
    return operacoes.reduce(
      (acc, op) => {
        acc.faturamentoLiquido += op.faturamentoLiquido || 0;
        acc.gastoAnuncio += op.gastoAnuncio || 0;
        acc.lucroLiquido += op.lucroLiquido || 0;
        acc.totalCabral += op.totalCabral || 0;
        acc.valorBiel += op.valorBiel || 0;
        acc.valorSoares += op.valorSoares || 0;
        return acc;
      },
      {
        faturamentoLiquido: 0,
        gastoAnuncio: 0,
        lucroLiquido: 0,
        totalCabral: 0,
        valorBiel: 0,
        valorSoares: 0,
      }
    );
  }, [operacoes]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
      <StatCard
        value={formatCurrency(totals.faturamentoLiquido)}
        label="Total Faturado (Líquido)"
        icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
      />
      <StatCard
        value={formatCurrency(totals.gastoAnuncio)}
        label="Total Gasto em Anúncios"
        icon={<TrendingDown className="h-4 w-4 text-muted-foreground" />}
      />
       <StatCard
        value={formatCurrency(totals.lucroLiquido)}
        label="Lucro Líquido Total"
        icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
      />
       <StatCard
        value={formatCurrency(totals.totalCabral)}
        label="Cabral – Total a Receber"
        icon={<Briefcase className="h-4 w-4 text-muted-foreground" />}
      />
       <StatCard
        value={formatCurrency(totals.valorBiel)}
        label="Biel – Lucro Total"
        icon={<PiggyBank className="h-4 w-4 text-muted-foreground" />}
      />
       <StatCard
        value={formatCurrency(totals.valorSoares)}
        label="Soares – Lucro Total"
        icon={<User className="h-4 w-4 text-muted-foreground" />}
      />
    </div>
  );
};

export default SummaryCards;
