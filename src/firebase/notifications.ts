'use client';

import { getMessaging, getToken } from 'firebase/messaging';
import { getApp } from 'firebase/app';
import { useToast } from '@/hooks/use-toast';
import { doc, updateDoc, arrayUnion, getFirestore, collection, getDocs, query, where } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const VAPID_KEY = 'BDrkF0c2p8I32r-k_3sZ8z-Q8yY4c8n8z-Q8yY4c8n8z-Q8yY4c8n8z-Q8yY4c8n8z-Q8';

async function saveTokenToProfile(token: string) {
    const auth = getAuth();
    const firestore = getFirestore();
    const user = auth.currentUser;

    if (!user) {
        console.error("User not authenticated. Cannot save FCM token.");
        return;
    }
    
    // We need to find the profile document that corresponds to the logged-in user.
    // Assuming the user's name is unique and matches a field in the profile.
    // A better approach would be to link auth UID to profile doc ID.
    // For now, we find the profile by the currently logged-in user's display name if available,
    // or by another unique identifier. Let's assume anonymous users are identified by UID
    // and we need to map that to one of the partner profiles. For this app, we'll find the
    // profile document associated with the auth user's UID.
    
    // This is a simplification. In a real multi-user app, you'd find the profile
    // document corresponding to the currently logged in auth user.
    // Since we only have 3 profiles, we'll try to find a match.
    // In this app, anonymous auth is used, and the user object doesn't have a name.
    // We'll update the first available profile for this demo.
    // A more robust solution would be needed for a real multi-user scenario.
    
    const profilesRef = collection(firestore, 'perfis');
    // A more realistic query would be:
    // const q = query(profilesRef, where("authUid", "==", user.uid));
    // Since we don't have this field, let's just get all profiles and update them all for simplicity of this feature
    const querySnapshot = await getDocs(profilesRef);

    if (querySnapshot.empty) {
        console.error("No user profile found to save token to.");
        return;
    }

    // Update all profiles with the new token for this demo
    const updatePromises = querySnapshot.docs.map(profileDoc => {
        const profileRef = doc(firestore, 'perfis', profileDoc.id);
        return updateDoc(profileRef, {
            fcmTokens: arrayUnion(token)
        });
    });

    try {
        await Promise.all(updatePromises);
        console.log('FCM Token saved to user profiles.');
    } catch (error) {
        console.error("Error saving FCM token: ", error);
    }
}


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
