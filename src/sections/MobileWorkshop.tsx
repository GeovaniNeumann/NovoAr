import { MessageCircle } from 'lucide-react'
import { wpp } from '../config'

export default function MobileWorkshop() {
  return (
    <section id="oficina-movel" className="bg-white py-20 md:py-28">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        
        {/* Container da Imagem */}
        <div className="flex justify-center lg:order-2 lg:col-span-7">
          <picture className="w-full">
            {/* Imagem para Desktop (telas maiores que 1024px) */}
            <source 
              media="(min-width: 1024px)" 
              srcSet="/images/van.webp" 
            />
            
            {/* Imagem para Mobile (padrão) */}
            <img
              src="/images/van-mobile.webp"
              alt="Van da oficina móvel estacionada em área aberta"
              loading="lazy"
              className="mx-auto aspect-[9/16] w-full max-w-sm rounded-md object-cover lg:aspect-[16/9] lg:max-w-full lg:h-auto"
            />
          </picture>
        </div>

        {/* Textos */}
        <div className="lg:order-1 lg:col-span-5">
          <h2 className="h-section">Não consegue levar o veículo até a oficina? Nós vamos até você.</h2>
          <p className="mt-6 text-navy/80">
            Temos uma oficina móvel preparada para resolver o problema do ar condicionado no seu endereço.
            É a opção para quem não pode ficar sem o veículo, para frotas e para veículos que não saem do
            lugar.
          </p>
          <p className="mt-4 font-semibold">Atendemos a Grande Curitiba e o litoral do Paraná.</p>
          <a
            href={wpp('Olá! Quero solicitar uma visita da oficina móvel.')}
            target="_blank"
            rel="noreferrer"
            className="btn-wpp mt-8"
          >
            <MessageCircle size={19} /> Solicitar visita da oficina móvel
          </a>
        </div>
        
      </div>
    </section>
  )
}