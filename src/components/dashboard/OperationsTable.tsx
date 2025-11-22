'use client';

import { useState } from 'react';
import { Operacao } from '@/app/page';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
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
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);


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
         <div className="border rounded-md max-h-[500px] overflow-y-auto relative">
            <Table>
            <TableHeader className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm">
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
                <TableHead className="text-center w-[50px]">Ações</TableHead>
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
                    <TableCell className="font-medium max-w-[200px] truncate">{op.descricao}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.faturamentoLiquido)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.gastoAnuncio)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.taxaGateway)}</TableCell>
                    <TableCell className={`text-right font-semibold ${op.lucroLiquido < 0 ? 'text-red-500' : 'text-green-500'}`}>{formatCurrency(op.lucroLiquido)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.valorCabral)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.valorBiel)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(op.valorSoares)}</TableCell>
                    <TableCell className="text-right font-bold text-blue-400">{formatCurrency(op.totalCabral)}</TableCell>
                    <TableCell className="text-center">
                       <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem disabled>Editar</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setItemToDelete(op.id!)} className="text-destructive">
                            Excluir
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                    </TableRow>
                ))
                )}
            </TableBody>
             {operacoes.length > 0 && (
                 <TableFooter className="sticky bottom-0 bg-background/95 backdrop-blur-sm">
                    <TableRow>
                        <TableCell colSpan={2} className="font-bold">Resumo do Período</TableCell>
                        <TableCell className="text-right font-bold">{formatCurrency(summary.faturamentoLiquido)}</TableCell>
                        <TableCell className="text-right font-bold">{formatCurrency(summary.gastoAnuncio)}</TableCell>
                        <TableCell></TableCell>
                        <TableCell className={`text-right font-bold ${summary.lucroLiquido < 0 ? 'text-red-500' : 'text-green-500'}`}>{formatCurrency(summary.lucroLiquido)}</TableCell>
                        <TableCell></TableCell>
                        <TableCell className="text-right font-bold text-green-400">{formatCurrency(summary.valorBiel)}</TableCell>
                        <TableCell className="text-right font-bold text-yellow-400">{formatCurrency(summary.valorSoares)}</TableCell>
                        <TableCell className="text-right font-bold text-blue-400">{formatCurrency(summary.totalCabral)}</TableCell>
                        <TableCell></TableCell>
                    </TableRow>
                </TableFooter>
             )}
            </Table>
        </div>

        <AlertDialog open={!!itemToDelete} onOpenChange={(isOpen) => !isOpen && setItemToDelete(null)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Você tem certeza absoluta?</AlertDialogTitle>
                <AlertDialogDescription>
                    Essa ação não pode ser desfeita. Isso excluirá permanentemente o lançamento e removerá os dados de nossos servidores.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setItemToDelete(null)}>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={() => {
                    if (itemToDelete) {
                        onDelete(itemToDelete);
                    }
                    setItemToDelete(null);
                }} className="bg-red-600 hover:bg-red-700">Excluir</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
};

export default OperationsTable;
