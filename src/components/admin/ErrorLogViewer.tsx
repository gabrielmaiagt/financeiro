'use client';

import { useFirestore, useCollection } from '@/firebase';
import { useMemoFirebase } from '@/firebase/provider';
import { collection, query, orderBy, Timestamp } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Loader2, ServerCrash, Smartphone } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export interface ErrorLog {
  id: string;
  timestamp: Timestamp;
  message: string;
  stack?: string;
  context: string;
  details?: any;
}

const ErrorLogViewer = () => {
  const firestore = useFirestore();

  const errorLogsQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'errorLogs'), orderBy('timestamp', 'desc')) : null),
    [firestore]
  );

  const { data: errorLogs, isLoading } = useCollection<ErrorLog>(errorLogsQuery);

  const getContextBadge = (context: string) => {
    if (context.includes('api')) {
      return (
        <Badge variant="destructive" className="whitespace-nowrap">
          <ServerCrash className="w-3 h-3 mr-1" /> Backend
        </Badge>
      );
    }
    return (
      <Badge variant="secondary" className="whitespace-nowrap">
        <Smartphone className="w-3 h-3 mr-1" /> Frontend
      </Badge>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log de Erros do Sistema</CardTitle>
        <CardDescription>
          Visualize os erros que ocorreram no sistema para ajudar na depuração.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg max-h-[500px] overflow-y-auto">
          <Table>
            <TableHeader className="sticky top-0 bg-background/95 backdrop-blur-sm">
              <TableRow>
                <TableHead className="w-[150px]">Horário</TableHead>
                <TableHead className="w-[120px]">Contexto</TableHead>
                <TableHead>Mensagem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={3} className="h-24 text-center">
                    <Loader2 className="mx-auto h-6 w-6 animate-spin" />
                  </TableCell>
                </TableRow>
              )}
              {!isLoading && (!errorLogs || errorLogs.length === 0) && (
                <TableRow>
                  <TableCell colSpan={3} className="h-24 text-center">
                    Nenhum erro registrado. Tudo certo por aqui!
                  </TableCell>
                </TableRow>
              )}
              {!isLoading && errorLogs && (
                <Accordion type="multiple" className="divide-y divide-border">
                    {errorLogs.map((log) => (
                    <AccordionItem value={log.id} key={log.id} className="border-b-0">
                        <AccordionTrigger asChild>
                            <TableRow className="cursor-pointer hover:bg-muted/50">
                                <TableCell>{formatDistanceToNow(log.timestamp.toDate(), { addSuffix: true, locale: ptBR })}</TableCell>
                                <TableCell>{getContextBadge(log.context)}</TableCell>
                                <TableCell className="font-mono text-sm">{log.message}</TableCell>
                            </TableRow>
                        </AccordionTrigger>
                        <AccordionContent asChild>
                           <tr className="bg-muted/50">
                             <TableCell colSpan={3}>
                                <div className="p-4 bg-neutral-900 rounded-md">
                                    <h4 className="font-semibold mb-2">Detalhes do Erro</h4>
                                    {log.stack && (
                                        <>
                                            <p className="text-xs font-semibold text-muted-foreground">Stack Trace:</p>
                                            <pre className="mt-1 text-xs whitespace-pre-wrap bg-black p-2 rounded-md font-mono">
                                                <code>{log.stack}</code>
                                            </pre>
                                        </>
                                    )}
                                    {log.details && Object.keys(log.details).length > 0 && (
                                        <>
                                            <p className="text-xs font-semibold text-muted-foreground mt-4">Detalhes Adicionais:</p>
                                            <pre className="mt-1 text-xs whitespace-pre-wrap bg-black p-2 rounded-md font-mono">
                                                <code>{JSON.stringify(log.details, null, 2)}</code>
                                            </pre>
                                        </>
                                    )}
                                </div>
                             </TableCell>
                           </tr>
                        </AccordionContent>
                    </AccordionItem>
                    ))}
                </Accordion>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default ErrorLogViewer;

    