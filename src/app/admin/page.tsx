'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Send } from 'lucide-react';
import Link from 'next/link';
import ErrorLogViewer from '@/components/admin/ErrorLogViewer';
import { Separator } from '@/components/ui/separator';
import { useAuth, useUser } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';


export default function AdminPage() {
  const [title, setTitle] = useState('🔔 Notificação de Teste');
  const [message, setMessage] = useState('Esta é uma mensagem de teste para verificar as notificações push.');
  const [link, setLink] = useState('/');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const { isUserLoading, user } = useUser();
  const auth = useAuth();


  const handleSendNotification = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/send-push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, message, link }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Falha ao enviar notificação.');
      }

      toast({
        title: "Sucesso!",
        description: `Notificação enviada para ${result.successCount} dispositivo(s). Falhas: ${result.failureCount}.`,
      });

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Um erro desconhecido ocorreu.';
        toast({
            variant: "destructive",
            title: "Erro ao Enviar Notificação",
            description: errorMessage,
        });
        console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isUserLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
        <div className="absolute top-0 left-0 w-full h-full bg-black -z-10">
          <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,rgba(20,20,20,1)_0%,rgba(0,0,0,1)_100%)"></div>
        </div>
        <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-muted-foreground animate-pulse">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background">
        <div className="relative w-full h-full bg-black">
          <div className="absolute inset-0 bg-gradient-to-r from-background to-background/50 z-10"></div>
        </div>
        <Card className="w-full max-w-md p-8 text-center z-20">
          <CardContent className="pt-6">
            <h2 className="text-2xl font-bold mb-4 text-primary">Acesso ao Painel de Admin</h2>
            <p className="mb-6 text-muted-foreground">
              Para garantir a segurança dos dados, o acesso anônimo é necessário.
            </p>
            <Button onClick={() => auth && initiateAnonymousSignIn(auth)}>
              Entrar no Painel
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }


  return (
    <div className="flex flex-col items-center min-h-screen bg-background text-foreground p-4 md:p-8">
        <div className="absolute top-0 left-0 w-full h-full bg-black -z-10">
         <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,rgba(20,20,20,1)_0%,rgba(0,0,0,1)_100%)"></div>
      </div>
      <div className="w-full max-w-4xl space-y-8">
        <Card className="w-full">
            <CardHeader>
            <CardTitle>Painel de Teste de Notificações Push</CardTitle>
            <CardDescription>
                Use este painel para enviar uma mensagem de teste para todos os dispositivos que permitiram as notificações.
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="title">Título da Notificação</Label>
                <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Título da sua notificação"
                disabled={isLoading}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="message">Mensagem</Label>
                <Input
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Conteúdo da sua mensagem"
                disabled={isLoading}
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="link">Link (Opcional)</Label>
                <Input
                id="link"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="Ex: /tarefas"
                disabled={isLoading}
                />
            </div>
            <Button
                onClick={handleSendNotification}
                disabled={isLoading || !title || !message}
                className="w-full"
            >
                {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                <Send className="mr-2 h-4 w-4" />
                )}
                Enviar Notificação
            </Button>
            </CardContent>
        </Card>
        
        <Separator />
        
        <ErrorLogViewer />

        <div className="text-center mt-8">
            <Button asChild variant="link">
                <Link href="/">Voltar ao Painel Principal</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
