import { MessageCircle, Phone } from 'lucide-react'
import { COMPANY, tel, wpp } from '../config'

/** Barra fixa no celular: dois toques para ligar ou chamar no WhatsApp. */
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-white/15 bg-navy md:hidden">
      <a
        href={tel(COMPANY.phones[0])}
        className="flex items-center justify-center gap-2 py-4 text-[15px] font-semibold text-white"
      >
        <Phone size={18} /> Ligar
      </a>
      <a
        href={wpp('Olá! Vim pelo site e gostaria de um orçamento.')}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 bg-wpp py-4 text-[15px] font-semibold text-navy"
      >
        <MessageCircle size={18} /> WhatsApp
      </a>
    </div>
  )
}
