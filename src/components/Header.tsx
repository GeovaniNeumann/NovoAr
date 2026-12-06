import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { COMPANY, NAV, tel, wpp } from '../config'

const QUOTE = 'Olá! Gostaria de um orçamento para o ar condicionado do meu veículo.'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // fecha o menu ao navegar
  useEffect(() => setOpen(false), [pathname])

  // trava o scroll do fundo e fecha com ESC enquanto o menu lateral está aberto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className="sticky top-0 z-40 bg-navy">
        <div className="container-x flex h-[68px] items-center justify-between gap-6">
          <Link to="/" aria-label="NovoAr, página inicial" className="shrink-0">
            <img src="/images/logo.webp" alt="NovoAr Ar Condicionado" width={270} height={83} className="h-10 w-auto" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
            {NAV.filter((n) => n.label !== 'Início').map((item) => {
              const current = item.to === '/blog' && pathname.startsWith('/blog')
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={current ? 'page' : undefined}
                  className={`text-[15px] font-medium transition-colors hover:text-white ${
                    current ? 'text-white underline decoration-azul-400 decoration-2 underline-offset-[10px]' : 'text-white/75'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a href={tel(COMPANY.phones[0])} className="flex items-center gap-2 text-[15px] font-semibold text-white">
              <Phone size={16} className="text-azul-300" /> {COMPANY.phones[0]}
            </a>
            <a href={wpp(QUOTE)} target="_blank" rel="noreferrer" className="btn-wpp !px-5 !py-2.5">
              <MessageCircle size={17} /> Orçamento
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={open}
            aria-controls="menu-lateral"
            className="grid h-11 w-11 place-items-center rounded-lg border-2 border-white/25 text-white lg:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Menu mobile lateral */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-navy-900/75 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        />

        <aside
          id="menu-lateral"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-hidden bg-navy shadow-2xl transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* logo como fundo do menu */}
          <img
            src="/images/logo.webp"
            alt=""
            aria-hidden
            className="pointer-events-none absolute bottom-24 left-1/2 w-[135%] max-w-none -translate-x-1/2 opacity-[.13]"
          />
          <img
            src="/images/logo.webp"
            alt=""
            aria-hidden
            className="pointer-events-none absolute -right-1/3 top-28 w-[120%] max-w-none rotate-90 opacity-[.06]"
          />

          <div className="relative flex h-[68px] shrink-0 items-center justify-between px-6">
            <img src="/images/logo.webp" alt="NovoAr" className="h-9 w-auto" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="grid h-11 w-11 place-items-center rounded-lg border-2 border-white/25 text-white"
            >
              <X size={22} />
            </button>
          </div>

          <nav className="relative flex-1 overflow-y-auto px-6 pt-4" aria-label="Menu mobile">
            <ul>
              {NAV.map((item) => (
                <li key={item.to} className="border-b border-white/15">
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-display text-[2rem] font-bold leading-none text-white transition-colors hover:text-azul-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative space-y-3 px-6 pb-8 pt-4">
            <a href={wpp(QUOTE)} target="_blank" rel="noreferrer" className="btn-wpp w-full">
              <MessageCircle size={18} /> Pedir orçamento
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a href={tel(COMPANY.phones[0])} className="btn-line-light !px-3">
                <Phone size={17} /> Ligar
              </a>
              <a href={COMPANY.mapsUrl} target="_blank" rel="noreferrer" className="btn-line-light !px-3">
                <MapPin size={17} /> Mapa
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}