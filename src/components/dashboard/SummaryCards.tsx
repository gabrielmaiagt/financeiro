'use client';

import { Operacao } from '@/app/page';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useMemo } from 'react';

interface SummaryCardsProps {
  operacoes: Operacao[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Faturado (Líquido)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(totals.faturamentoLiquido)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Gasto em Anúncios</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(totals.gastoAnuncio)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">Lucro Líquido Total</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(totals.lucroLiquido)}</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-blue-800 dark:text-blue-300">Cabral – Total</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-200">{formatCurrency(totals.totalCabral)}</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-green-800 dark:text-green-300">Biel – Lucro Total</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-900 dark:text-green-200">{formatCurrency(totals.valorBiel)}</p>
          </CardContent>
        </Card>
        <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-yellow-800 dark:text-yellow-300">Soares – Lucro Total</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-200">{formatCurrency(totals.valorSoares)}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SummaryCards;
