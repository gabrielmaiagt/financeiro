import { NextResponse } from 'next/server';

/**
 * Lida com requisições POST para o endpoint do webhook.
 * Ele espera um corpo de requisição em formato JSON.
 * @param request O objeto de requisição da API.
 * @returns Uma resposta JSON confirmando o recebimento ou um erro.
 */
export async function POST(request: Request) {
  try {
    // Extrai o corpo JSON da requisição
    const data = await request.json();

    // Log dos dados recebidos no console do servidor para depuração
    console.log('Webhook recebido com os seguintes dados:', data);

    // ---
    // AQUI VOCÊ PODE ADICIONAR SUA LÓGICA
    // Ex: Salvar os dados no Firestore, enviar uma notificação, etc.
    // ---

    // Retorna uma resposta de sucesso
    return NextResponse.json({ 
      message: 'Webhook recebido com sucesso!', 
      dataRecebida: data 
    }, { status: 200 });

  } catch (error) {
    // Log de qualquer erro que ocorra durante o processamento
    console.error('Erro ao processar o webhook:', error);

    // Retorna uma resposta de erro
    return NextResponse.json({ 
      message: 'Erro ao processar a requisição.',
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    }, { status: 400 });
  }
}
