const STEPS = [
  { title: 'Recuperação', text: 'O gás que está no sistema é retirado e recuperado, sem ir para o ar.' },
  { title: 'Vácuo', text: 'O circuito é esvaziado para remover ar e umidade.' },
  { title: 'Teste de vazamento', text: 'Confirmamos que o sistema está vedado antes de carregar.' },
  { title: 'Carga exata', text: 'O gás entra na quantidade indicada pelo fabricante do veículo.' },
]

export default function Method() {
  return (
    <section className="bg-navy py-20 text-white md:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <img
            src="/images/manutencao-ac.webp"
            alt="Carro em movimento numa estrada ao entardecer"
            loading="lazy"
            className="aspect-[16/10] w-full rounded-md object-cover"
          />
        </div>

        <div className="lg:col-span-5">
          <h2 className="h-section">A recarga de gás é feita em quatro etapas</h2>
          <p className="mt-5 text-white/75">
            Trabalhamos com máquina recicladora: o gás que sai do sistema é recuperado e a carga nova é
            medida, sem desperdício.
          </p>

          <ol className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5 py-4">
                <span className="w-9 shrink-0 font-display text-4xl font-extrabold leading-none text-azul-300">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-sans text-lg font-bold leading-snug tracking-normal">{s.title}</h3>
                  <p className="text-white/70">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}