import { NextResponse } from 'next/server';
import { initializeFirebase } from '@/firebase/server-admin'; // Usando o Admin SDK
import { Timestamp } from 'firebase-admin/firestore';

const formatCurrency = (value: number | null | undefined) => {
  if (value === null || value === undefined) return 'valor não informado';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

async function sendPushNotification(message: string, title: string) {
    // We don't have access to the full request URL here, so we assume the base URL
    // In a real production scenario, this should come from an environment variable
    const pushApiUrl = process.env.NODE_ENV === 'production' 
        ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/send-push` 
        : 'http://localhost:9002/api/send-push';

    try {
        await fetch(pushApiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message, title }),
        });
    } catch (error) {
        console.error("Failed to call send-push API from webhook:", error);
    }
}


/**
 * Handles POST requests to the webhook endpoint.
 * It expects a JSON body, saves it to the 'vendas' collection,
 * creates a notification in the 'notificacoes' collection,
 * and triggers a push notification.
 * @param request The API request object.
 * @returns A JSON response confirming receipt or an error.
 */
export async function POST(request: Request) {
  try {
    const { firestore } = initializeFirebase();
    const data = await request.json();

    console.log('Webhook received:', data);

    // --- SAVE SALE TO FIRESTORE ---
    const vendasRef = firestore.collection('vendas');
    
    // Attempt to extract some common fields, but save the whole payload anyway
    const newSale = {
      status: data.event || 'unknown_event',
      customerName: data.customer?.name || null,
      value: data.transaction?.amount || null,
      receivedAt: Timestamp.now(),
      payload: data, // Store the raw payload for future reference
    };

    await vendasRef.add(newSale);
    // --- END SAVE SALE ---


    // --- CREATE NOTIFICATION ---
    const notificacoesRef = firestore.collection('notificacoes');
    let notificationMessage = `Novo evento de webhook recebido: ${newSale.status}`;
    let notificationTitle = "Novo Evento de Venda";

    const statusLowerCase = newSale.status.toLowerCase();
    const customerName = newSale.customerName || 'Cliente anônimo';
    const saleValue = formatCurrency(newSale.value);

    if (statusLowerCase.includes('pago') || statusLowerCase.includes('paid') || statusLowerCase.includes('approved')) {
      notificationTitle = "💸 PIX Pago!";
      notificationMessage = `Venda de ${saleValue} para ${customerName}`;
    } else if (statusLowerCase.includes('gerado') || statusLowerCase.includes('created') || statusLowerCase.includes('pending')) {
       notificationTitle = "⏳ PIX Gerado";
       notificationMessage = `Para ${customerName} no valor de ${saleValue}.`;
    }

    const newNotification = {
      message: notificationMessage,
      createdAt: Timestamp.now(),
      read: false,
      type: 'webhook_sale'
    };

    await notificacoesRef.add(newNotification);
    
    // --- SEND PUSH NOTIFICATION ---
    // We call this without awaiting to not block the response to the webhook provider
    sendPushNotification(notificationMessage, notificationTitle);
    // --- END PUSH NOTIFICATION ---

    // Return a success response
    return NextResponse.json({ 
      message: 'Webhook recebido, salvo e notificação criada com sucesso!', 
      dataRecebida: data 
    }, { status: 200 });

  } catch (error) {
    // Log any error that occurs during processing
    console.error('Erro ao processar o webhook:', error);

    // Return an error response
    return NextResponse.json({ 
      message: 'Erro ao processar a requisição.',
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    }, { status: 400 });
  }
}
