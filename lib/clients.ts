import type { Lang } from "./i18n";

// Real clients the owner allowed us to name, by project id from lib/data.ts. Only what the owner said: no quotes, no phone.
type Client = { label: string; who: string };
export const clients: Record<string, Partial<Record<Lang, Client>>> = {
  dizeltrade: {
    ru: { label: "Клиент", who: "Василий Сперанский, Россия. Возит топливо в труднодоступные места." },
    en: { label: "Client", who: "Vasily Speransky, Russia. Delivers fuel to hard-to-reach places." },
    de: { label: "Kunde", who: "Wassili Speranski, Russland. Liefert Kraftstoff an schwer erreichbare Orte." },
    fr: { label: "Client", who: "Vassili Speranski, Russie. Livre du carburant dans des lieux difficiles d'accès." },
    sk: { label: "Klient", who: "Vasilij Speranskij, Rusko. Vozí palivo na ťažko dostupné miesta." },
    cs: { label: "Klient", who: "Vasilij Speranskij, Rusko. Vozí palivo na těžko dostupná místa." },
    kk: { label: "Клиент", who: "Василий Сперанский, Ресей. Жетуі қиын жерлерге жанармай тасиды." },
  },
};
