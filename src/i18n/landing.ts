import type { Locale } from './ui';

export const landing: Record<Locale, {
  title: string; preposition: string; words: string[]; description: string;
  audiencesTitle: string; audiences: { name: string; description: string }[];
  scienceTitle: string; principles: string[];
  humanTitle: string; humanDescription: string;
  humanCards: { title: string; description: string }[];
  boxes: { title: string; description: string }[];
  signupTitle: string; signupDescription: string;
  email: string; emailPlaceholder?: string; consent: string;
}> = {
  en: {
    title: 'Mobility intelligence', preposition: 'for',
    words: ['employers', 'destinations', 'cities', 'the planet', 'people'],
    description: "An innovative mobility management platform integrating cutting-edge social science and technology to deliver value to users, employers and destinations.",
    audiencesTitle: 'Mobility that works for you.',
    audiences: [
      { name: "Employer", description: "Understand your employees’ mobility needs. Turn commuting metrics and CO₂ accounting into tangible, actionable insights." },
      { name: "Destinations", description: "Help visitors find alternatives to driving. Personalized multimodal recommendations make your destination more attractive." },
      { name: "Public Sector", description: "Understand how and why people move. Make informed planning decisions with aggregated, privacy-preserving insights." },
    ],
    scienceTitle: "Mobility that meets your needs",
    humanTitle: 'Beyond homo economicus',
    humanDescription: "Mobility practices go beyond rational calculations. Habits, values and practical constraints matter too. ModalShift offers options that meet people's unique needs.",
    humanCards: [
      { title: 'Actual travel options', description: 'A bike lane only helps if you have a bike, know how to ride and feel safe doing so. A bus only works if it stops nearby and you can afford the fare. We consider your mobility abilities and the options you can actually use.' },
      { title: 'What matters to you', description: 'Two people can choose different routes for good reasons. One wants to arrive quickly. Another wants a quiet walk or time with friends. We look at what matters to you, including comfort, autonomy, speed and cost.' },
      { title: 'Tangible results', description: 'Effective mobility measures fit needs, priorities and constraints. ModalShift makes recommendations people can act on, turning mobility plans into long term, sustainable change.' },
    ],
    principles: ["Personalized recommendations attuned to your unique needs","Privacy-preserving, GDPR compliant","State-of-the-art multimodal routing engine","Actionable measures"],
    boxes: [
      { title: "Built in Switzerland, ready for the world", description: "Developed at EPFL, hosted in Switzerland. Scalable by design, all over the world." },
      { title: "Intuitive reporting", description: "Visual data story. CO₂ accounting. Cost-effective, tangible solutions." },
      { title: "Actionable insights", description: "Turn mobility metrics into practical measures that fit people’s needs, values and constraints." },
    ],
    signupTitle: 'Keep me posted', signupDescription: 'Be the first to hear what’s next for ModalShift.',
    email: 'Email address', consent: 'I agree to receive ModalShift updates by email.',
  },
  fr: {
    title: 'La mobilité intelligente', preposition: 'pour',
    words: ['les employeurs', 'les destinations', 'les villes', 'la planète', 'chacun'],
    description: "Une plateforme de gestion de la mobilité qui associe recherche en sciences sociales et technologies de pointe, au service des usagers, des employeurs et des destinations.",
    audiencesTitle: 'Une mobilité pensée pour vous.',
    audiences: [
      { name: "Employeurs", description: "Comprenez les besoins de déplacement de vos équipes. Analysez les trajets domicile-travail et calculez les émissions de CO₂ associées pour orienter vos actions." },
      { name: "Destinations", description: "Aidez vos visiteurs à venir autrement qu’en voiture. Des itinéraires personnalisés combinant plusieurs modes de transport rendent votre destination plus attractive." },
      { name: "Secteur public", description: "Comprenez les pratiques de déplacement et ce qui les motive. Appuyez vos décisions d’aménagement sur des analyses de données respectueuses de la vie privée." },
    ],
    scienceTitle: "Une mobilité adaptée à vos besoins",
    humanTitle: 'Au-delà de l’homo economicus',
    humanDescription: "Les pratiques de mobilité ne se résument pas à un calcul rationnel. Les habitudes, les valeurs et les contraintes du quotidien comptent aussi. ModalShift propose des solutions adaptées aux besoins de chacun.",
    humanCards: [
      { title: 'Vos possibilités de déplacement', description: 'Une piste cyclable n’est utile que si vous avez un vélo et vous vous sentez suffisamment en sécurité sur vos deux roues. Pour prendre le bus, il faut un arrêt à proximité, mais aussi un tarif abordable. Nous tenons compte de vos capacités de déplacement et des solutions à votre disposition.' },
      { title: 'Ce qui compte pour vous', description: 'Deux personnes peuvent choisir des trajets différents pour des raisons différentes. L’une veut arriver vite. L’autre préfère marcher au calme ou passer un moment avec des amis. Nous tenons compte de vos priorités : confort, autonomie, rapidité et coût.' },
      { title: 'Des résultats concrets', description: 'Pour être efficaces, les mesures de mobilité doivent tenir compte des besoins, des priorités et des contraintes de chacun. ModalShift propose des recommandations que l’on peut mettre en pratique au quotidien, pour que les plans de mobilité se traduisent par des changements durables.' },
    ],
    principles: ["Des recommandations adaptées à votre situation","Respect de la vie privée et conformité au RGPD","Un moteur de calcul d’itinéraires multimodaux de pointe","Des mesures applicables au quotidien"],
    boxes: [
      { title: "Développé en Suisse, pensé pour le monde", description: "Développé à l’EPFL et hébergé en Suisse. Une plateforme conçue pour se déployer à grande échelle, partout dans le monde." },
      { title: "Des rapports clairs", description: "Des visualisations intuitives et un bilan CO₂ pour identifier des solutions concrètes et économiques." },
      { title: "Des moyens pour agir", description: "Utilisez les données de mobilité pour définir des mesures adaptées aux besoins, aux valeurs et aux contraintes de chacun." },
    ],
    signupTitle: 'Tenez-moi au courant', signupDescription: 'Recevez les dernières nouvelles de ModalShift.',
    email: 'Adresse e-mail', consent: 'J’accepte de recevoir les actualités de ModalShift par e-mail.',
  },
  de: {
    title: 'Mobilität verstehen', preposition: 'für',
    words: ['Arbeitgebende', 'Zielorte', 'Städte', 'den Planeten', 'Menschen'],
    description: "Eine Plattform für Mobilitätsmanagement, die sozialwissenschaftliche Forschung mit moderner Technologie verbindet – für Nutzende, Arbeitgeber und Zielorte.",
    audiencesTitle: 'Mobilität, für Sie gedacht.',
    audiences: [
      { name: "Arbeitgebende", description: "Lernen Sie die Mobilitätsbedürfnisse Ihrer Mitarbeitenden kennen. Daten zu Arbeitswegen und CO₂-Emissionen helfen Ihnen, gezielte Massnahmen zu planen." },
      { name: "Zielorte", description: "Helfen Sie Ihren Gästen, Alternativen zum Auto zu finden. Individuelle Routenvorschläge, die verschiedene Verkehrsmittel kombinieren, machen Ihrer Standort attraktiver." },
      { name: "Öffentlicher Sektor", description: "Verstehen Sie, wie Menschen unterwegs sind und warum. Analysen auf Basis aggregierter, datenschutzkonforme Daten unterstützen Ihre Planung." },
    ],
    scienceTitle: "Mobilität nach Ihren Bedürfnissen",
    humanTitle: 'Jenseits des Homo economicus',
    humanDescription: "Unsere Mobilitätsverhalten lassen sich nicht allein mit rationalen Berechnungen erklären. Auch Gewohnheiten, Werte und die Anforderungen des Alltags spielen eine Rolle. ModalShift bietet Lösungen an, die auf persönliche Bedürfnisse abgestimmt sind.",
    humanCards: [
      { title: 'Ihre Mobilitätsmöglichkeiten', description: 'Ein Veloweg bringt Ihnen nur dann etwas, wenn Sie ein Velo haben, damit fahren können und sich dabei sicher fühlen. Der Bus kommt dann infrage, wenn eine Haltestelle in der Nähe liegt und die Fahrt bezahlbar ist. Wir berücksichtigen Ihre persönlichen Voraussetzungen und die Mobilitätsangebote, die Ihnen tatsächlich zur Verfügung stehen.' },
      { title: 'Was Ihnen wichtig ist', description: 'Zwei Menschen können für verschiedene Gründen zwei unterschiedliche Wege wählen. Eine Person möchte schnell ankommen. Eine andere geht lieber in Ruhe zu Fuss oder verbringt Zeit mit Freund*innen. Wir berücksichtigen, was Ihnen wichtig ist: Komfort, Autonomie, Reisezeit und Kosten.' },
      { title: 'Konkrete Ergebnisse', description: 'Mobilitätsmassnahmen wirken dann, wenn sie die Bedürfnisse, Prioritäten und Rahmenbedingungen der Menschen berücksichtigen. ModalShift gibt Empfehlungen, die sich im Alltag umsetzen lassen. So werden aus Mobilitätsplänen langfristige, nachhaltige Veränderungen.' },
    ],
    principles: ["Empfehlungen, die zu Ihren Bedürfnissen passen","Schutz der Privatsphäre und DSGVO-Konformität","Multimodale Routenplanung auf dem neuesten Stand der Technologie","Massnahmen, die sich im Alltag umsetzen lassen"],
    boxes: [
      { title: "In der Schweiz entwickelt, weltweit einsetzbar", description: "An der EPFL entwickelt und in der Schweiz gehostet. Für einen weltweiten Einsatz und wachsende Nutzerzahlen ausgelegt." },
      { title: "Übersichtliche Berichte", description: "Klar aufbereitete Daten und eine CO₂-Bilanz um konkrete und wirtschaftliche Lösungen zu finden." },
      { title: "Daten zum Handeln", description: "Nutzen Sie Mobilitätsdaten, um Massnahmen zu planen, die Bedürfnisse, Werte und persönliche Rahmenbedingungen berücksichtigen." },
    ],
    signupTitle: 'Bleiben Sie auf dem Laufenden', signupDescription: 'Entdecken Sie unsere Neuigkeiten und die nächsten Schritte bei ModalShift.',
    email: 'E-Mail-Adresse', consent: 'Ich möchte Neuigkeiten von ModalShift per E-Mail erhalten.',
  },
  it: {
    title: 'Mobilità intelligente', preposition: 'per',
    words: ['i datori di lavoro', 'le destinazioni', 'le città', 'il pianeta', 'le persone'],
    description: 'Una piattaforma innovativa per la gestione della mobilità, che unisce ricerca di punta nelle scienze sociali e tecnologia al servizio di persone, datori di lavoro e destinazioni.',
    audiencesTitle: 'La mobilità che fa per te.',
    audiences: [
      { name: 'Datori di lavoro', description: 'Comprendi le esigenze di mobilità dei tuoi dipendenti. Usa i dati sugli spostamenti casa-lavoro e sulle emissioni di CO₂ per definire interventi concreti.' },
      { name: 'Destinazioni', description: 'Aiuta i visitatori a raggiungerti senza auto. Itinerari personalizzati che combinano più mezzi di trasporto rendono la tua destinazione più attrattiva.' },
      { name: 'Settore pubblico', description: 'Comprendi come si spostano le persone e perché. Basa le decisioni di pianificazione su analisi di dati aggregati, nel rispetto della privacy.' },
    ],
    scienceTitle: 'Una mobilità adatta alle tue esigenze',
    humanTitle: 'Oltre l’homo economicus',
    humanDescription: 'Il modo in cui ci spostiamo non dipende solo da calcoli razionali. Contano anche abitudini, valori e vincoli quotidiani. ModalShift propone alternative adatte alle esigenze di ciascuno.',
    humanCards: [
      { title: 'Le opzioni a tua disposizione', description: 'Una pista ciclabile è utile solo se hai una bici, sai usarla e ti senti al sicuro. Per prendere l’autobus servono una fermata vicina e un biglietto a un prezzo accessibile. Teniamo conto delle tue capacità e dei mezzi di trasporto a tua disposizione.' },
      { title: 'Quello che conta per te', description: 'Due persone possono scegliere percorsi diversi per buone ragioni. Una vuole arrivare in fretta. L’altra preferisce una passeggiata tranquilla o un po’ di tempo con gli amici. Consideriamo ciò che conta per te: comfort, autonomia, rapidità e costi.' },
      { title: 'Risultati concreti', description: 'Le misure di mobilità funzionano quando rispondono alle esigenze, alle priorità e ai vincoli delle persone. ModalShift propone raccomandazioni applicabili nella vita quotidiana, trasformando i piani di mobilità in cambiamenti duraturi e sostenibili.' },
    ],
    principles: ['Raccomandazioni su misura per le tue esigenze', 'Tutela della privacy e conformità al GDPR', 'Calcolo di itinerari multimodali all’avanguardia', 'Misure concrete, applicabili ogni giorno'],
    boxes: [
      { title: 'Sviluppato in Svizzera, pensato per il mondo', description: 'Sviluppato all’EPFL e ospitato in Svizzera. Progettato per crescere e adattarsi a contesti di tutto il mondo.' },
      { title: 'Report chiari e intuitivi', description: 'Dati facili da leggere e bilancio delle emissioni di CO₂, per individuare soluzioni concrete e convenienti.' },
      { title: 'Dai dati all’azione', description: 'Usa i dati di mobilità per definire misure adatte alle esigenze, ai valori e ai vincoli delle persone.' },
    ],
    signupTitle: 'Tienimi al corrente', signupDescription: 'Ricevi le ultime novità su ModalShift.',
    email: 'Indirizzo e-mail', emailPlaceholder: 'nome@esempio.com', consent: 'Acconsento a ricevere aggiornamenti su ModalShift via e-mail.',
  },
};
