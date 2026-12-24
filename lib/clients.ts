import type { Lang } from "./i18n";

// Real clients the owner allowed us to name, by project id from lib/data.ts. Only what the owner said: no quotes, no phone.
// A language without its own entry shows nothing: the Russian client is named in Russian and Kazakh only.
type Client = { label: string; who: string };
export const clients: Record<string, Partial<Record<Lang, Client>>> = {
  dizeltrade: {
    ru: { label: "Клиент", who: "Василий Сперанский, Россия. Возит топливо в труднодоступные места." },
    kk: { label: "Клиент", who: "Василий Сперанский, Ресей. Жетуі қиын жерлерге жанармай тасиды." },
  },
};
