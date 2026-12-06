# NovoAr (React + Vite + TypeScript + Tailwind)

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # produção (pasta dist/)
```

- `src/config.ts`: troque `WHATSAPP_NUMBER` pelo número real (ex.: `5541999999999`) e ajuste telefones, e-mail e endereço.
- `src/data/posts.ts`: artigos do blog (adicione um item para criar uma nova página).
- Hospedagem: o blog usa rotas (`/blog/...`). `public/_redirects` (Netlify) e `vercel.json` já cobrem o fallback.
- Fotos da Audi, da van e do ônibus parecem de banco de imagens: confirme a licença ou troque em `public/images/`.
