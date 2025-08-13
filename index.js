const functions = require('firebase-functions');
const { google } = require('googleapis');

// Suas credenciais do OAuth Client ID
const GOOGLE_CLIENT_ID = 'SEU_CLIENT_ID';
const GOOGLE_CLIENT_SECRET = 'SEU_CLIENT_SECRET';

// Sua URL de redirecionamento (normalmente é a URL do seu site)
const GOOGLE_REDIRECT_URL = 'https://sua-agenda-coletiva.netlify.app';

exports.createEventWithMeet = functions.https.onCall(async (data, context) => {
  const eventData = data;

  try {
    // --- Lógica de autenticação e chamada da API do Google Calendar vai aqui ---
    //
    // Esta parte é mais avançada. O ideal é que a função já tenha acesso a um
    // token de autorização para criar o evento no Google Calendar.
    //
    // A chamada da API seria parecida com isto:
    // const auth = new google.auth.OAuth2(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URL);
    // auth.setCredentials({ access_token: 'SEU_ACCESS_TOKEN' });
    //
    // const calendar = google.calendar({ version: 'v3', auth });
    // const res = await calendar.events.insert({
    //   calendarId: 'primary', // ou o ID do calendário que você quer usar
    //   conferenceDataVersion: 1,
    //   requestBody: {
    //     summary: eventData.title,
    //     start: { dateTime: eventData.start },
    //     end: { dateTime: eventData.end },
    //     conferenceData: { createRequest: { requestId: 'seu-id-unico' } }
    //   }
    // });
    //
    // O link do Meet estaria em `res.data.hangoutLink`.
    //
    // Retornaríamos os dados do evento, incluindo o link do Meet.
    // return { ...eventData, meetLink: res.data.hangoutLink };

    // Por enquanto, vamos retornar uma resposta de teste
    console.log('Dados do evento recebidos:', eventData);
    return {
      ...eventData,
      meetLink: 'https://meet.google.com/xyz-abcd-efg',
      message: 'Função executada com sucesso!'
    };

  } catch (error) {
    console.error('Erro na Cloud Function:', error);
    throw new functions.https.HttpsError('internal', 'Erro ao criar evento.', error);
  }
});
