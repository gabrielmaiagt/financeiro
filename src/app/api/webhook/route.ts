import { NextResponse } from 'next/server';
import { initializeFirebase } from '@/firebase/server';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

/**
 * Handles POST requests to the webhook endpoint.
 * It expects a JSON body, saves it to Firestore, and returns a confirmation.
 * @param request The API request object.
 * @returns A JSON response confirming receipt or an error.
 */
export async function POST(request: Request) {
  try {
    const { firestore } = initializeFirebase();
    const data = await request.json();

    console.log('Webhook received:', data);

    // --- SAVE TO FIRESTORE ---
    const vendasRef = collection(firestore, 'vendas');
    
    // Attempt to extract some common fields, but save the whole payload anyway
    const newSale = {
      status: data.event || 'unknown_event',
      customerName: data.customer?.name || null,
      value: data.transaction?.amount || null,
      receivedAt: Timestamp.now(),
      payload: data, // Store the raw payload for future reference
    };

    await addDoc(vendasRef, newSale);
    // --- END ---


    // Return a success response
    return NextResponse.json({ 
      message: 'Webhook recebido e salvo com sucesso!', 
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

    