import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { COMPANY, NAV, tel } from '../config'
import { POSTS } from '../data/posts'

// títulos curtos para o rodapé (os títulos completos ficam no blog)
const SHORT: Record<string, string> = {
  'troca-de-gas': 'Recarga de gás',
  higienizacao: 'Higienização preventiva',
  'filtro-de-cabine': 'Filtro de cabine',
  manutencao: 'Manutenção e revisão',
  'meio-ambiente': 'Meio ambiente',
}

const heading = 'font-sans text-base font-bold leading-normal tracking-normal text-white'

export default function Footer() {
  return (
    <footer className="bg-navy pb-24 pt-16 text-white/80 md:pb-12">
      <div className="container-x">
        <div className="flex flex-col gap-8 border-b border-white/15 pb-12 md:flex-row md:items-end md:justify-between">
          <img src="/images/logo.webp" alt="NovoAr Ar Condicionado" className="h-14 w-auto self-start" />
          <div>
            <p className="text-sm text-white/60">Ligue para a oficina</p>
            <a
              href={tel(COMPANY.phones[0])}
              className="font-display text-5xl font-extrabold leading-none text-white sm:text-6xl"
            >
              {COMPANY.phones[0]}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-3">
            <h3 className={heading}>Navegação</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="transition-colors hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className={heading}>
              <Link to="/blog" className="transition-colors hover:text-azul-300">
                Blog
              </Link>
            </h3>
            <ul className="mt-4 space-y-2.5">
              {POSTS.map((p) => (
                <li key={p.slug}>
                  <Link to={`/blog/${p.slug}`} className="transition-colors hover:text-white">
                    {SHORT[p.slug] ?? p.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/blog"
                  className="font-semibold text-white underline decoration-azul-400 decoration-2 underline-offset-4"
                >
                  Ver todos os artigos
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-6">
            <h3 className={heading}>Contato</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={tel(COMPANY.phones[1])} className="transition-colors hover:text-white">
                  {COMPANY.phones[1]}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="break-all transition-colors hover:text-white">
                  {COMPANY.email}
                </a>
              </li>
              <li>
                {COMPANY.address}
                <br />
                {COMPANY.city}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <p className="text-sm text-white/50">NovoAr Ar Condicionado. Todos os direitos reservados.</p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white"
          >
            <ArrowUp size={17} /> Voltar ao topo
          </button>
        </div>
      </div>
    </footer>
  )
}