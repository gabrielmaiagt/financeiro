'use client';

import { getMessaging, getToken } from 'firebase/messaging';
import { getApp } from 'firebase/app';
import { useToast } from '@/hooks/use-toast';
import { doc, updateDoc, arrayUnion, getFirestore, collection, getDocs, query, where } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;

async function saveTokenToProfile(token: string) {
    const auth = getAuth();
    const firestore = getFirestore();
    const user = auth.currentUser;

    if (!user) {
        console.error("User not authenticated. Cannot save FCM token.");
        return;
    }
    
    // In this app, we want every registered device to receive notifications.
    // So, we'll add the new token to all existing user profiles.
    const profilesRef = collection(firestore, 'perfis');
    
    try {
        const querySnapshot = await getDocs(profilesRef);

        if (querySnapshot.empty) {
            console.error("No user profiles found to save token to.");
            return;
        }

        // Update all profiles with the new token.
        const updatePromises = querySnapshot.docs.map(profileDoc => {
            const profileRef = doc(firestore, 'perfis', profileDoc.id);
            const userProfile = profileDoc.data();
            // Prevent duplicate tokens
            if (userProfile.fcmTokens && userProfile.fcmTokens.includes(token)) {
                console.log(`Token already exists for profile ${profileDoc.id}. Skipping.`);
                return Promise.resolve(); // Token already exists, do nothing.
            }
            return updateDoc(profileRef, {
                fcmTokens: arrayUnion(token)
            });
        });

        await Promise.all(updatePromises);
        console.log('FCM Token successfully saved to all user profiles.');
    } catch (error) {
        console.error("Error saving FCM token across profiles: ", error);
    }
}


export async function requestNotificationPermission() {
    const { toast } = useToast();
    console.log('Requesting notification permission...');

    if (!VAPID_KEY) {
        console.error("VAPID key not configured. Cannot request notification permission.");
        toast({
            variant: "destructive",
            title: "Erro de Configuração",
            description: "A chave de notificação (VAPID key) não foi configurada.",
        });
        return;
    }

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

            const currentToken = await getToken(messaging, { vapidKey: VAPID_KEY });
    
            if (currentToken) {
                console.log('FCM Token:', currentToken);
                await saveTokenToProfile(currentToken);
                toast({
                    title: "Sucesso!",
                    description: "As notificações foram ativadas neste dispositivo.",
                });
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
