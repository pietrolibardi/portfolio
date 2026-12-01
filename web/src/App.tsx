import { Suspense, lazy, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
// Cena 3D de adesivos holográficos (carregada sob demanda)
const Scene = lazy(() => import('./scene/StickerScene'))
import Resume from './ui/Resume'
import Works from './ui/Works'
import LoadingScreen from './ui/LoadingScreen'
import { useStore } from './store'
import { useTheme, SCENE_COLORS } from './theme'

function Backdrop() {
  // 点击空白处收起详情
  const setActive = useStore((s) => s.setActive)
  return (
    <mesh position={[0, 0, -40]} onClick={() => setActive(null)}>
      <planeGeometry args={[600, 300]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

type Lang = 'en' | 'pt'

const COPY = {
  en: {
    title: 'About Pietro',
    paragraphs: [
      "I'm Pietro, a senior full-stack developer from Vitória, Brazil, trained as an electrical engineer at UFMG. Over the past few years I've built products that run in production at scale: instant payments connecting U.S. banks to the Federal Reserve's FedNow, an AI-powered test management SaaS, the customer portal of Brazil's largest homebuilder and, today, a computer-vision safety platform for ArcelorMittal.",
      'I work end to end, from C#/.NET, Node.js and microservices on the backend to Angular, React and React Native on the front end, on AWS and Azure. I like owning a problem from idea to production, which is why I also build my own products, like TopicRate.',
    ],
  },
  pt: {
    title: 'Sobre o Pietro',
    paragraphs: [
      'Sou o Pietro, desenvolvedor full-stack sênior de Vitória, formado em Engenharia Elétrica pela UFMG. Nos últimos anos construí produtos que rodam em produção e em escala: pagamentos instantâneos que conectam bancos americanos ao FedNow, do Federal Reserve, um SaaS de gestão de testes com IA, o portal de clientes da maior construtora do Brasil e, hoje, uma plataforma de segurança industrial com visão computacional para a ArcelorMittal.',
      'Trabalho de ponta a ponta, de C#/.NET, Node.js e microsserviços no backend a Angular, React e React Native no front-end, em AWS e Azure. Gosto de assumir um problema da ideia até a produção, e por isso também crio meus próprios produtos, como o TopicRate.',
    ],
  },
}

function Hero({ lang, cueOpacity }: { lang: Lang; cueOpacity: MotionValue<number> }) {
  const { title, paragraphs } = COPY[lang]
  const aboutRef = useRef(null)
  // Progresso pela distância rolada (0 no topo → 1 após ~70% da altura da tela).
  // Independe da altura do texto: no topo da página o nome e a bio estão sempre nítidos.
  const { scrollY } = useScroll()
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const scrollYProgress = useTransform(scrollY, [0, vh * 0.7], [0, 1])
  // 透明度在 about 顶部升到约 30vh 时归 0：起点 60%→进度 p 时顶部在 0.6×(1−p)，
  // 令 =0.3 解得 p=0.5，故 opacity 区间 [0, 0.5]
  const blur = useTransform(scrollYProgress, [0, 0.5], ['blur(0px)', 'blur(16px)'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  // 视差：标题上升更快、字距随滚动拉开；正文上升慢一点
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -96])
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, -52])
  const titleSpacing = useTransform(scrollYProgress, [0, 1], ['0.01em', '0.42em'])
  return (
    <section className="hero">
      <motion.div
        className="about"
        lang={lang}
        ref={aboutRef}
        style={{ filter: blur, opacity }}
      >
        {/* 入场动画放内层，避免其 fill 锁住 opacity 覆盖外层滚动 opacity */}
        <div className="about-intro">
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing: titleSpacing }}>
            {title}
          </motion.h1>
          {paragraphs.map((p, i) => (
            <motion.p key={i} className="about-body" style={{ y: bodyY }}>
              {p}
            </motion.p>
          ))}
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">{lang === 'en' ? 'SCROLL' : 'ROLE'}</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

function LangToggle({ lang, onToggle }: { lang: Lang; onToggle: () => void }) {
  return (
    <button className="lang-toggle" onClick={onToggle} aria-label="Mudar idioma / Switch language">
      {lang === 'en' ? 'PT' : 'EN'}
    </button>
  )
}

function ThemeToggle({ lang }: { lang: Lang }) {
  const { theme, toggle } = useTheme()
  const label =
    theme === 'dark'
      ? lang === 'en' ? 'Switch to light mode' : 'Mudar para o modo claro'
      : lang === 'en' ? 'Switch to dark mode' : 'Mudar para o modo escuro'
  return (
    <button className="lang-toggle theme-toggle" onClick={toggle} aria-label={label} title={label}>
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" />
        </svg>
      )}
    </button>
  )
}

export default function App() {
  const theme = useTheme((s) => s.theme)
  const [lang, setLang] = useState<Lang>('pt')
  const { scrollY } = useScroll()
  // 作品区蒙层：以作品区顶部从视口底进入到视口中部的进度，驱动 3D 渐暗 + 模糊
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({
    target: worksRef,
    offset: ['start end', 'start center'],
  })
  // Véu da seção de projetos: cor vem do tema (CSS), a rolagem só controla a opacidade
  const fogOpacity = useTransform(worksProgress, [0, 1], [0, 0.41])
  const fogBlur = useTransform(worksProgress, [0, 1], ['blur(0px)', 'blur(10px)'])
  // 滚动渐暗：离开首屏后压暗 3D 场景，保证履历文字可读
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.4])
  // 首屏滚动提示随之淡出
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  // 首屏底部渐变底色：开始滑动后淡出
  const heroGradientOpacity = useTransform(scrollY, [0, 240], [1, 0])
  // 磨砂右轨：进入履历区后淡入（首屏不磨砂）
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  // 首屏装饰画框/角标：滚动后淡出
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])

  return (
    <>
      {/* 加载遮罩：模型全部加载完成前覆盖全屏，完成后淡出 */}
      <LoadingScreen />

      {/* 固定的 3D 背景 */}
      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={[SCENE_COLORS[theme].bg]} />
          <Suspense fallback={null}>
            <Backdrop />
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* 滚动渐暗蒙层 */}
      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />

      {/* 作品区固定蒙层：仅压暗（减半），模糊先注释掉 */}
      <motion.div
        className="stage-fog"
        style={{ background: 'rgb(var(--deep-rgb))', opacity: fogOpacity }}
        aria-hidden="true"
      />

      {/* 固定磨砂右轨（进入履历区淡入） */}
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      {/* 首屏底部渐变底色，滚动后淡出 —— 暂时注释查看效果 */}
      {/* <motion.div
        className="hero-gradient"
        style={{ opacity: heroGradientOpacity }}
        aria-hidden="true"
      /> */}

      {/* Alternância PT / EN */}
      <ThemeToggle lang={lang} />
      <LangToggle lang={lang} onToggle={() => setLang((l) => (l === 'en' ? 'pt' : 'en'))} />

      {/* 首屏装饰：发丝内框 + 四角定位标 + 角标元数据（随滚动淡出） */}
      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span>
        <span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span>
        <span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl">
          <span className="hm-name">Pietro Zanetti</span>
          <span>Sr. Full-Stack Developer</span>
        </div>
        <div className="hero-meta hm-tr">Portfolio — 2026</div>
        <div className="hero-meta hm-bl">C# · Angular · Cloud</div>
        <div className="hero-meta hm-right">Vitória · Brasil</div>
      </motion.div>


      {/* 可滚动内容 */}
      <main className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
      </main>
    </>
  )
}
