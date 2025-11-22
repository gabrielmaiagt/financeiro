'use client';

import { Operacao } from '@/app/page';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useMemo } from 'react';
import { DollarSign, TrendingDown, TrendingUp, PiggyBank, Briefcase, User } from 'lucide-react';

interface SummaryCardsProps {
  operacoes: Operacao[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

interface MetricCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  valueClassName?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon, valueClassName }) => (
  <Card className="transition-transform duration-300 ease-in-out hover:scale-[1.03] hover:shadow-primary/20 hover:shadow-lg">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      {icon}
    </CardHeader>
    <CardContent>
      <div className={`text-2xl font-bold ${valueClassName}`}>
        {value}
      </div>
    </CardContent>
  </Card>
);


const SummaryCards = ({ operacoes }: SummaryCardsProps) => {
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
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
        <MetricCard
          title="Total Faturado (Líquido)"
          value={formatCurrency(totals.faturamentoLiquido)}
          icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
          valueClassName="text-emerald-500"
        />
        <MetricCard
          title="Total Gasto em Anúncios"
          value={formatCurrency(totals.gastoAnuncio)}
          icon={<TrendingDown className="h-4 w-4 text-muted-foreground" />}
           valueClassName="text-red-500"
        />
        <MetricCard
          title="Lucro Líquido Total"
          value={formatCurrency(totals.lucroLiquido)}
          icon={<PiggyBank className="h-4 w-4 text-muted-foreground" />}
          valueClassName={totals.lucroLiquido >= 0 ? "text-green-500" : "text-red-500"}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <MetricCard
          title="Cabral – Total a Receber"
          value={formatCurrency(totals.totalCabral)}
          icon={<Briefcase className="h-4 w-4 text-blue-400" />}
          valueClassName="text-blue-400"
        />
         <MetricCard
          title="Biel – Lucro Total"
          value={formatCurrency(totals.valorBiel)}
          icon={<User className="h-4 w-4 text-green-400" />}
          valueClassName="text-green-400"
        />
         <MetricCard
          title="Soares – Lucro Total"
          value={formatCurrency(totals.valorSoares)}
          icon={<User className="h-4 w-4 text-yellow-400" />}
          valueClassName="text-yellow-400"
        />
      </div>
    </div>
  );
};

export default SummaryCards;
