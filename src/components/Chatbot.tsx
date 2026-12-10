import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const TOPICS: { label: string; answer: string }[] = [
  { label: "Demander une cotation", answer: "Pour une cotation, remplissez le formulaire de contact en indiquant le type d'opération (import ou export) et le mode de transport. Un membre de notre équipe vous recontactera." },
  { label: "Transit & dédouanement", answer: "Consensus Omnium accompagne les entreprises dans leurs opérations de transit et de commission en douane au Maroc, depuis 1999. Pour un dossier précis, notre équipe vous répondra directement." },
  { label: "Transport maritime", answer: "Nous organisons des opérations de transport maritime pour vos marchandises en import et en export. Contactez-nous pour étudier votre besoin." },
  { label: "Transport aérien", answer: "Nous prenons en charge des opérations de fret aérien. Pour toute question spécifique, un conseiller vous répondra." },
  { label: "Transport terrestre", answer: "Nous organisons des opérations de transport terrestre. Décrivez votre besoin via le formulaire pour être recontacté." },
  { label: "Contact", answer: "Le plus simple : utilisez le formulaire de contact en bas de page. Un interlocuteur humain prendra en charge votre demande." },
];

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Bonjour 👋 Comment pouvons-nous vous aider ?" },
  ]);
  const ask = (t: (typeof TOPICS)[number]) =>
    setMsgs((m) => [...m, { from: "user", text: t.label }, { from: "bot", text: t.answer }]);

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-6 md:right-6">
      {open && (
        <div className="mb-3 flex h-[28rem] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div>
              <p className="font-display text-sm font-semibold">Consensus Omnium</p>
              <p className="text-xs opacity-75">Assistant d'orientation</p>
            </div>
            <button aria-label="Fermer" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-4 text-sm">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "bot" ? "mr-8 rounded-lg bg-muted p-3" : "ml-8 rounded-lg bg-accent p-3 text-accent-foreground"}>{m.text}</div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 border-t p-3">
            {TOPICS.map((t) => (
              <button key={t.label} onClick={() => ask(t)} className="rounded-full border px-3 py-1 text-xs hover:border-accent hover:text-accent">{t.label}</button>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="rounded-full bg-primary px-3 py-1 text-xs text-primary-foreground">Parler à un conseiller</a>
          </div>
        </div>
      )}
      <button aria-label="Ouvrir l'assistant" onClick={() => setOpen((o) => !o)} className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-xl transition-transform hover:scale-105">
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}
