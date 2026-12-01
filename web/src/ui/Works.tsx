import { useEffect, useRef, useState, type Ref } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useScroll, useTransform, useDragControls } from 'framer-motion'
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { WORKS, type WorkListItem, type WorkSection, type WorksLang } from '../data/works'
import { getWorkDoc, asset } from '../data/workDocs'

const EASE = [0.22, 1, 0.36, 1]

// Uma linha da lista: miniatura + nome + meta à direita; a linha inteira abre o detalhe
function WorkLine({ item, onOpen }: { item: WorkListItem; onOpen: (item: WorkListItem) => void }) {
  const [thumbError, setThumbError] = useState(false)
  const thumb = asset(getWorkDoc(item.slug)?.banner)
  const hasMeta = item.meta || (item.tags && item.tags.length)
  return (
    <li className="wk-line">
      <button className="wk-line-btn" onClick={() => onOpen(item)}>
        <span className="wk-line-thumb" aria-hidden="true">
          {thumb && !thumbError ? (
            <img src={thumb} alt="" loading="lazy" onError={() => setThumbError(true)} />
          ) : (
            <span className="wk-line-thumb-ph">{item.name.slice(0, 1)}</span>
          )}
        </span>
        <span className="wk-line-name">
          {item.name}
          {(item.link || item.repo) && (
            <span className="wk-line-flags">
              {item.link && <span title="Site">↗</span>}
              {item.repo && <span title="GitHub">{'</>'}</span>}
            </span>
          )}
        </span>
        {hasMeta && (
          <span className="wk-line-meta">
            {item.meta && <span className="wk-line-num">{item.meta}</span>}
            {item.tags &&
              item.tags.map((t, i) => (
                <span key={i} className="wk-line-tag">
                  {t}
                </span>
              ))}
          </span>
        )}
      </button>
    </li>
  )
}

// Bloco da seção de projetos: número + título + listagem (sem imagem de capa)
function SectionCard({
  section,
  data,
  onOpen,
}: {
  section: WorkSection
  data: WorksLang
  onOpen: (item: WorkListItem) => void
}) {
  return (
    <div className="wk-card">
      <div className="wk-card-head">
        <span className="wk-card-no">{section.no}</span>
        <h3 className="wk-card-title">{section.title}</h3>
        <span className="wk-card-tagline">{section.tagline}</span>
      </div>
      <SectionWorks section={section} data={data} onOpen={onOpen} />
    </div>
  )
}

// 板块内的作品清单（items 扁平 / groups 分组 / awards · footer 底部小字）
function SectionWorks({
  section,
  data,
  onOpen,
}: {
  section: WorkSection
  data: WorksLang
  onOpen: (item: WorkListItem) => void
}) {
  return (
    <div className="wk-card-body">
      {section.items && (
        <ul className="wk-list">
          {section.items.map((it, i) => (
            <WorkLine key={i} item={it} onOpen={onOpen} />
          ))}
        </ul>
      )}

      {section.groups &&
        section.groups.map((g, gi) => (
          <div key={gi} className="wk-sub">
            <div className="wk-sub-head">{g.heading}</div>
            <ul className="wk-list">
              {g.items.map((it, i) => (
                <WorkLine key={i} item={{ name: it }} onOpen={onOpen} />
              ))}
            </ul>
          </div>
        ))}

      {(section.awards || section.footer) && (
        <div className="wk-foot">
          {section.awards && (
            <p className="wk-foot-line">
              <span className="wk-foot-label">{data.awardsLabel}</span>
              <span className="wk-foot-val accent">{section.awards.join('  ·  ')}</span>
            </p>
          )}
          {section.footer && <p className="wk-foot-line">{section.footer}</p>}
        </div>
      )}
    </div>
  )
}

