import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { getPost, POSTS, type Block } from '../data/posts'
import PostCard from '../components/PostCard'
import { COMPANY, tel, wpp } from '../config'
import { usePageTitle } from '../usePageTitle'

function renderBlock(b: Block, i: number) {
  switch (b.t) {
    case 'h2':
      return (
        <h2 key={i} className="mb-3 mt-12 text-[2.1rem] sm:text-4xl">
          {b.text}
        </h2>
      )
    case 'p':
      return (
        <p key={i} className="mt-5 text-[1.075rem] leading-[1.8] text-navy/90">
          {b.text}
        </p>
      )
    case 'ul':
      return (
        <ul key={i} className="mt-5 space-y-2.5 text-[1.075rem] leading-[1.7] text-navy/90">
          {b.items.map((it) => (
            <li key={it} className="relative pl-6 before:absolute before:left-0 before:top-[.7em] before:h-2 before:w-2 before:rounded-full before:bg-azul">
              {it}
            </li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol key={i} className="mt-5 space-y-3 text-[1.075rem] leading-[1.7] text-navy/90">
          {b.items.map((it, n) => (
            <li key={it} className="flex gap-4">
              <span className="w-6 shrink-0 font-display text-3xl font-extrabold leading-[1.1] text-azul">{n + 1}</span>
              <span>{it}</span>
            </li>
          ))}
        </ol>
      )
  }
}

export default function Post() {
  const { slug } = useParams()
  const post = getPost(slug)
  usePageTitle(post?.title)

  if (!post) {
    return (
      <section className="bg-frost py-24">
        <div className="container-x">
          <h1 className="text-5xl">Artigo não encontrado</h1>
          <p className="mt-4">O endereço pode ter mudado. Veja todos os artigos do blog.</p>
          <Link to="/blog" className="btn-navy mt-6">
            Ir para o blog
          </Link>
        </div>
      </section>
    )
  }

  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <section className="bg-frost pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="container-x">
          <Link to="/blog" className="inline-flex items-center gap-2 text-[15px] font-semibold text-azul">
            <ArrowLeft size={17} /> Todos os artigos
          </Link>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-azul">
                {post.category} <span className="font-normal text-navy/55">- {post.readMin} min de leitura</span>
              </p>
              <h1 className="mt-3 text-[clamp(2.4rem,5.4vw,4.4rem)]">{post.title}</h1>
              <p className="mt-5 text-lg text-navy/75">{post.excerpt}</p>
            </div>
            <div className="lg:col-span-6">
              <img
                src={post.image}
                alt={post.imageAlt}
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded-md object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <article className="bg-white py-12 md:py-16">
        <div className="container-x">
          <div className="mx-auto max-w-[40rem]">
            {post.content.map(renderBlock)}

            <aside className="mt-14 rounded-md bg-navy p-7 text-white sm:p-9">
              <h2 className="text-[2.2rem] text-white">O ar do seu veículo precisa de atenção?</h2>
              <p className="mt-3 text-white/75">
                Conte o que está acontecendo. Avaliamos e passamos o orçamento sem compromisso, na oficina ou
                com a oficina móvel.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={wpp(post.quote)} target="_blank" rel="noreferrer" className="btn-wpp">
                  <MessageCircle size={19} /> Pedir orçamento no WhatsApp
                </a>
                <a href={tel(COMPANY.phones[0])} className="btn-line-light">
                  Ligar {COMPANY.phones[0]}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="bg-frost py-16 md:py-20">
        <div className="container-x">
          <h2 className="h-section">Continue lendo</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
