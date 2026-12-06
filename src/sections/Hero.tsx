import { ClipboardCheck, MapPin, MessageCircle, Phone, Truck } from 'lucide-react'
import { COMPANY, tel, wpp } from '../config'

const INFO = [
  {
    icon: MapPin,
    title: 'Oficina em São José dos Pinhais',
    text: 'Rua Harry Feeken, 581, Boneca do Iguaçu',
  },
  {
    icon: Truck,
    title: 'Oficina móvel',
    text: 'Atende a Grande Curitiba e o litoral do Paraná',
  },
  {
    icon: ClipboardCheck,
    title: 'Orçamento sem compromisso',
    text: 'Pelo WhatsApp, por telefone ou na oficina',
  },
]

export default function Hero() {
  return (
    <section id="inicio" className="bg-frost">
      <div className="container-x pb-10 pt-12 md:pb-12 md:pt-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 className="text-[clamp(3.1rem,9.4vw,7.6rem)] lg:col-span-8">
            O ar condicionado do seu veículo não está gelando?
          </h1>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-lg text-navy/80">
              A NovoAr faz manutenção, recarga de gás e higienização de ar condicionado automotivo para
              carros, vans, caminhões e ônibus. Você leva o veículo até a oficina ou nós vamos até você.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={wpp('Olá! Vim pelo site e quero um orçamento sem compromisso para o ar condicionado do meu veículo.')}
                target="_blank"
                rel="noreferrer"
                className="btn-wpp"
              >
                <MessageCircle size={19} /> Pedir orçamento
              </a>
              <a href={tel(COMPANY.phones[0])} className="btn-line">
                <Phone size={18} /> Ligar para a oficina
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* foto inteira, sem filtro e sem texto por cima */}
      <div className="container-x">
        <picture>
          {/* a partir de 640px (tablet e desktop): foto horizontal */}
          <source media="(min-width: 640px)" srcSet="/images/recicladora.webp" type="image/webp" />
          {/* abaixo de 640px (celular): foto vertical */}
          <img
            src="/images/hero-mobile.webp"
            alt="Técnico da NovoAr trabalhando sob o capô de um carro na oficina"
            fetchPriority="high"
            className="aspect-[1080/1740] w-full rounded-t-md object-cover object-top sm:aspect-[2.4/1] sm:object-[64%_center]"
          />
        </picture>

        <dl className="grid gap-px bg-navy/10 md:grid-cols-3">
          {INFO.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4 bg-white p-5 sm:p-6">
              <Icon size={24} className="mt-0.5 shrink-0 text-azul" />
              <div>
                <dt className="font-bold">{title}</dt>
                <dd className="text-[15px] text-navy/70">{text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
      <div className="h-12 md:h-16" />
    </section>
  )
}