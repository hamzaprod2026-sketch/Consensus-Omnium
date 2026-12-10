import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Anchor, Plane, Truck, FileCheck2, ArrowRight, Calendar, Menu, X, Mail, Phone, MapPin, Globe2, Layers, Handshake, ShieldCheck } from "lucide-react";
import hero from "@/assets/hero-port.jpg";
import maritime from "@/assets/maritime.jpg";
import aerien from "@/assets/aerien.jpg";
import terrestre from "@/assets/terrestre.jpg";
import { Chatbot } from "@/components/Chatbot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Consensus Omnium — Transit & dédouanement à Casablanca" },
      { name: "description", content: "Commissionnaire en douane à Casablanca depuis 1999 : transit, dédouanement et transport maritime, aérien et terrestre pour vos opérations import-export." },
      { property: "og:title", content: "Consensus Omnium — Transit & dédouanement" },
      { property: "og:description", content: "Votre partenaire transit et douane au Maroc depuis 1999. Maritime, aérien, terrestre." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["Services", "#services"],
  ["À propos", "#apropos"],
  ["Modes de transport", "#transport"],
  ["Contact", "#contact"],
];

const CTA = "inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:brightness-110";
const CTA2 = "inline-flex items-center justify-center gap-2 rounded-md border border-current px-6 py-3 text-sm font-semibold transition hover:bg-primary-foreground/10";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{children}</p>;
}

