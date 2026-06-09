import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-300 mb-4">La nostra storia</p>
          <h1 className="text-5xl font-bold mb-6">Chi siamo</h1>
          <p className="text-xl text-indigo-200 max-w-2xl mx-auto">
            Un team di professionisti appassionati, dedicati a creare soluzioni digitali di eccellenza.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">La nostra missione</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Trasformiamo le idee in realtà digitale</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Siamo un team di professionisti con oltre 10 anni di esperienza nel settore digitale. La nostra missione è aiutare le aziende di ogni dimensione a crescere online, offrendo strumenti potenti ma semplici da usare.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Crediamo che la tecnologia debba essere accessibile a tutti. Per questo abbiamo creato soluzioni che non richiedono conoscenze tecniche, permettendo a ogni imprenditore di gestire la propria presenza online in totale autonomia.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[{ value: "500+", label: "Clienti soddisfatti" }, { value: "10+", label: "Anni di esperienza" }, { value: "98%", label: "Tasso di soddisfazione" }].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-3xl font-bold text-primary">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
              <Button asChild><Link href="/contact">Lavora con noi</Link></Button>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 aspect-[4/3] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-12 h-12 text-primary/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p className="text-gray-400 text-sm">Il nostro team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">I nostri valori</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Cosa ci guida ogni giorno</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🎯", title: "Eccellenza", desc: "Non ci accontentiamo del sufficiente. Ogni progetto viene curato nei minimi dettagli per superare le aspettative." },
              { icon: "🤝", title: "Fiducia", desc: "Costruiamo relazioni durature con i nostri clienti basate sulla trasparenza e sull'onestà." },
              { icon: "🚀", title: "Innovazione", desc: "Restiamo sempre aggiornati sulle ultime tecnologie per offrire soluzioni all'avanguardia." },
            ].map((val, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="text-4xl mb-4">{val.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{val.title}</h3>
                <p className="text-gray-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Le persone</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Il nostro team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Marco Bianchi", role: "CEO & Founder", initial: "M" },
              { name: "Sara Rossi", role: "Design Director", initial: "S" },
              { name: "Luca Ferrari", role: "Tech Lead", initial: "L" },
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center mx-auto mb-4 text-white text-3xl font-bold">
                  {member.initial}
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
                <p className="text-gray-500 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 to-purple-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Vuoi far parte del nostro progetto?</h2>
          <p className="text-indigo-200 text-lg mb-8">Contattaci per scoprire come possiamo aiutare la tua azienda a crescere.</p>
          <Button size="lg" className="bg-white text-indigo-700 hover:bg-gray-100 font-semibold" asChild>
            <Link href="/contact">Contattaci ora</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
