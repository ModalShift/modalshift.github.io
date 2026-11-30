import type { Locale } from './ui';

export const newsletterCopy = {
  en: {
    privacy: 'Your email address will only be used to send you our updates. You can unsubscribe at any time.',
    confirmation: 'Check your inbox to confirm your subscription.',
    confirmationDetail: 'We’ve sent you a confirmation email. Click its link to start receiving updates from ModalShift.',
    sending: 'Sending…',
    networkError: 'We couldn’t send your request. Please try again.',
    captchaError: 'Verification failed. Please try again.',
    unavailable: 'Verification could not load. Please reload the page and try again.',
    javascript: 'Please enable JavaScript to subscribe.',
    captcha: { error: 'Verification failed. Please try again.', expired: 'Verification expired. Please try again.', label: 'I am not a robot', verified: 'Verified', verifying: 'Verifying…', waitAlert: 'Verification in progress. Please wait.' },
  },
  fr: {
    privacy: 'Votre adresse e-mail servira uniquement à vous envoyer nos actualités. Vous pourrez vous désinscrire à tout moment.',
    confirmation: 'Confirmez votre inscription par e-mail.',
    confirmationDetail: 'Nous vous avons envoyé un e-mail de confirmation. Cliquez sur son lien pour recevoir les actualités de ModalShift.',
    sending: 'Envoi en cours…',
    networkError: 'Votre demande n’a pas pu être envoyée. Veuillez réessayer.',
    captchaError: 'La vérification a échoué. Veuillez réessayer.',
    unavailable: 'La vérification n’a pas pu se charger. Veuillez actualiser la page et réessayer.',
    javascript: 'Veuillez activer JavaScript pour vous inscrire.',
    captcha: { error: 'La vérification a échoué. Veuillez réessayer.', expired: 'La vérification a expiré. Veuillez réessayer.', label: 'Je ne suis pas un robot', verified: 'Vérifié', verifying: 'Vérification en cours…', waitAlert: 'Vérification en cours. Veuillez patienter.' },
  },
  de: {
    privacy: 'Wir verwenden Ihre E-Mail-Adresse ausschliesslich, um Ihnen unsere Neuigkeiten zu senden. Sie können sich jederzeit abmelden.',
    confirmation: 'Bestätigen Sie Ihre Anmeldung per E-Mail.',
    confirmationDetail: 'Wir haben Ihnen eine Bestätigungs-E-Mail geschickt. Klicken Sie auf den Link, um Neuigkeiten von ModalShift zu erhalten.',
    sending: 'Wird gesendet…',
    networkError: 'Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.',
    captchaError: 'Die Verifizierung ist fehlgeschlagen. Bitte versuchen Sie es erneut.',
    unavailable: 'Die Verifizierung konnte nicht geladen werden. Bitte laden Sie die Seite neu und versuchen Sie es erneut.',
    javascript: 'Bitte aktivieren Sie JavaScript, um sich anzumelden.',
    captcha: { error: 'Die Verifizierung ist fehlgeschlagen. Bitte versuchen Sie es erneut.', expired: 'Die Verifizierung ist abgelaufen. Bitte versuchen Sie es erneut.', label: 'Ich bin kein Roboter', verified: 'Verifiziert', verifying: 'Wird überprüft…', waitAlert: 'Verifizierung läuft. Bitte warten.' },
  },
  it: {
    privacy: 'Il tuo indirizzo e-mail sarà utilizzato solo per inviarti i nostri aggiornamenti. Potrai annullare l’iscrizione in qualsiasi momento.',
    confirmation: 'Conferma l’iscrizione via e-mail.',
    confirmationDetail: 'Ti abbiamo inviato un’e-mail di conferma. Segui il link per ricevere le novità di ModalShift.',
    sending: 'Invio in corso…',
    networkError: 'Non è stato possibile inviare la richiesta. Riprova.',
    captchaError: 'La verifica non è riuscita. Riprova.',
    unavailable: 'Non è stato possibile caricare la verifica. Ricarica la pagina e riprova.',
    javascript: 'Attiva JavaScript per iscriverti.',
    captcha: { error: 'La verifica non è riuscita. Riprova.', expired: 'La verifica è scaduta. Riprova.', label: 'Non sono un robot', verified: 'Verificato', verifying: 'Verifica in corso…', waitAlert: 'Verifica in corso. Attendi.' },
  },
} satisfies Record<Locale, {
  privacy: string; confirmation: string; confirmationDetail: string;
  sending: string; networkError: string; captchaError: string; unavailable: string; javascript: string;
  captcha: Record<string, string>;
}>;
