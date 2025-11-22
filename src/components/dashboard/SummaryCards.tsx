'use client';

import { Operacao } from '@/app/page';
import StatCard from '@/components/ui/stat-card';
import { useMemo } from 'react';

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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <StatCard
        value={formatCurrency(totals.faturamentoLiquido)}
        label="Total Faturado (Líquido)"
      />
      <StatCard
        value={formatCurrency(totals.gastoAnuncio)}
        label="Total Gasto em Anúncios"
      />
       <StatCard
        value={formatCurrency(totals.lucroLiquido)}
        label="Lucro Líquido Total"
      />
       <StatCard
        value={formatCurrency(totals.totalCabral)}
        label="Cabral – Total a Receber"
      />
       <StatCard
        value={formatCurrency(totals.valorBiel)}
        label="Biel – Lucro Total"
      />
       <StatCard
        value={formatCurrency(totals.valorSoares)}
        label="Soares – Lucro Total"
      />
    </div>
  );
};

export default SummaryCards;
