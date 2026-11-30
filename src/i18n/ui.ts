export const defaultLocale = "en";
export const locales = {
  "en": {
    "code": "EN",
    "label": "English"
  },
  "fr": {
    "code": "FR",
    "label": "Français"
  },
  "de": {
    "code": "DE",
    "label": "Deutsch"
  },
  "it": {
    "code": "IT",
    "label": "Italiano"
  }
};
export type Locale = keyof typeof locales;
export const localeList = Object.keys(locales) as Locale[];

export function localePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`;
}

export const ui = {
  "en": {
    "langLabel": "Language",
    "footer": {
      "tagline": "Personalized mobility options, intuitive reporting, and mobility intelligence powered by cutting-edge research.",
      "explore": "Explore",
      "supported": "Supported by Innosuisse — Swiss Innovation Agency"
    }
  },
  "fr": {
    "langLabel": "Langue",
    "footer": {
      "tagline": "Des solutions de mobilité personnalisées, des rapports clairs et des analyses pour éclairer vos décisions, fondés sur la recherche de pointe.",
      "explore": "Découvrir",
      "supported": "Soutenu par Innosuisse — Agence suisse pour l’encouragement de l’innovation"
    }
  },
  "de": {
    "langLabel": "Sprache",
    "footer": {
      "tagline": "Individuelle Mobilitätslösungen, übersichtliche Berichte und fundierte Analysen als Entscheidungsgrundlage – entwickelt auf Grundlage neuester Forschung.",
      "explore": "Entdecken",
      "supported": "Unterstützt durch Innosuisse — Schweizerische Agentur für Innovationsförderung"
    }
  },
  "it": {
    "langLabel": "Lingua",
    "footer": {
      "tagline": "Soluzioni di mobilità personalizzate, report intuitivi e analisi a supporto delle decisioni, basati sulla ricerca più avanzata.",
      "explore": "Scopri",
      "supported": "Con il sostegno di Innosuisse — Agenzia svizzera per la promozione dell’innovazione"
    }
  }
} satisfies Record<Locale, { langLabel: string; footer: { tagline: string; explore: string; supported: string; } }>;
