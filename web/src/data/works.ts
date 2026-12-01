// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  repo?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  repoLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const GH = 'https://github.com/pietrolibardi/'

export const WORKS: Record<'pt' | 'en', WorksLang> = {
  pt: {
    title: 'Projetos',
    closeLabel: 'Voltar',
    openLabel: 'Ver projetos',
    hint: 'Continue rolando',
    awardsLabel: 'Destaques',
    visitLabel: 'Visitar site',
    repoLabel: 'Ver código',
    detailPlaceholder: 'Descrição do projeto em breve.',
    phImageLabel: 'Imagem / vídeo',
    phButtonLabel: 'Link',
    countLabel: (n) => `${n} ${n === 1 ? 'projeto' : 'projetos'}`,
    sections: [
      {
        id: 'production',
        no: '01',
        title: 'Produtos em produção',
        tagline: 'Indústria · Pagamentos · SaaS · Imobiliário',
        items: [
          { name: 'Safety Tower', meta: 'ArcelorMittal · Vixteam', slug: 'safety-tower' },
          { name: 'InstaPay', meta: 'FedNow · JJ4tech', link: 'https://jj4tech.com/', slug: 'instapay' },
          { name: 'MeloQA', meta: 'SaaS de QA · Base2', link: 'https://meloqa.com/', slug: 'meloqa' },
          { name: 'Pode Morar', meta: 'Direcional Engenharia', link: 'https://www.podemorar.com.br/', slug: 'pode-morar' },
        ],
        footer: 'C# · .NET · Node.js · Angular · AWS · Azure · Kubernetes',
      },
      {
        id: 'own',
        no: '02',
        title: 'Projetos independentes',
        tagline: 'Da ideia à produção',
        items: [
          { name: 'TopicRate', meta: 'Produto próprio', link: 'https://topicrate.com/', slug: 'topicrate' },
          { name: 'Portal do Cliente OZA', meta: 'OZA Rochas do Brasil', link: 'https://portalclientes.ozarochas.com.br/', slug: 'oza-portal' },
        ],
        footer: 'Next.js · React Native · TypeScript · Supabase · Vercel',
      },
      {
        id: 'energy',
        no: '03',
        title: 'Energia, hardware e pesquisa',
        tagline: 'CONCERT · UFMG',
        items: [
          { name: 'Parafuso Inteligente', meta: 'IoT antifraude', link: 'https://www.concert.com.br/lab/inovacao/o-parafuso-inteligente', slug: 'parafuso-inteligente' },
          { name: 'Sintropie', meta: 'Regulação do setor elétrico', link: 'https://www.concert.com.br/lab/produtos', slug: 'sintropie' },
          { name: 'Driver APDS-9930 para STM32', meta: 'Sistemas embarcados', repo: `${GH}APDS9930-API`, slug: 'apds9930' },
          { name: 'Controle de Wi-Fi com aprendizado por reforço', meta: 'Pesquisa · WiNet', link: 'https://doi.org/10.1016/j.comcom.2020.02.032', slug: 'qoe-cloud' },
        ],
        footer: 'C# · Angular · Flutter · Firebase · C · STM32 · Python',
      },
    ],
  },
  en: {
    title: 'Projects',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Highlights',
    visitLabel: 'Visit site',
    repoLabel: 'View code',
    detailPlaceholder: 'Project description coming soon.',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Link',
    countLabel: (n) => `${n} ${n === 1 ? 'project' : 'projects'}`,
    sections: [
      {
        id: 'production',
        no: '01',
        title: 'Products in production',
        tagline: 'Industry · Payments · SaaS · Real estate',
        items: [
          { name: 'Safety Tower', meta: 'ArcelorMittal · Vixteam', slug: 'safety-tower' },
          { name: 'InstaPay', meta: 'FedNow · JJ4tech', link: 'https://jj4tech.com/', slug: 'instapay' },
          { name: 'MeloQA', meta: 'QA SaaS · Base2', link: 'https://meloqa.com/', slug: 'meloqa' },
          { name: 'Pode Morar', meta: 'Direcional Engenharia', link: 'https://www.podemorar.com.br/', slug: 'pode-morar' },
        ],
        footer: 'C# · .NET · Node.js · Angular · AWS · Azure · Kubernetes',
      },
      {
        id: 'own',
        no: '02',
        title: 'Independent projects',
        tagline: 'From idea to production',
        items: [
          { name: 'TopicRate', meta: 'My own product', link: 'https://topicrate.com/', slug: 'topicrate' },
          { name: 'OZA Customer Portal', meta: 'OZA Rochas do Brasil', link: 'https://portalclientes.ozarochas.com.br/', slug: 'oza-portal' },
        ],
        footer: 'Next.js · React Native · TypeScript · Supabase · Vercel',
      },
      {
        id: 'energy',
        no: '03',
        title: 'Energy, hardware & research',
        tagline: 'CONCERT · UFMG',
        items: [
          { name: 'Parafuso Inteligente', meta: 'Anti-fraud IoT', link: 'https://www.concert.com.br/lab/inovacao/o-parafuso-inteligente', slug: 'parafuso-inteligente' },
          { name: 'Sintropie', meta: 'Power-sector regulation', link: 'https://www.concert.com.br/lab/produtos', slug: 'sintropie' },
          { name: 'APDS-9930 driver for STM32', meta: 'Embedded systems', repo: `${GH}APDS9930-API`, slug: 'apds9930' },
          { name: 'Wi-Fi control with reinforcement learning', meta: 'Research · WiNet', link: 'https://doi.org/10.1016/j.comcom.2020.02.032', slug: 'qoe-cloud' },
        ],
        footer: 'C# · Angular · Flutter · Firebase · C · STM32 · Python',
      },
    ],
  },
}

// Capa de cada bloco (miniatura do card). Sem imagem, o card usa o número com gradiente.
const W = `${import.meta.env.BASE_URL}works/`
export const SECTION_COVERS: Record<string, string> = {
  production: `${W}safety-tower/banner.jpg`,
  own: `${W}topicrate/banner.jpg`,
  energy: `${W}parafuso-inteligente/banner.jpg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
