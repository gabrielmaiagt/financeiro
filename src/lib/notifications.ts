
'use client';
// This can be a client or server-side helper
// We make it a promise but don't necessarily need to await it
export const sendPushNotification = async (message: string, title: string, link: string = '/') => {
    try {
        // We don't await this, just fire and forget
        fetch('/api/send-push', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message, title, link }),
        });
    } catch (error) {
        console.error("Failed to call send-push API:", error);
    }
};
