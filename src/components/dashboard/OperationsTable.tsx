'use client';

import { useState } from 'react';
import { Operacao } from '@/app/page';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import OperationForm from './OperationForm';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, Timestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

interface OperationsTableProps {
  operacoes: Operacao[];
  isLoading: boolean;
  onDelete: (id: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedMonth: string;
  setSelectedMonth: (month: string) => void;
  availableMonths: string[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const OperationsTable = ({
  operacoes,
  isLoading,
  onDelete,
  searchTerm,
  setSearchTerm,
  selectedMonth,
  setSelectedMonth,
  availableMonths,
}: OperationsTableProps) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const firestore = useFirestore();

  const handleSaveOperation = (operation: Omit<Operacao, 'id'>) => {
    if (!firestore) return;
    const operacoesRef = collection(firestore, 'operacoesSocios');
    addDocumentNonBlocking(operacoesRef, operation);
    setIsSheetOpen(false); // Close sheet on save
  };

  const summary = operacoes.reduce(
    (acc, op) => {
      acc.faturamentoLiquido += op.faturamentoLiquido;
      acc.gastoAnuncio += op.gastoAnuncio;
      acc.lucroLiquido += op.lucroLiquido;
      acc.totalCabral += op.totalCabral;
      acc.valorBiel += op.valorBiel;
      acc.valorSoares += op.valorSoares;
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

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <CardTitle>Lançamentos Registrados</CardTitle>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Input
              placeholder="Buscar por descrição..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-[250px]"
            />
            <Select
              value={selectedMonth}
              onValueChange={(value) => setSelectedMonth(value === 'all' ? '' : value)}
            >
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filtrar por mês..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os meses</SelectItem>
                {availableMonths.map(month => (
                  <SelectItem key={month} value={month}>
                    {format(new Date(`${month}-02`), 'MMMM/yyyy', { locale: ptBR })}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
             <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button className="w-full sm:w-auto">
                  <PlusCircle className="mr-2 h-4 w-4" /> Novo Lançamento
                </Button>
              </SheetTrigger>
              <SheetContent className="sm:max-w-lg p-0 flex flex-col">
                <SheetHeader>
                  <SheetTitle>Novo lançamento</SheetTitle>
                  <SheetDescription>
                    Preencha os dados da operação para calcular a divisão.
                  </SheetDescription>
                </SheetHeader>
                <OperationForm onSave={handleSaveOperation} onClose={() => setIsSheetOpen(false)} />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead className="text-right">Fat. Líquido</TableHead>
                <TableHead className="text-right">Gasto Anúncio</TableHead>
                <TableHead className="text-right">Taxa</TableHead>
                <TableHead className="text-right">Lucro Líquido</TableHead>
                <TableHead className="text-right">Cabral</TableHead>
                <TableHead className="text-right">Biel</TableHead>
                <TableHead className="text-right">Soares</TableHead>
                <TableHead className="text-right font-bold">Total Cabral</TableHead>
                <TableHead className="text-center">Ações</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading ? (
                <TableRow><TableCell colSpan={11} className="text-center h-24">Carregando lançamentos...</TableCell></TableRow>
                ) : operacoes.length === 0 ? (
                <TableRow><TableCell colSpan={11} className="text-center h-24">Nenhum lançamento encontrado para o período.</TableCell></TableRow>
                ) : (
                operacoes.map((op) => (
                    <TableRow key={op.id} className="hover:bg-muted/50">
                    <TableCell>{op.data?.toDate ? format(op.data.toDate(), 'dd/MM/yy') : 'N/A'}</TableCell>
                    <TableCell className="font-medium">{op.descricao}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.faturamentoLiquido)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.gastoAnuncio)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.taxaGateway)}</TableCell>
                    <TableCell className={`text-right font-semibold ${op.lucroLiquido < 0 ? 'text-red-500' : 'text-green-500'}`}>{formatCurrency(op.lucroLiquido)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.valorCabral)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.valorBiel)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.valorSoares)}</TableCell>
                    <TableCell className="text-right font-bold">{formatCurrency(op.totalCabral)}</TableCell>
                    <TableCell className="text-center">
                        <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-red-500">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Você tem certeza absoluta?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Essa ação não pode ser desfeita. Isso excluirá permanentemente o lançamento e removerá os dados de nossos servidores.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction onClick={() => op.id && onDelete(op.id)} className="bg-red-600 hover:bg-red-700">Excluir</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                        </AlertDialog>
                    </TableCell>
                    </TableRow>
                ))
                )}
            </TableBody>
            </Table>
        </div>


        {operacoes.length > 0 && (
            <Card className="mt-6 bg-secondary">
                <CardHeader>
                    <CardTitle className="text-base">Resumo do Período Filtrado</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
                    <div className="flex flex-col p-2 rounded-md bg-background/50">
                        <span className="font-semibold text-muted-foreground">Fat. Líquido Total</span>
                        <span className="font-bold text-lg">{formatCurrency(summary.faturamentoLiquido)}</span>
                    </div>
                    <div className="flex flex-col p-2 rounded-md bg-background/50">
                        <span className="font-semibold text-muted-foreground">Gasto Total</span>
                        <span className="font-bold text-lg">{formatCurrency(summary.gastoAnuncio)}</span>
                    </div>
                     <div className="flex flex-col p-2 rounded-md bg-background/50">
                        <span className="font-semibold text-muted-foreground">Lucro Líquido Total</span>
                        <span className={`font-bold text-lg ${summary.lucroLiquido < 0 ? 'text-red-500' : 'text-green-500'}`}>{formatCurrency(summary.lucroLiquido)}</span>
                    </div>
                     <div className="flex flex-col p-2 rounded-md bg-background/50 font-bold text-blue-400">
                        <span className="font-semibold text-muted-foreground">Total Cabral</span>
                        <span className="font-bold text-lg">{formatCurrency(summary.totalCabral)}</span>
                    </div>
                     <div className="flex flex-col p-2 rounded-md bg-background/50 text-green-400">
                        <span className="font-semibold text-muted-foreground">Total Biel</span>
                        <span className="font-bold text-lg">{formatCurrency(summary.valorBiel)}</span>
                    </div>
                     <div className="flex flex-col p-2 rounded-md bg-background/50 text-yellow-400">
                        <span className="font-semibold text-muted-foreground">Total Soares</span>
                        <span className="font-bold text-lg">{formatCurrency(summary.valorSoares)}</span>
                    </div>
                </CardContent>
            </Card>
        )}

      </CardContent>
    </Card>
  );
};

export default OperationsTable;
