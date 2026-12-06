import { Link } from 'react-router-dom'
import { POSTS } from '../data/posts'
import PostCard from '../components/PostCard'

export default function BlogPreview() {
  const [featured, ...rest] = POSTS
  const side = rest.slice(0, 3)

  return (
    <section id="blog" className="bg-white py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="h-section">Blog da NovoAr</h2>
          <Link to="/blog" className="link-u">
            Ver todos os artigos
          </Link>
        </div>
        <p className="mt-3 max-w-xl text-navy/70">
          Guias curtos para entender e cuidar do ar condicionado do seu veículo.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <PostCard post={featured} size="lg" />
          </div>

          <ul className="divide-y divide-navy/15 border-y border-navy/15 lg:col-span-5 lg:self-start">
            {side.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="group flex gap-4 py-5">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    loading="lazy"
                    className="aspect-square w-28 shrink-0 rounded-md object-cover sm:w-32"
                  />
                  <div>
                    <p className="text-sm font-semibold text-azul">{p.category}</p>
                    <h3 className="mt-1 font-display text-[1.45rem] font-bold leading-[1.05] group-hover:underline group-hover:decoration-azul group-hover:decoration-2 group-hover:underline-offset-4">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-navy/60">{p.readMin} min de leitura</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
