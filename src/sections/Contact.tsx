import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { COMPANY, tel, wpp } from '../config'

const STEPS = [
  'Você chama no WhatsApp ou liga e conta o que está acontecendo com o ar condicionado.',
  'Avaliamos o veículo e passamos o orçamento, sem compromisso.',
  'Você aprova e fazemos o serviço na oficina ou com a oficina móvel.',
]

export default function Contact() {
  return (
    <section id="contato" className="bg-frost py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h2 className="h-section">Fale com a NovoAr</h2>

          <ol className="mt-8 space-y-5">
            {STEPS.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="pt-0.5 text-navy/85">{s}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 space-y-2">
            {COMPANY.phones.map((p) => (
              <a key={p} href={tel(p)} className="block font-display text-4xl font-extrabold leading-none sm:text-5xl">
                {p}
              </a>
            ))}
          </div>

          <ul className="mt-6 space-y-3 text-navy/85">
            <li className="flex gap-3">
              <Mail size={20} className="mt-0.5 shrink-0 text-azul" />
              <a href={`mailto:${COMPANY.email}`} className="link-u break-all">
                {COMPANY.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-azul" />
              <span>
                {COMPANY.address}
                <br />
                {COMPANY.city}
              </span>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={wpp('Olá! Vim pelo site e gostaria de um orçamento.')}
              target="_blank"
              rel="noreferrer"
              className="btn-wpp"
            >
              <MessageCircle size={19} /> Chamar no WhatsApp
            </a>
            <a href={COMPANY.mapsUrl} target="_blank" rel="noreferrer" className="btn-line">
              <MapPin size={18} /> Abrir no mapa
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <iframe
            title="Localização da NovoAr no mapa"
            src={COMPANY.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full rounded-md border-0 bg-white lg:h-full lg:min-h-[28rem]"
          />
        </div>
      </div>
    </section>
  )
}
