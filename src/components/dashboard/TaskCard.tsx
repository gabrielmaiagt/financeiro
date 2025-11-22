'use client';
import { Task, Urgency, TaskStatus } from './TasksBoard';
import { Card, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, DropdownMenuPortal } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Calendar, AlertTriangle } from 'lucide-react';
import { UserProfile } from './ProfileCard';

interface TaskCardProps {
  task: Task;
  profile?: UserProfile;
  onStatusChange: (newStatus: TaskStatus) => void;
  onDelete: () => void;
  onEdit: () => void;
}

const urgencyColors: Record<Urgency, string> = {
  Baixa: 'bg-green-500/20 text-green-400 border-green-500/30',
  Média: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Alta: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Crítica: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
}

const allStatuses: TaskStatus[] = ['A Fazer', 'Em Progresso', 'Concluído'];

const TaskCard = ({ task, profile, onStatusChange, onDelete, onEdit }: TaskCardProps) => {
  const otherStatuses = allStatuses.filter(s => s !== task.status);
  
  return (
    <Card className="bg-neutral-900/50 border-neutral-800 hover:border-primary/50 transition-colors">
      <CardHeader className="p-4 flex-row justify-between items-start">
        <div className="flex flex-col gap-2">
            <Badge className={`text-xs ${urgencyColors[task.urgency]}`}>
                <AlertTriangle className="w-3 h-3 mr-1" />
                {task.urgency}
            </Badge>
            <CardTitle className="text-base font-semibold">{task.title}</CardTitle>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="w-6 h-6">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
             <DropdownMenuSub>
              <DropdownMenuSubTrigger>Mover para</DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  {otherStatuses.map(status => (
                    <DropdownMenuItem key={status} onSelect={() => onStatusChange(status)}>
                      {status}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuItem onSelect={onEdit}>Editar</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive" onClick={onDelete}>Excluir</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardFooter className="p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6">
                {profile?.photoUrl && <AvatarImage src={profile.photoUrl} alt={task.assignee} />}
                <AvatarFallback className="text-xs">{getInitials(task.assignee)}</AvatarFallback>
            </Avatar>
            <span className="text-xs text-neutral-400">{task.assignee}</span>
        </div>
        {task.dueDate && (
          <div className="flex items-center gap-1 text-xs text-neutral-500">
            <Calendar className="w-3 h-3" />
            <span>{task.dueDate}</span>
          </div>
        )}
      </CardFooter>
    </Card>
  );
};

export default TaskCard;
