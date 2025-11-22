'use client';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export interface Anotacao {
  id: string;
  title: string;
  content: string;
  createdAt: {
    toDate: () => Date;
  };
}

interface NoteCardProps {
  note: Anotacao;
  onDelete: (id: string) => void;
}

const NoteCard = ({ note, onDelete }: NoteCardProps) => {
  return (
    <Card className="border-neutral-800 bg-transparent h-full flex flex-col">
      <CardHeader className="flex-row justify-between items-start">
        <CardTitle className="text-lg">{note.title}</CardTitle>
        <Button variant="ghost" size="icon" className="text-destructive" onClick={() => onDelete(note.id)}>
          <Trash2 className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="flex-grow whitespace-pre-wrap text-sm text-muted-foreground">
        {note.content}
      </CardContent>
      <CardFooter className="text-xs text-neutral-500">
        Criado em {format(note.createdAt.toDate(), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
      </CardFooter>
    </Card>
  );
};

export default NoteCard;
