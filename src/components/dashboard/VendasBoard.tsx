'use client';
import { useState } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy, Timestamp } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Loader2, PackageCheck, PackagePlus } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Venda {
  id: string;
  status: string;
  customerName?: string;
  value?: number;
  receivedAt: Timestamp;
  payload: any;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
};

const VendasBoard = () => {
  const firestore = useFirestore();

  const vendasQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'vendas'), orderBy('receivedAt', 'desc')) : null),
    [firestore]
  );

  const { data: vendas, isLoading } = useCollection<Venda>(vendasQuery);

  const getStatusBadge = (status: string) => {
    const isPaid = status.toLowerCase().includes('pago') || status.toLowerCase().includes('paid');
    const isGenerated = status.toLowerCase().includes('gerado') || status.toLowerCase().includes('created');

    if (isPaid) {
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30"><PackageCheck className="w-3 h-3 mr-1"/> PIX Pago</Badge>;
    }
    if (isGenerated) {
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30"><PackagePlus className="w-3 h-3 mr-1"/> PIX Gerado</Badge>;
    }
    return <Badge variant="secondary">{status}</Badge>;
  }

  return (
    <Card className="bg-transparent border-neutral-800">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Feed de Vendas em Tempo Real</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border border-neutral-800 rounded-md">
          <Table>
            <TableHeader>
              <TableRow className="border-neutral-800">
                <TableHead>Horário</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead className="text-right">Valor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow><TableCell colSpan={4} className="text-center h-24"><div className="flex justify-center items-center"><Loader2 className="w-5 h-5 animate-spin mr-2"/> Carregando vendas...</div></TableCell></TableRow>
              ) : vendas && vendas.length > 0 ? (
                vendas.map((venda) => (
                  <TableRow key={venda.id} className="border-neutral-800">
                    <TableCell className="text-muted-foreground">{formatDistanceToNow(venda.receivedAt.toDate(), { addSuffix: true, locale: ptBR })}</TableCell>
                    <TableCell>{getStatusBadge(venda.status)}</TableCell>
                    <TableCell className="font-medium">{venda.customerName || 'N/A'}</TableCell>
                    <TableCell className={cn("text-right font-bold", venda.status.includes('pago') && 'text-green-400')}>{venda.value ? formatCurrency(venda.value) : 'N/A'}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow><TableCell colSpan={4} className="text-center h-24 text-muted-foreground">Aguardando novos eventos de venda...</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default VendasBoard;

    