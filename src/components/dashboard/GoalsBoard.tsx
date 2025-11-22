'use client';
import { useState } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy, doc, updateDoc } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { Button } from '@/components/ui/button';
import { PlusCircle, Award } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import GoalForm from './GoalForm';
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import GoalCard from './GoalCard';
import AchievementCard from './AchievementCard';
import { Separator } from '@/components/ui/separator';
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

export interface Meta {
  id: string;
  title: string;
  currentValue: number;
  targetValue: number;
  unit?: string;
  completed: boolean;
}

const GoalsBoard = () => {
  const firestore = useFirestore();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [editingGoal, setEditingGoal] = useState<Meta | null>(null);

  const goalsQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'metas'), orderBy('title')) : null),
    [firestore]
  );

  const { data: goals, isLoading } = useCollection<Meta>(goalsQuery);

  const handleSaveGoal = (goalData: Omit<Meta, 'id'>) => {
    if (!firestore) return;
    if (editingGoal) {
      const goalRef = doc(firestore, 'metas', editingGoal.id);
      updateDoc(goalRef, goalData);
    } else {
      const goalsRef = collection(firestore, 'metas');
      addDocumentNonBlocking(goalsRef, goalData);
    }
    setIsSheetOpen(false);
    setEditingGoal(null);
  };
  
  const handleDeleteGoal = (id: string) => {
    if (!firestore) return;
    deleteDocumentNonBlocking(doc(firestore, 'metas', id));
  };
  
  const handleUpdateGoalValue = async (id: string, newCurrentValue: number) => {
      if (!firestore) return;
      const goalRef = doc(firestore, 'metas', id);
      const goal = goals?.find(g => g.id === id);
      if (goal) {
          const completed = newCurrentValue >= goal.targetValue;
          await updateDoc(goalRef, { currentValue: newCurrentValue, completed });
      }
  };

  const handleEdit = (goal: Meta) => {
    setEditingGoal(goal);
    setIsSheetOpen(true);
  };

  const handleOpenNew = () => {
    setEditingGoal(null);
    setIsSheetOpen(true);
  }

  const handleSheetChange = (open: boolean) => {
    if (!open) {
      setEditingGoal(null);
    }
    setIsSheetOpen(open);
  }

  const activeGoals = goals?.filter(g => !g.completed) || [];
  const achievements = goals?.filter(g => g.completed) || [];

  if (isLoading) {
    return <div>Carregando metas...</div>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Painel de Metas</h2>
        <Sheet open={isSheetOpen} onOpenChange={handleSheetChange}>
          <Button onClick={handleOpenNew}>
            <PlusCircle className="mr-2 h-4 w-4" /> Nova Meta
          </Button>
          <SheetContent className="sm:max-w-lg p-0 flex flex-col">
            <SheetHeader>
              <SheetTitle>{editingGoal ? 'Editar Meta' : 'Adicionar Nova Meta'}</SheetTitle>
              <SheetDescription>
                {editingGoal ? 'Ajuste os detalhes da sua meta.' : 'Defina um objetivo, seu valor alvo e acompanhe seu progresso.'}
              </SheetDescription>
            </SheetHeader>
            <GoalForm 
              onSave={handleSaveGoal} 
              onClose={() => handleSheetChange(false)}
              existingGoal={editingGoal} 
            />
          </SheetContent>
        </Sheet>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Metas Atuais</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {activeGoals.length > 0 ? (
                activeGoals.map((goal) => (
                    <GoalCard 
                        key={goal.id} 
                        goal={goal} 
                        onUpdateValue={handleUpdateGoalValue} 
                        onDelete={() => setItemToDelete(goal.id)}
                        onEdit={() => handleEdit(goal)}
                    />
                ))
            ) : (
                <p className="text-muted-foreground col-span-full">Nenhuma meta ativa no momento. Que tal adicionar uma?</p>
            )}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Award className="text-yellow-400" />
            Conquistas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-start">
            {achievements.length > 0 ? (
                achievements.map((achievement) => (
                    <AchievementCard key={achievement.id} achievement={achievement} />
                ))
            ) : (
                <p className="text-muted-foreground col-span-full">Nenhuma conquista registrada ainda. Continue progredindo!</p>
            )}
        </div>
      </div>

       <AlertDialog open={!!itemToDelete} onOpenChange={(isOpen) => !isOpen && setItemToDelete(null)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                <AlertDialogDescription>
                    Essa ação não pode ser desfeita e excluirá permanentemente esta meta.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setItemToDelete(null)}>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={() => {
                    if (itemToDelete) {
                        handleDeleteGoal(itemToDelete);
                    }
                    setItemToDelete(null);
                }} className="bg-red-600 hover:bg-red-700">Excluir</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </div>
  );
};

export default GoalsBoard;
