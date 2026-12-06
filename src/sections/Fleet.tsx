import { MessageCircle } from 'lucide-react'
import { wpp } from '../config'

export default function Fleet() {
  return (
    <section className="bg-frost">
      {/* imagem de ponta a ponta, sem texto sobreposto */}
      <img
        src="/images/onibus.jpg"
        alt="Ônibus rodoviário de dois andares em estrada"
        loading="lazy"
        className="h-[52vw] max-h-[560px] min-h-[240px] w-full object-cover object-[35%_center]"
      />
      <div className="container-x grid gap-6 py-14 md:grid-cols-12 md:items-center md:py-16">
        <h2 className="h-section md:col-span-6">Ônibus, caminhões e frotas sem veículo parado</h2>
        <div className="md:col-span-6">
          <p className="text-navy/80">
            Atendemos linha leve e pesada. Para empresas, montamos uma proposta de manutenção preventiva do
            ar condicionado da frota, com atendimento na sua garagem se for preciso.
          </p>
          <a
            href={wpp('Olá! Tenho uma frota/empresa e gostaria de uma proposta para o ar condicionado dos veículos.')}
            target="_blank"
            rel="noreferrer"
            className="btn-navy mt-6"
          >
            <MessageCircle size={18} /> Pedir proposta para frota
          </a>
        </div>
      </div>
    </section>
  )
}
