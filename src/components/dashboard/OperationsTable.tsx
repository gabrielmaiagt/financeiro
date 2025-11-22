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
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Lançamentos registrados</CardTitle>
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" /> Novo Lançamento
              </Button>
            </SheetTrigger>
            <SheetContent className="p-0 flex flex-col">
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
        <div className="flex flex-col md:flex-row gap-4 mt-4">
          <Input
            placeholder="Buscar por descrição..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-1/3"
          />
          <Select
            value={selectedMonth}
            onValueChange={(value) => {
              if (value === 'all') {
                setSelectedMonth('');
              } else {
                setSelectedMonth(value);
              }
            }}
          >
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Filtrar por mês..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os meses</SelectItem>
              {availableMonths.map(month => (
                <SelectItem key={month} value={month}>
                  {format(new Date(`${month}-02`), 'MMMM yyyy')}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="hidden md:block">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead>Fat. Líquido</TableHead>
                <TableHead>Gasto Anúncio</TableHead>
                <TableHead>Taxa</TableHead>
                <TableHead>Lucro Líquido</TableHead>
                <TableHead>Cabral</TableHead>
                <TableHead>Biel</TableHead>
                <TableHead>Soares</TableHead>
                <TableHead>Total Cabral</TableHead>
                <TableHead>Ações</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading ? (
                <TableRow><TableCell colSpan={11} className="text-center">Carregando...</TableCell></TableRow>
                ) : operacoes.length === 0 ? (
                <TableRow><TableCell colSpan={11} className="text-center">Nenhum lançamento encontrado.</TableCell></TableRow>
                ) : (
                operacoes.map((op) => (
                    <TableRow key={op.id}>
                    <TableCell>{op.data?.toDate ? format(op.data.toDate(), 'dd/MM/yyyy') : 'Data inválida'}</TableCell>
                    <TableCell>{op.descricao}</TableCell>
                    <TableCell>{formatCurrency(op.faturamentoLiquido)}</TableCell>
                    <TableCell>{formatCurrency(op.gastoAnuncio)}</TableCell>
                    <TableCell>{formatCurrency(op.taxaGateway)}</TableCell>
                    <TableCell className={op.lucroLiquido < 0 ? 'text-red-500' : 'text-green-500'}>{formatCurrency(op.lucroLiquido)}</TableCell>
                    <TableCell>{formatCurrency(op.valorCabral)}</TableCell>
                    <TableCell>{formatCurrency(op.valorBiel)}</TableCell>
                    <TableCell>{formatCurrency(op.valorSoares)}</TableCell>
                    <TableCell className="font-bold">{formatCurrency(op.totalCabral)}</TableCell>
                    <TableCell>
                        <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Essa ação não pode ser desfeita. Isso excluirá permanentemente o lançamento.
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

        {/* Mobile View */}
        <div className="md:hidden space-y-4">
            {isLoading ? (
                <p className="text-center">Carregando...</p>
            ) : operacoes.length === 0 ? (
                <p className="text-center">Nenhum lançamento encontrado.</p>
            ) : (
                operacoes.map(op => (
                    <Card key={op.id} className="p-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-bold">{op.descricao}</p>
                                <p className="text-sm text-gray-500">{op.data?.toDate ? format(op.data.toDate(), 'dd/MM/yyyy') : 'Data inválida'}</p>
                            </div>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700 -mt-2 -mr-2">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                    <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Essa ação não pode ser desfeita. Isso excluirá permanentemente o lançamento.
                                    </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => op.id && onDelete(op.id)} className="bg-red-600 hover:bg-red-700">Excluir</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                        <div className="mt-4 space-y-2 text-sm">
                            <div className="flex justify-between"><span>Faturamento Líquido:</span> <span>{formatCurrency(op.faturamentoLiquido)}</span></div>
                            <div className="flex justify-between"><span>Gasto Anúncio:</span> <span>{formatCurrency(op.gastoAnuncio)}</span></div>
                            <div className={`flex justify-between font-semibold ${op.lucroLiquido < 0 ? 'text-red-500' : 'text-green-500'}`}><span>Lucro Líquido:</span> <span>{formatCurrency(op.lucroLiquido)}</span></div>
                            <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total Cabral:</span> <span>{formatCurrency(op.totalCabral)}</span></div>
                        </div>
                    </Card>
                ))
            )}
        </div>

        {operacoes.length > 0 && (
            <Card className="mt-6">
                <CardHeader>
                    <CardTitle>Resumo do Período Filtrado</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                    <div className="flex flex-col">
                        <span className="font-semibold">Fat. Líquido Total</span>
                        <span>{formatCurrency(summary.faturamentoLiquido)}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-semibold">Gasto Total</span>
                        <span>{formatCurrency(summary.gastoAnuncio)}</span>
                    </div>
                     <div className="flex flex-col">
                        <span className="font-semibold">Lucro Líquido Total</span>
                        <span className={summary.lucroLiquido < 0 ? 'text-red-500' : 'text-green-500'}>{formatCurrency(summary.lucroLiquido)}</span>
                    </div>
                     <div className="flex flex-col font-bold">
                        <span >Total Cabral</span>
                        <span>{formatCurrency(summary.totalCabral)}</span>
                    </div>
                     <div className="flex flex-col">
                        <span className="font-semibold">Total Biel</span>
                        <span>{formatCurrency(summary.valorBiel)}</span>
                    </div>
                     <div className="flex flex-col">
                        <span className="font-semibold">Total Soares</span>
                        <span>{formatCurrency(summary.valorSoares)}</span>
                    </div>
                </CardContent>
            </Card>
        )}

      </CardContent>
    </Card>
  );
};

export default OperationsTable;
