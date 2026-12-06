const FACTS = [
  { term: 'Sede', desc: 'Oficina própria em São José dos Pinhais, no bairro Boneca do Iguaçu.' },
  { term: 'Onde atendemos', desc: 'Grande Curitiba e litoral paranaense, na oficina ou com a oficina móvel.' },
  { term: 'Equipamentos', desc: 'Recicladoras de gás e scanners automotivos modernos.' },
  { term: 'Veículos', desc: 'Linha leve e pesada: carros, vans, caminhões e ônibus.' },
]

export default function About() {
  return (
    <section id="sobre" className="bg-frost py-20 md:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h2 className="h-section">Oficina própria e atendimento em toda a Grande Curitiba</h2>
          <p className="mt-6 max-w-xl text-navy/80">
            A NovoAr atua na instalação e na manutenção de ar condicionado e ar quente automotivo. Nossa
            base é simples: identificar o problema do jeito certo e aplicar uma solução honesta, com
            ferramentas atualizadas e atendimento de verdade.
          </p>
          <p className="mt-4 max-w-xl text-navy/80">
            Venha nos fazer uma visita. Fazemos orçamento sem compromisso.
          </p>

          <dl className="mt-8 border-t-2 border-navy">
            {FACTS.map((f) => (
              <div key={f.term} className="grid gap-1 border-b border-navy/20 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                <dt className="font-bold">{f.term}</dt>
                <dd className="text-navy/80">{f.desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6">
          <img
            src="/images/fachada.jpg"
            alt="Projeto da fachada da oficina NovoAr com o letreiro iluminado"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-md bg-navy-900 object-cover"
          />
          <p className="mt-3 text-sm text-navy/60">Projeto da fachada da sede em São José dos Pinhais.</p>
        </div>
      </div>
    </section>
  )
}
