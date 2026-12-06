import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { wpp } from '../config'

type Service = {
  title: string
  text: string
  image: string
  alt: string
  slug: string
  quote: string
}

const SERVICES: Service[] = [
  {
    title: 'Manutenção e revisão',
    text: 'Diagnóstico do sistema, teste de vazamento e reparo de mangueiras, conexões e componentes, para o ar voltar a gelar de verdade.',
    image: '/images/manutencao-ac.jpg',
    alt: 'Técnico ajustando manômetros do ar condicionado',
    slug: 'manutencao',
    quote: 'Olá! Quero um orçamento de manutenção e revisão do ar condicionado.',
  },
  {
    title: 'Recarga e troca de gás',
    text: 'Recuperação do gás na máquina recicladora, vácuo, teste de vazamento e carga na quantidade exata do seu veículo.',
    image: '/images/troca-de-gas.jpg',
    alt: 'Manômetros e mangueiras do ar condicionado',
    slug: 'troca-de-gas',
    quote: 'Olá! Quero um orçamento de recarga e troca de gás do ar condicionado.',
  },
  {
    title: 'Filtro de cabine',
    text: 'Troca do filtro que retém poeira e pólen. Devolve o fluxo de ar e tira o cheiro de ambiente fechado.',
    image: '/images/filtro-cabine.jpg',
    alt: 'Filtro de cabine sendo retirado do porta-luvas',
    slug: 'filtro-de-cabine',
    quote: 'Olá! Quero um orçamento de troca do filtro de cabine.',
  },
  {
    title: 'Higienização',
    text: 'Limpeza do evaporador e dos dutos para eliminar fungos, bactérias e o cheiro de mofo ao ligar o ar.',
    image: '/images/manutencao-ac.jpg',
    alt: 'Técnico trabalhando sob o capô de um carro',
    slug: 'higienizacao',
    quote: 'Olá! Quero um orçamento de higienização do ar condicionado.',
  },
]

export default function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="servicos" className="bg-white py-20 md:py-28">
      <div className="container-x">
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <h2 className="h-section md:col-span-7">Serviços de ar condicionado automotivo</h2>
          <p className="text-navy/70 md:col-span-5">
            Para linha leve e pesada. Toque em um serviço para ver os detalhes e o guia correspondente.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <ul className="border-t-2 border-navy lg:col-span-7">
            {SERVICES.map((s, i) => {
              const open = i === active
              return (
                <li key={s.title} className="border-b border-navy/20">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span
                      className={`font-display text-[2.2rem] font-extrabold leading-none transition-colors duration-200 sm:text-5xl ${
                        open ? 'text-navy' : 'text-navy/40'
                      }`}
                    >
                      {s.title}
                    </span>
                    <Plus
                      size={26}
                      className={`shrink-0 text-azul transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-6">
                        {/* no celular a foto abre junto com o texto */}
                        <img
                          src={s.image}
                          alt={s.alt}
                          loading="lazy"
                          className="mb-5 aspect-[4/3] w-full rounded-md object-cover lg:hidden"
                        />
                        <p className="max-w-xl text-navy/80">{s.text}</p>
                        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                          <a href={wpp(s.quote)} target="_blank" rel="noreferrer" className="btn-wpp !py-2.5">
                            Pedir orçamento
                          </a>
                          <Link to={`/blog/${s.slug}`} className="link-u">
                            Ler o guia no blog
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          {/* foto grande e nítida ao lado da lista (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-frost">
                {SERVICES.map((s, i) => (
                  <img
                    key={s.image + s.title}
                    src={s.image}
                    alt={s.alt}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                      i === active ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden={i !== active}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
