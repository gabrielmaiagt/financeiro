'use client';

import { useState, useEffect } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, doc, query, updateDoc } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import TaskColumn from './TaskColumn';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import TaskForm from './TaskForm';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export type Urgency = 'Baixa' | 'Média' | 'Alta' | 'Crítica';
export type TaskStatus = 'A Fazer' | 'Em Progresso' | 'Concluído';
export type Assignee = 'Cabral' | 'Biel' | 'Soares';

export interface Task {
  id: string;
  title: string;
  assignee: Assignee;
  urgency: Urgency;
  status: TaskStatus;
  dueDate?: string;
}

const columnOrder: TaskStatus[] = ['A Fazer', 'Em Progresso', 'Concluído'];

const TasksBoard = () => {
  const firestore = useFirestore();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const tasksQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'tarefas')) : null),
    [firestore]
  );

  const { data: tasks, isLoading } = useCollection<Task>(tasksQuery);

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'status'>) => {
    if (!firestore) return;
    const tasksRef = collection(firestore, 'tarefas');
    addDocumentNonBlocking(tasksRef, { ...taskData, status: 'A Fazer' });
    setIsSheetOpen(false);
  };
  
  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    if (!firestore) return;
    const taskRef = doc(firestore, 'tarefas', taskId);
    updateDoc(taskRef, { status: newStatus });
  };


  if (isLoading) {
    return <div>Carregando tarefas...</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Quadro de Tarefas</h2>
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Nova Tarefa
            </Button>
          </SheetTrigger>
          <SheetContent className="sm:max-w-lg p-0 flex flex-col">
            <SheetHeader>
              <SheetTitle>Adicionar Nova Tarefa</SheetTitle>
              <SheetDescription>
                Preencha os detalhes da tarefa que você quer criar.
              </SheetDescription>
            </SheetHeader>
            <TaskForm onSave={handleSaveTask} onClose={() => setIsSheetOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {columnOrder.map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={tasks?.filter((task) => task.status === status) || []}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>
    </div>
  );
};

export default TasksBoard;
