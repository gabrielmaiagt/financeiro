'use client';
import { useState } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy, Timestamp, doc } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import NoteForm from './NoteForm';
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import NoteCard, { Anotacao } from './NoteCard';

const NotesBoard = () => {
  const firestore = useFirestore();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const notesQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'anotacoes'), orderBy('createdAt', 'desc')) : null),
    [firestore]
  );

  const { data: notes, isLoading } = useCollection<Anotacao>(notesQuery);

  const handleSaveNote = (noteData: Omit<Anotacao, 'id'>) => {
    if (!firestore) return;
    const notesRef = collection(firestore, 'anotacoes');
    addDocumentNonBlocking(notesRef, noteData);
    setIsSheetOpen(false);
  };
  
  const handleDeleteNote = (id: string) => {
    if (!firestore) return;
    deleteDocumentNonBlocking(doc(firestore, 'anotacoes', id));
  };
  
  if (isLoading) {
    return <div>Carregando anotações...</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Anotações Gerais</h2>
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Nova Anotação
            </Button>
          </SheetTrigger>
          <SheetContent className="sm:max-w-lg p-0 flex flex-col">
            <SheetHeader>
              <SheetTitle>Adicionar Nova Anotação</SheetTitle>
              <SheetDescription>
                Use este espaço para notas rápidas, ideias ou lembretes.
              </SheetDescription>
            </SheetHeader>
            <NoteForm onSave={handleSaveNote} onClose={() => setIsSheetOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-start">
        {notes && notes.length > 0 ? (
            notes.map((note) => (
                <NoteCard key={note.id} note={note} onDelete={() => setItemToDelete(note.id)} />
            ))
        ) : (
            <p className="text-muted-foreground col-span-full">Nenhuma anotação encontrada.</p>
        )}
      </div>

      <AlertDialog open={!!itemToDelete} onOpenChange={(isOpen) => !isOpen && setItemToDelete(null)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                <AlertDialogDescription>
                    Essa ação não pode ser desfeita e excluirá permanentemente esta anotação.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setItemToDelete(null)}>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={() => {
                    if (itemToDelete) {
                        handleDeleteNote(itemToDelete);
                    }
                    setItemToDelete(null);
                }} className="bg-red-600 hover:bg-red-700">Excluir</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </div>
  );
};

export default NotesBoard;
