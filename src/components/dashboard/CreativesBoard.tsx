'use client';
import { useState } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy, Timestamp, doc, updateDoc } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2, ExternalLink } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import CreativeForm from './CreativeForm';
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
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
import { Label } from '@/components/ui/label';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';


export interface LevaCriativos {
  id: string;
  dataLeva: Timestamp;
  driveLink: string;
  criativosValidados?: string;
}

const LinkPreview = ({ href, children }: { href: string; children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
  
    return (
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
            <Button variant="link" asChild className="p-0 h-auto text-sm text-blue-400">
                <a href={href} target="_blank" rel="noopener noreferrer">
                    {children} <ExternalLink className="w-3 h-3 ml-1" />
                </a>
            </Button>
        </PopoverTrigger>
        {isOpen && (
            <PopoverContent className="w-[80vw] h-[80vh] max-w-[1200px] p-0" side="bottom" align="start">
                <iframe src={href} className="w-full h-full rounded-md" title="Link Preview" />
            </PopoverContent>
        )}
      </Popover>
    );
};

const CreativesBoard = () => {
  const firestore = useFirestore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingNotes, setEditingNotes] = useState<{ [key: string]: string }>({});
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);


  const criativosQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'criativos'), orderBy('dataLeva', 'desc')) : null),
    [firestore]
  );

  const { data: levas, isLoading } = useCollection<LevaCriativos>(criativosQuery);

  const handleSaveLeva = (levaData: Omit<LevaCriativos, 'id'>) => {
    if (!firestore) return;
    const criativosRef = collection(firestore, 'criativos');
    addDocumentNonBlocking(criativosRef, levaData);
    setIsDialogOpen(false);
  };
  
  const handleDeleteLeva = (id: string) => {
    if (!firestore) return;
    deleteDocumentNonBlocking(doc(firestore, 'criativos', id));
  };
  
  const handleNotesChange = (id: string, text: string) => {
    setEditingNotes(prev => ({ ...prev, [id]: text }));
  };

  const handleSaveNotes = (id: string) => {
    if (!firestore || editingNotes[id] === undefined) return;
    const docRef = doc(firestore, 'criativos', id);
    updateDoc(docRef, { criativosValidados: editingNotes[id] });
    setEditingNotes(prev => {
        const newNotes = { ...prev };
        delete newNotes[id];
        return newNotes;
    });
  };

  if (isLoading) {
    return <div>Carregando levas de criativos...</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Leads de Criativos</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Nova Leva
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg p-0 flex flex-col">
            <DialogHeader className="p-6 pb-0">
              <DialogTitle>Adicionar Nova Leva de Criativos</DialogTitle>
              <DialogDescription>
                Insira o link do Drive e a data da nova leva de anúncios.
              </DialogDescription>
            </DialogHeader>
            <CreativeForm onSave={handleSaveLeva} onClose={() => setIsDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {levas && levas.length > 0 ? (
            levas.map((leva) => (
                <Card key={leva.id} className="border-neutral-800 bg-transparent h-full flex flex-col">
                    <CardHeader className="flex-row justify-between items-start">
                        <div>
                            <CardTitle className="text-lg">
                                Leva de {format(leva.dataLeva.toDate(), 'dd/MM/yyyy', { locale: ptBR })}
                            </CardTitle>
                             <LinkPreview href={leva.driveLink}>
                                Acessar Drive
                             </LinkPreview>
                        </div>
                         <Button variant="ghost" size="icon" className="text-destructive" onClick={() => setItemToDelete(leva.id)}>
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <Label htmlFor={`criativos-validados-${leva.id}`} className="text-sm text-muted-foreground">Criativos Validados</Label>
                        <Textarea
                            id={`criativos-validados-${leva.id}`}
                            placeholder="Liste os criativos que validaram..."
                            className="mt-2 text-sm"
                            value={editingNotes[leva.id] ?? leva.criativosValidados ?? ''}
                            onChange={(e) => handleNotesChange(leva.id, e.target.value)}
                        />
                    </CardContent>
                    <CardFooter>
                        {editingNotes[leva.id] !== undefined && (
                             <Button onClick={() => handleSaveNotes(leva.id)} className="w-full">Salvar Anotações</Button>
                        )}
                    </CardFooter>
                </Card>
            ))
        ) : (
            <p className="text-muted-foreground col-span-full">Nenhuma leva de criativos encontrada.</p>
        )}
      </div>

      <AlertDialog open={!!itemToDelete} onOpenChange={(isOpen) => !isOpen && setItemToDelete(null)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                <AlertDialogDescription>
                    Essa ação não pode ser desfeita e excluirá permanentemente esta leva de criativos.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setItemToDelete(null)}>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={() => {
                    if (itemToDelete) {
                        handleDeleteLeva(itemToDelete);
                    }
                    setItemToDelete(null);
                }} className="bg-red-600 hover:bg-red-700">Excluir</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </div>
  );
};

export default CreativesBoard;
