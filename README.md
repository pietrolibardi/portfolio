# Pietro Zanetti · Portfólio

Portfólio pessoal com uma cena 3D de adesivos holográficos que reage à rolagem: cada etapa da
trajetória leva a câmera até os adesivos que a representam.

**Site:** https://pietrolibardi.github.io/portfolio/

## Stack

React 18 · TypeScript · Vite · three.js · React Three Fiber · drei · postprocessing · framer-motion · zustand

## Rodando localmente

Precisa de Node.js 20+.

```bash
cd web
npm install
npm run dev      # http://localhost:5173
npm run build    # gera web/dist
```

## Onde fica cada coisa

| O quê | Onde |
| --- | --- |
| Apresentação (nome e bio) | `web/src/App.tsx` (`COPY`) |
| Trajetória | `web/src/ui/Resume.tsx` |
| Lista de projetos | `web/src/data/works.ts` |
| Página de cada projeto (PT / EN) | `web/src/content/works/<slug>.md` e `<slug>.en.md` |
| Imagens dos projetos | `web/public/works/<slug>/` |
| Cena 3D, posições dos adesivos e câmera | `web/src/scene/StickerScene.tsx` |
| Cores dos temas claro e escuro | `web/src/styles.css` (`:root`) e `web/src/theme.ts` |
| Adesivos (prompt, folha e script de corte) | `stickers/` |

## Publicação

Cada push na branch `main` gera o build e publica no GitHub Pages
(`.github/workflows/deploy.yml`).

## Créditos e licença

Baseado no projeto open source [sen-3d-resume](https://github.com/dayinji/sen-3d-resume), de Sen Zheng.
Código sob licença MIT (`LICENSE`); o conteúdo pessoal não está coberto por ela (veja `NOTICE`).
