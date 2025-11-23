'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Bell, BellOff } from 'lucide-react';
import { requestNotificationPermission } from '@/firebase/notifications';

const NotificationButton = () => {
    const [permission, setPermission] = useState<NotificationPermission | 'unsupported' | 'loading'>('loading');

    useEffect(() => {
        if ('Notification' in window) {
            setPermission(Notification.permission);
        } else {
            setPermission('unsupported');
        }
    }, []);

    const handleRequestPermission = async () => {
        await requestNotificationPermission();
        // After the request, update the state to reflect the new permission status
        if ('Notification' in window) {
            setPermission(Notification.permission);
        }
    };

    if (permission === 'loading') {
        return <Button variant="outline" disabled>Verificando...</Button>;
    }
    
    if (permission === 'unsupported') {
        return <Button variant="outline" disabled title="Notificações não suportadas neste navegador"><BellOff className="mr-2 h-4 w-4" /> Não Suportado</Button>;
    }

    if (permission === 'granted') {
        return <Button variant="outline" disabled><Bell className="mr-2 h-4 w-4" /> Notificações Ativas</Button>;
    }
    
    return (
        <Button variant="outline" onClick={handleRequestPermission}>
            <Bell className="mr-2 h-4 w-4" /> Ativar Notificações
        </Button>
    );
};

export default NotificationButton;