// 全屏沉浸详情：渲染该作品的 md（banner + 标题 + markdown 正文 + 外链）；
// 无 md 时回退到占位 banner + meta/标签简介
function WorkDetail({
  item,
  data,
  lang,
  onClose,
}: {
  item: WorkListItem
  data: WorksLang
  lang: 'en' | 'pt'
  onClose: () => void
}) {
  const [bannerError, setBannerError] = useState(false)
  const doc = getWorkDoc(item.slug, lang)
  const title = (doc && doc.title) || item.name
  const banner = asset(doc?.banner)
  // 有 md 详情时展示完整信息；无 md 时详情页只保留标题 + 统一占位文案
  const link = doc ? doc.link || item.link : null
  const repo = doc ? doc.repo || item.repo : null
  const tags = doc ? doc.tags || item.tags : null
  // 副标题不含年份；标签单独做 badge 展示
  const sub = doc ? [doc.role, doc.year].filter(Boolean).join('  ·  ') : ''

  // Celular: o detalhe vira uma folha presa à base e às laterais (bottom sheet), que sobe
  // de baixo e fecha ao ser arrastada para baixo pela alça do topo
  const [isSheet] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches
  )
  const dragControls = useDragControls()
  const motionProps = isSheet
    ? {
        initial: { y: '100%' },
        animate: { y: 0 },
        exit: { y: '100%' },
        transition: { duration: 0.4, ease: EASE },
        drag: 'y' as const,
        dragControls,
        dragListener: false,
        dragConstraints: { top: 0, bottom: 0 },
        dragElastic: { top: 0, bottom: 0.7 },
        onDragEnd: (_: unknown, info: { offset: { y: number }; velocity: { y: number } }) => {
          if (info.offset.y > 120 || info.velocity.y > 600) onClose()
        },
      }
    : {
        initial: { opacity: 0, scale: 0.985, y: 8 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.99, y: 6 },
        transition: { duration: 0.42, ease: EASE },
      }

  // Cabeçalho fixo: mostra o título compacto quando o título grande passa por baixo dele
  const BAR_H = 64
  const scrollRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const [pinned, setPinned] = useState(false)
  useEffect(() => {
    const sc = scrollRef.current
    if (!sc) return
    const onScroll = () => {
      const t = titleRef.current
      if (!t) return
      const bottom = t.getBoundingClientRect().bottom - sc.getBoundingClientRect().top
      setPinned(bottom < BAR_H)
    }
    onScroll()
    sc.addEventListener('scroll', onScroll, { passive: true })
    return () => sc.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.div
        className="wk-detail-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />
      <motion.div
        className={`wk-detail${isSheet ? ' is-sheet' : ''}`}
        {...motionProps}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {isSheet && (
          <div
            className="wk-detail-grab"
            onPointerDown={(e) => dragControls.start(e)}
            aria-hidden="true"
          >
            <span className="wk-detail-grab-pill" />
          </div>
        )}
        <div className={`wk-detail-bar${pinned ? ' is-pinned' : ''}`}>
          <span className="wk-detail-bar-title" aria-hidden="true">
            {title}
          </span>
          <button className="wk-detail-close" onClick={onClose} aria-label={data.closeLabel}>
            ✕
          </button>
        </div>

        <div className="wk-detail-scroll" ref={scrollRef}>

        {banner && !bannerError ? (
          <div
            className={`wk-detail-banner${doc?.bannerFit === 'contain' ? ' is-contain' : ''}`}
            style={doc?.bannerFit === 'contain' ? { ['--banner-bg' as string]: `url(${banner})` } : undefined}
          >
            <img src={banner} alt={title} onError={() => setBannerError(true)} />
          </div>
        ) : (
          <div className="wk-detail-banner is-ph" aria-hidden="true">
            <span className="wk-detail-ph-text">{title}</span>
          </div>
        )}

        <article className="wk-detail-article">
          <header className="wk-detail-head">
            <h3 className="wk-detail-title" ref={titleRef}>
              {title}
            </h3>
            {sub && <div className="wk-detail-sub">{sub}</div>}
            {tags && tags.length > 0 && (
              <div className="wk-detail-tags">
                {tags.map((t, i) => (
                  <span key={i} className="wk-badge">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </header>

          {doc && doc.body ? (
            <div className="wk-md">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
                urlTransform={(url) => defaultUrlTransform(asset(url) ?? url)}
              >
                {doc.body}
              </ReactMarkdown>
            </div>
          ) : (
            // 无 md：演示详情页支持的组件 —— 介绍文本 + 图片/视频占位 + 跳转按钮
            <>
              <p className="wk-detail-desc">{data.detailPlaceholder}</p>
              <div className="wk-detail-ph-img" aria-hidden="true">
                <span className="wk-detail-ph-img-label">{data.phImageLabel}</span>
              </div>
              <span className="wk-detail-link is-ph" role="button" aria-disabled="true">
                {data.phButtonLabel} <span aria-hidden="true">↗</span>
              </span>
            </>
          )}

          {(link || repo) && (
            <div className="wk-detail-links">
              {link && (
                <a className="wk-detail-link" href={link} target="_blank" rel="noopener noreferrer">
                  {doc?.linkLabel || data.visitLabel} <span aria-hidden="true">↗</span>
                </a>
              )}
              {repo && (
                <a className="wk-detail-link is-ghost" href={repo} target="_blank" rel="noopener noreferrer">
                  {data.repoLabel} <span aria-hidden="true">{'</>'}</span>
                </a>
              )}
            </div>
          )}
        </article>
        </div>
      </motion.div>
    </>
  )
}

export default function Works({ lang, innerRef }: { lang: 'en' | 'pt'; innerRef: Ref<HTMLElement> }) {
  const data = WORKS[lang]
  const sections = data.sections
  const count = sections.length

  const [active, setActive] = useState<WorkListItem | null>(null) // 当前打开详情的作品 item

  // 竖滚 pin 转横移：测量整排卡片的实际可横移距离（px），竖滚进度 → 横移
  const galleryRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ['start start', 'end end'],
  })

  // track 实际宽度 - 视口宽 = 需要横移的距离；随尺寸/语言变化重测
  const [scrollRange, setScrollRange] = useState(0)
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const measure = () => setScrollRange(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [count, lang])

  // px 数值插值（比 vw 字符串更顺）；竖滚行程与横移 1:1
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange])
  // 横移到底时「继续下滑」提示渐隐
  const hintOpacity = useTransform(scrollYProgress, [0.85, 1], [1, 0])

  // 详情打开时锁滚动 + ESC 关闭
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [active])

  return (
    <section className="works" lang={lang} ref={innerRef} aria-label={data.title}>
      <div
        className="wk-gallery"
        ref={galleryRef}
        style={{ height: `calc(100vh + ${scrollRange}px)` }}
      >
        <div className="wk-gallery-sticky">

          <motion.div className="wk-track" ref={trackRef} style={{ x }}>
            {sections.map((s) => (
              <SectionCard key={s.id} section={s} data={data} onOpen={setActive} />
            ))}
          </motion.div>

          <div className="wk-progress" aria-hidden="true">
            <motion.div className="wk-progress-fill" style={{ scaleX: scrollYProgress }} />
          </div>
          <motion.span className="wk-hint" style={{ opacity: hintOpacity }} aria-hidden="true">
            {data.hint}
          </motion.span>
        </div>
      </div>

      {/* Portal no <body>: o .content forma uma camada própria (z-index 10); dentro dela o modal
          ficaria abaixo dos botões fixos de tema/idioma. No body, o z-index do modal vale para a página toda. */}
      {createPortal(
        <AnimatePresence>
          {active && (
            <WorkDetail
              key={active.slug || active.name}
              item={active}
              data={data}
              lang={lang}
              onClose={() => setActive(null)}
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  )
}
