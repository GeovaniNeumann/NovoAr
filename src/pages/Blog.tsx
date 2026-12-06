import { useState } from 'react'
import { POSTS, type Post } from '../data/posts'
import PostCard from '../components/PostCard'
import { usePageTitle } from '../usePageTitle'

const CATEGORIES: Array<'Todos' | Post['category']> = ['Todos', 'Manutenção', 'Higiene do ar', 'Meio ambiente']

export default function Blog() {
  usePageTitle('Blog: guias de ar condicionado automotivo')
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('Todos')

  const list = cat === 'Todos' ? POSTS : POSTS.filter((p) => p.category === cat)
  const [first, ...rest] = list

  return (
    <>
      <section className="bg-frost pb-10 pt-14 md:pt-20">
        <div className="container-x">
          <h1 className="text-[clamp(3.4rem,11vw,8.5rem)]">Blog</h1>
          <p className="mt-4 max-w-xl text-lg text-navy/75">
            Guias práticos para entender, cuidar e resolver o ar condicionado do seu veículo.
          </p>

          <div role="tablist" aria-label="Filtrar por categoria" className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`border-b-[3px] pb-1.5 text-[15px] font-semibold transition-colors ${
                  cat === c ? 'border-azul text-navy' : 'border-transparent text-navy/55 hover:text-navy'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container-x">
          {first && (
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <PostCard post={first} size="lg" />
              </div>
            </div>
          )}

          {rest.length > 0 && (
            <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