function Index() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-primary-foreground/10 bg-navy-deep/90 text-primary-foreground backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <a href="#" className="font-display text-lg font-bold tracking-tight">Consensus<span className="text-accent"> Omnium</span></a>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            {NAV.map(([l, h]) => <a key={h} href={h} className="opacity-80 hover:opacity-100">{l}</a>)}
            <a href="#contact" className={CTA + " py-2"}>Demander une cotation</a>
          </nav>
          <button className="md:hidden" aria-label="Menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
        </div>
        {menu && (
          <nav className="flex flex-col gap-4 border-t border-primary-foreground/10 px-5 py-5 md:hidden">
            {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setMenu(false)}>{l}</a>)}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-navy-deep text-primary-foreground">
        <img src={hero} alt="Port à conteneurs au crépuscule" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:pb-24">
          <Eyebrow>Commissionnaire en douane · Casablanca</Eyebrow>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] md:text-6xl">Transit & dédouanement pour vos opérations import-export</h1>
          <p className="mt-6 max-w-xl text-base opacity-85 md:text-lg">Consensus Omnium accompagne les entreprises au Maroc dans leurs formalités douanières et l'organisation de leurs transports maritimes, aériens et terrestres.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className={CTA}>Demander une cotation <ArrowRight className="h-4 w-4" /></a>
            <a href="#contact" className={CTA2}>Nous contacter</a>
          </div>
        </div>
      </section>

      {/* Reassurance band */}
      <section className="border-b bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border md:grid-cols-5">
          {[[Calendar, "Depuis 1999"], [Anchor, "Maritime"], [Plane, "Aérien"], [Truck, "Terrestre"], [FileCheck2, "Douane"]].map(([I, l], i) => {
            const Icon = I as typeof Anchor;
            return (
              <div key={i} className="flex items-center justify-center gap-3 bg-card py-6 text-sm font-semibold text-primary last:col-span-2 md:last:col-span-1">
                <Icon className="h-5 w-5 text-accent" /> {l as string}
              </div>
            );
          })}
        </div>
      </section>

      {/* About */}
      <section id="apropos" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <Eyebrow>À propos</Eyebrow>
          <h2 className="text-3xl font-semibold text-primary md:text-4xl">Un partenaire transit et douane au service des entreprises depuis 1999.</h2>
        </div>
        <div className="space-y-4 text-muted-foreground md:pt-8">
          <p>Basée à Casablanca, Consensus Omnium est spécialisée dans le transit et la commission en douane. Nous accompagnons les entreprises importatrices et exportatrices dans la gestion de leurs opérations au Maroc.</p>
          <p>Notre activité couvre les formalités douanières ainsi que l'organisation des transports maritime, aérien et terrestre, pour offrir un interlocuteur unique sur l'ensemble de la chaîne.</p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-muted py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <Eyebrow>Services</Eyebrow>
          <h2 className="max-w-2xl text-3xl font-semibold text-primary md:text-4xl">Ce que nous prenons en charge</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [FileCheck2, "Transit & dédouanement", "Prise en charge des formalités et déclarations douanières pour vos marchandises."],
              [Anchor, "Transport maritime", "Organisation de vos opérations de fret maritime à l'import comme à l'export."],
              [Plane, "Transport aérien", "Organisation de vos expéditions par fret aérien."],
              [Truck, "Transport terrestre", "Organisation de vos acheminements par voie terrestre."],
              [Globe2, "Import / Export", "Accompagnement des entreprises dans leurs opérations import-export au Maroc."],
            ].map(([I, t, d]) => {
              const Icon = I as typeof Anchor;
              return (
                <div key={t as string} className="group rounded-lg border bg-card p-7 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md bg-primary text-primary-foreground group-hover:bg-accent"><Icon className="h-5 w-5" /></div>
                  <h3 className="text-lg font-semibold text-primary">{t as string}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d as string}</p>
                </div>
              );
            })}
            <a href="#contact" className="flex flex-col justify-between rounded-lg bg-primary p-7 text-primary-foreground">
              <h3 className="text-lg font-semibold">Un besoin spécifique ?</h3>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">Demander une cotation <ArrowRight className="h-4 w-4" /></span>
            </a>
          </div>
        </div>
      </section>

      {/* Transport modes */}
      <section id="transport" className="mx-auto max-w-7xl px-5 py-20 md:py-28">
        <Eyebrow>Modes de transport</Eyebrow>
        <h2 className="max-w-2xl text-3xl font-semibold text-primary md:text-4xl">Une approche multimodale</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[[maritime, "Maritime", Anchor], [aerien, "Aérien", Plane], [terrestre, "Terrestre", Truck]].map(([img, t, I]) => {
            const Icon = I as typeof Anchor;
            return (
              <div key={t as string} className="group relative aspect-[4/5] overflow-hidden rounded-lg">
                <img src={img as string} alt={`Transport ${t}`} loading="lazy" width={1024} height={768} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/20 to-transparent" />
                <div className="absolute bottom-0 p-7 text-primary-foreground">
                  <Icon className="mb-3 h-6 w-6 text-accent" />
                  <h3 className="text-2xl font-semibold">{t as string}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Customs expertise */}
      <section className="bg-navy-deep py-20 text-primary-foreground md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2">
          <div>
            <Eyebrow>Expertise douanière</Eyebrow>
            <h2 className="text-3xl font-semibold md:text-4xl">La douane, au cœur de notre métier.</h2>
            <p className="mt-6 opacity-80">En tant que commissionnaire en douane, nous intervenons sur la préparation et le suivi des formalités liées à vos marchandises, afin de fluidifier le passage de vos opérations d'import et d'export.</p>
            <a href="#contact" className={CTA + " mt-8"}>Soumettre un dossier</a>
          </div>
          <ul className="space-y-px overflow-hidden rounded-lg bg-primary-foreground/10">
            {["Préparation des documents douaniers", "Déclarations en douane import et export", "Coordination avec le transport", "Suivi de l'opération jusqu'à sa clôture"].map((x, i) => (
              <li key={x} className="flex items-center gap-5 bg-navy-deep/60 p-6">
                <span className="font-display text-sm text-accent">0{i + 1}</span>
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:py-28">
        <Eyebrow>Pourquoi Consensus Omnium ?</Eyebrow>
        <h2 className="max-w-2xl text-3xl font-semibold text-primary md:text-4xl">Expérience, expertise et accompagnement</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Calendar, "Expérience", "Une activité menée depuis 1999 au Maroc."],
            [ShieldCheck, "Expertise transit", "Une spécialisation dans le transit et la commission en douane."],
            [Layers, "Approche multimodale", "Maritime, aérien et terrestre réunis chez un même interlocuteur."],
            [Handshake, "Accompagnement", "Un suivi professionnel de vos opérations, de la demande au dénouement."],
          ].map(([I, t, d]) => {
            const Icon = I as typeof Anchor;
            return (
              <div key={t as string} className="border-t-2 border-accent pt-6">
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 text-lg font-semibold text-primary">{t as string}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="bg-muted py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <Eyebrow>Notre processus</Eyebrow>
          <h2 className="text-3xl font-semibold text-primary md:text-4xl">4 étapes, un interlocuteur</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-4">
            {[["Demande", "Vous nous transmettez votre besoin."], ["Analyse", "Nous étudions votre opération et ses contraintes."], ["Organisation", "Nous organisons transport et formalités."], ["Suivi", "Nous suivons l'opération jusqu'à son terme."]].map(([t, d], i) => (
              <li key={t} className="rounded-lg bg-card p-7">
                <span className="font-display text-4xl font-semibold text-accent">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-primary">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="text-3xl font-semibold md:text-5xl">Vous avez une opération d'import ou d'export ?</h2>
          <p className="mx-auto mt-5 max-w-xl opacity-80">Décrivez-nous votre besoin, notre équipe revient vers vous.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#contact" className={CTA}>Demander une cotation</a>
            <a href="#contact" className={CTA2}>Nous contacter</a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="text-3xl font-semibold text-primary md:text-4xl">Parlons de votre opération</h2>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex gap-3"><Phone className="h-5 w-5 text-accent" /> <span className="text-muted-foreground">[Téléphone à compléter après validation]</span></li>
            <li className="flex gap-3"><Mail className="h-5 w-5 text-accent" /> <span className="text-muted-foreground">[Email à compléter après validation]</span></li>
            <li className="flex gap-3"><MapPin className="h-5 w-5 text-accent" /> <span className="text-muted-foreground">[Adresse à compléter] — Casablanca, Maroc</span></li>
          </ul>
          <iframe title="Carte Casablanca" loading="lazy" className="mt-8 h-64 w-full rounded-lg border" src="https://www.google.com/maps?q=Casablanca,Maroc&output=embed" />
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="space-y-4 rounded-lg border bg-card p-7 shadow-sm"
        >
          {sent ? (
            <div className="py-16 text-center">
              <h3 className="text-xl font-semibold text-primary">Merci, votre demande est prête.</h3>
              <p className="mt-2 text-sm text-muted-foreground">Nous reviendrons vers vous rapidement.</p>
            </div>
          ) : (
            <>
              {[["Nom", "text"], ["Société", "text"], ["Téléphone ou email", "text"]].map(([l, t]) => (
                <label key={l} className="block text-sm font-medium text-primary">{l}
                  <input required type={t} className="mt-1.5 w-full rounded-md border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring" />
                </label>
              ))}
              <label className="block text-sm font-medium text-primary">Type d'opération
                <select required className="mt-1.5 w-full rounded-md border bg-background px-3 py-2.5">
                  <option>Import</option><option>Export</option><option>Dédouanement</option><option>Autre</option>
                </select>
              </label>
              <label className="block text-sm font-medium text-primary">Message
                <textarea rows={4} className="mt-1.5 w-full rounded-md border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-ring" />
              </label>
              <button type="submit" className={CTA + " w-full"}>Demander une cotation</button>
            </>
          )}
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-navy-deep pb-24 pt-12 text-primary-foreground md:pb-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 text-sm md:flex-row">
          <div>
            <p className="font-display text-lg font-bold">Consensus<span className="text-accent"> Omnium</span></p>
            <p className="mt-2 opacity-70">Transit & commission en douane — Casablanca, depuis 1999.</p>
          </div>
          <nav className="flex flex-wrap gap-6 opacity-80">{NAV.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav>
        </div>
        <p className="mx-auto mt-10 max-w-7xl px-5 text-xs opacity-50">© {new Date().getFullYear()} Consensus Omnium. Tous droits réservés.</p>
      </footer>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-card p-3 md:hidden">
        <a href="#contact" className={CTA + " w-full"}>Demander une cotation</a>
      </div>

      <Chatbot />
    </div>
  );
}
