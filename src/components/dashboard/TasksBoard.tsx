'use client';

import { useState, useMemo } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, doc, query, updateDoc } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import TaskColumn from './TaskColumn';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import TaskForm from './TaskForm';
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
import { Separator } from '../ui/separator';
import { UserProfile } from './ProfileCard';

export type Urgency = 'Baixa' | 'Média' | 'Alta' | 'Crítica';
export type TaskStatus = 'A Fazer' | 'Em Progresso' | 'Concluído';
export type Assignee = 'Cabral' | 'Biel' | 'Soares' | 'Geral';

export interface Task {
  id: string;
  title: string;
  assignee: Assignee;
  urgency: Urgency;
  status: TaskStatus;
  dueDate?: string;
}

const columnOrder: TaskStatus[] = ['A Fazer', 'Em Progresso', 'Concluído'];
const assignees: Assignee[] = ['Cabral', 'Biel', 'Soares', 'Geral'];

const TasksBoard = () => {
  const firestore = useFirestore();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const tasksQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'tarefas')) : null),
    [firestore]
  );

  const profilesQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'perfis')) : null),
    [firestore]
  );

  const { data: tasks, isLoading: isLoadingTasks } = useCollection<Task>(tasksQuery);
  const { data: profiles, isLoading: isLoadingProfiles } = useCollection<UserProfile>(profilesQuery);

  const profilesByName = useMemo(() => {
    if (!profiles) return {};
    return profiles.reduce((acc, profile) => {
        acc[profile.name] = profile;
        return acc;
    }, {} as { [key: string]: UserProfile });
  }, [profiles]);


  const handleSaveTask = (taskData: Omit<Task, 'id' | 'status'>) => {
    if (!firestore) return;

    if (editingTask) {
        const taskRef = doc(firestore, 'tarefas', editingTask.id);
        updateDoc(taskRef, { ...editingTask, ...taskData });
    } else {
        const tasksRef = collection(firestore, 'tarefas');
        addDocumentNonBlocking(tasksRef, { ...taskData, status: 'A Fazer' });
    }

    setIsSheetOpen(false);
    setEditingTask(null);
  };
  
  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    if (!firestore) return;
    const taskRef = doc(firestore, 'tarefas', taskId);
    updateDoc(taskRef, { status: newStatus });
  };
  
  const handleDeleteTask = (taskId: string) => {
    if (!firestore) return;
    deleteDocumentNonBlocking(doc(firestore, 'tarefas', taskId));
  };
  
  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsSheetOpen(true);
  };

  const handleOpenNew = () => {
    setEditingTask(null);
    setIsSheetOpen(true);
  }

  const handleSheetChange = (open: boolean) => {
    if (!open) {
      setEditingTask(null);
    }
    setIsSheetOpen(open);
  }


  if (isLoadingTasks || isLoadingProfiles) {
    return <div>Carregando tarefas...</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Quadro de Tarefas</h2>
        <Sheet open={isSheetOpen} onOpenChange={handleSheetChange}>
          <Button onClick={handleOpenNew}>
            <PlusCircle className="mr-2 h-4 w-4" /> Nova Tarefa
          </Button>
          <SheetContent className="sm:max-w-lg p-0 flex flex-col">
            <SheetHeader>
              <SheetTitle>{editingTask ? 'Editar Tarefa' : 'Adicionar Nova Tarefa'}</SheetTitle>
              <SheetDescription>
                {editingTask ? 'Ajuste os detalhes da sua tarefa.' : 'Preencha os detalhes da tarefa que você quer criar.'}
              </SheetDescription>
            </SheetHeader>
            <TaskForm onSave={handleSaveTask} onClose={() => handleSheetChange(false)} existingTask={editingTask} />
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex flex-col gap-10">
        {assignees.map((assignee, index) => (
          <div key={assignee}>
            <h3 className="text-xl font-bold mb-4">{assignee === 'Geral' ? 'Tarefas Gerais' : assignee}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {columnOrder.map((status) => (
                <TaskColumn
                  key={status}
                  status={status}
                  tasks={tasks?.filter((task) => task.assignee === assignee && task.status === status) || []}
                  profilesByName={profilesByName}
                  onStatusChange={handleStatusChange}
                  onDeleteTask={(taskId) => setItemToDelete(taskId)}
                  onEditTask={handleEdit}
                />
              ))}
            </div>
            {index < assignees.length - 1 && <Separator className="mt-8" />}
          </div>
        ))}
      </div>
      
      <AlertDialog open={!!itemToDelete} onOpenChange={(isOpen) => !isOpen && setItemToDelete(null)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                <AlertDialogDescription>
                    Essa ação não pode ser desfeita e excluirá permanentemente esta tarefa.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setItemToDelete(null)}>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={() => {
                    if (itemToDelete) {
                        handleDeleteTask(itemToDelete);
                    }
                    setItemToDelete(null);
                }} className="bg-red-600 hover:bg-red-700">Excluir</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </div>
  );
};

export default TasksBoard;
