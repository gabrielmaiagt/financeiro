'use client';
import { Task, TaskStatus } from './TasksBoard';
import TaskCard from './TaskCard';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface TaskColumnProps {
  status: TaskStatus;
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onDeleteTask: (taskId: string) => void;
  onEditTask: (task: Task) => void;
}

const TaskColumn = ({ status, tasks, onStatusChange, onDeleteTask, onEditTask }: TaskColumnProps) => {
  return (
    <Card className="border-neutral-800 bg-transparent h-full">
      <CardHeader>
        <CardTitle className="text-lg flex justify-between items-center">
          <span>{status}</span>
          <span className="text-sm font-normal text-neutral-500 bg-neutral-800 rounded-full px-2 py-1">
            {tasks.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 min-h-[300px]">
        {tasks.map((task) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onStatusChange={(newStatus) => onStatusChange(task.id, newStatus)}
            onDelete={() => onDeleteTask(task.id)}
            onEdit={() => onEditTask(task)}
          />
        ))}
      </CardContent>
    </Card>
  );
};

export default TaskColumn;
