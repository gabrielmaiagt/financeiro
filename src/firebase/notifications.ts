'use client';

import { getMessaging, getToken } from 'firebase/messaging';
import { getApp } from 'firebase/app';
import { useToast } from '@/hooks/use-toast';

export async function requestNotificationPermission() {
    const { toast } = useToast();
    console.log('Requesting notification permission...');

    if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !('Notification' in window)) {
        toast({
            variant: "destructive",
            title: "Erro",
            description: "Este navegador não suporta notificações push.",
        });
        return;
    }
  
    try {
        const permission = await Notification.requestPermission();
    
        if (permission === 'granted') {
            console.log('Notification permission granted.');
            const messaging = getMessaging(getApp());

            // TODO: Replace 'YOUR_VAPID_KEY_HERE' with your actual VAPID key from the Firebase console
            const currentToken = await getToken(messaging, { vapidKey: 'BDrkF0c2p8I32r-k_3sZ8z-Q8yY4c8n8z-Q8yY4c8n8z-Q8yY4c8n8z-Q8yY4c8n8z-Q8' });
    
            if (currentToken) {
                console.log('FCM Token:', currentToken);
                toast({
                    title: "Sucesso!",
                    description: "As notificações foram ativadas neste dispositivo.",
                });
                // Here you would typically send the token to your server
                // to associate it with the current user.
            } else {
                console.log('No registration token available. Request permission to generate one.');
                 toast({
                    variant: "destructive",
                    title: "Falha ao obter token",
                    description: "Não foi possível obter o token de notificação. Tente novamente.",
                });
            }
        } else {
            console.log('Unable to get permission to notify.');
            toast({
                variant: "destructive",
                title: "Permissão negada",
                description: "Você precisa permitir as notificações nas configurações do seu navegador.",
            });
        }
    } catch (err) {
        console.error('An error occurred while retrieving token or requesting permission. ', err);
        toast({
            variant: "destructive",
            title: "Erro de Notificação",
            description: "Ocorreu um erro ao configurar as notificações.",
        });
    }
}
