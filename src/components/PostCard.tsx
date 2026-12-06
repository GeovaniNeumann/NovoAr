import { Link } from 'react-router-dom'
import type { Post } from '../data/posts'

type Props = { post: Post; size?: 'md' | 'lg' }

/** Card aberto: foto inteira e visível acima, texto abaixo, nada sobreposto. */
export default function PostCard({ post, size = 'md' }: Props) {
  return (
    <article className="group">
      <Link to={`/blog/${post.slug}`} className="block">
        <div className="overflow-hidden rounded-md bg-frost">
          <img
            src={post.image}
            alt={post.imageAlt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <p className="mt-4 text-sm font-semibold text-azul">
          {post.category} <span className="font-normal text-navy/55">- {post.readMin} min de leitura</span>
        </p>
        <h3
          className={`mt-1.5 font-display font-bold leading-[1.02] ${
            size === 'lg' ? 'text-[2.2rem] sm:text-5xl' : 'text-[1.7rem]'
          }`}
        >
          {post.title}
        </h3>
        <p className="mt-3 text-navy/75">{post.excerpt}</p>
      </Link>
    </article>
  )
}
