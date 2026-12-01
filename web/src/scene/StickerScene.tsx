import { useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { EffectComposer, Bloom, DepthOfField, SMAA } from '@react-three/postprocessing'
import * as THREE from 'three'
import { FOCUS_POINTS } from '../data/focusPoints'
import { useTheme, SCENE_COLORS } from '../theme'

// Cena principal: os adesivos flutuam no espaço com efeito holográfico,
// e a rolagem leva a câmera até os adesivos de cada etapa da trajetória.
// Tudo que dá para ajustar está nas constantes abaixo.

const POINTS = FOCUS_POINTS as readonly string[]
const M = POINTS.length
const IS_MOBILE =
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(pointer: coarse)').matches === true || window.innerWidth <= 640)
// Linha de referência: a câmera chega à etapa quando o topo da entrada passa por ela.
// No celular fica mais baixa: os adesivos ocupam a metade de cima e o texto começa abaixo deles.
const NODE_LINE = IS_MOBILE ? 0.56 : 0.3
const DWELL = 0.35 // pausa da câmera em cada etapa (0 = sem pausa)

const STICKER_WIDTH = 1.7
const HOLO = 1 // intensidade do holográfico (0 = adesivo comum)
const BEND = 0.06 // curvatura do papel

const BG_STEEP = 1.2 // cores do fundo por tema: SCENE_COLORS em theme.ts

type V3 = [number, number, number]
interface StickerDef {
  id: string
  pos: V3
  rot?: number // inclinação em graus (eixo Z)
  scale?: number // multiplica STICKER_WIDTH
  hero?: boolean // só na abertura: some (encolhe e sobe) conforme a página rola
  // Posição no celular (tela estreita e alta), quando diferente da desktop. Os adesivos da
  // abertura ficam fora do enquadramento da primeira etapa: como na web, a câmera passa por
  // eles ao avançar e eles saem pelas bordas da tela.
  mpos?: V3
}

// Posições no mundo.
// Abertura: o retrato e alguns adesivos soltos ficam na frente, preenchendo a faixa central
// (sem ocupar a base da tela, onde fica o texto). As etapas da trajetória formam um caminho
// sinuoso que se afasta em profundidade atrás do retrato: ao rolar, a câmera avança por ele,
// passando por cada grupo em vez de girar em volta do texto.
const STAGE_CENTERS: V3[] = [
  [-3.6, 1.6, -5], // 1 · UFMG
  [3.4, 2.2, -11], // 2 · Estágios
  [-3.0, 2.8, -17], // 3 · JJ4tech
  [3.2, 1.4, -23], // 4 · Base2
  [-2.4, 2.4, -29], // 5 · Vixteam
]
const at = (stage: number, dx: number, dy: number, dz: number): V3 => {
  const c = STAGE_CENTERS[stage]
  return [c[0] + dx, c[1] + dy, c[2] + dz]
}

const STICKERS: StickerDef[] = [
  // Abertura · retrato em destaque, centralizado acima do título "Sobre o Pietro"
  { id: 'avatar', pos: [0, 1.55, 0.6], rot: -4, scale: 1.45, hero: true },
  // Abertura · adesivos soltos na frente, em volta do retrato (acima da linha do título)
  { id: 'topicrate', pos: [-3.4, 3.5, 1.6], mpos: [-1.5, 4.3, 1.6], rot: 6, scale: 0.78 },
  { id: 'remote-mode', pos: [3.4, 3.8, 1.4], mpos: [1.5, 4.6, 1.4], rot: 9, scale: 0.78 },
  { id: 'oza-rock', pos: [-4.7, 0.7, 2.0], mpos: [2.5, 0.9, 2.0], rot: -6, scale: 0.78 },
  { id: 'coffee', pos: [4.5, 0.9, 2.2], mpos: [2.4, 2.3, 2.2], rot: -8, scale: 0.78 },
  { id: 'ship-it', pos: [3.0, 2.0, 1.4], mpos: [-2.2, 6.4, -1.2], rot: -4, scale: 0.78 },
  // Abertura · camada do meio (um pouco desfocada), entre a frente e o caminho das etapas
  { id: 'full-stack', pos: [-1.7, 4.5, -2.5], mpos: [0.1, 6.6, -2.5], rot: -7 },
  { id: 'api-first', pos: [-6.6, 2.6, -2], rot: 8 },
  { id: 'merged', pos: [6.8, 2.8, -2], mpos: [2.5, 6.8, -2.5], rot: -6 },
  // Etapa 1 · UFMG
  { id: 'ufmg', pos: at(0, 0.5, 0.1, 0.2), rot: 8 },
  { id: 'qoe-research', pos: at(0, -0.1, 1.6, -0.9), rot: -6 },
  { id: 'stm32', pos: at(0, -0.9, -1.4, -0.5), rot: -10 },
  // Etapa 2 · Estágios
  { id: 'parafuso', pos: at(1, -0.5, 0.8, 0.3), rot: 6 },
  { id: 'angular', pos: at(1, 0.6, -0.9, -0.6), rot: -8 },
  // Etapa 3 · JJ4tech
  { id: 'instant-pay', pos: at(2, -0.4, 0.9, 0.3), rot: -5 },
  { id: 'cloud', pos: at(2, 0.6, -0.8, -0.5), rot: 7 },
  // Etapa 4 · Base2
  { id: 'bug-hunter', pos: at(3, -0.5, 0.8, 0.2), rot: -7 },
  { id: 'pode-morar', pos: at(3, 0.6, -0.9, -0.6), rot: 5 },
  // Etapa 5 · Vixteam
  { id: 'safety-tower', pos: at(4, -0.4, 0.9, 0.4), rot: 6 },
  { id: 'csharp', pos: at(4, 0.6, -0.8, -0.5), rot: -9 },
  // Uma camada atrás de cada grupo, deslocada para a esquerda da tela: no zoom aparece
  // desfocada atrás do grupo, dando profundidade (não entra no enquadramento da etapa)
  { id: 'data-driven', pos: at(0, -1.9, 1.7, -3.2), rot: 7 },
  { id: 'clean-code', pos: at(1, -1.3, -1.4, -0.9), rot: -6 },
  { id: 'async-await', pos: at(2, -1.3, -1.4, -0.9), rot: 5 },
  { id: 'tests-pass', pos: at(3, -0.9, 1.9, -3.2), rot: -8 },
  { id: 'ai-vision', pos: at(4, -1.3, -1.4, -0.9), rot: 6 },
]

// Quais adesivos cada entrada da trajetória enquadra (mesma ordem de Resume.tsx)
const STAGES: string[][] = [
  ['ufmg', 'qoe-research', 'stm32'],
  ['parafuso', 'angular'],
  ['instant-pay', 'cloud'],
  ['bug-hunter', 'pode-morar'],
  ['safety-tower', 'csharp'],
]

interface Pose {
  target: THREE.Vector3
  dir: THREE.Vector3 // direção alvo → câmera
  dist: number
  shift: number // desloca o alvo para a esquerda da tela (fração da distância); deixa a direita para o texto
  bokeh: number
  range: number
  pull: number // leva o foco do alvo em direção à câmera (unidades do mundo); > 0 desfoca os adesivos
}

const centroid = (ids: string[]) => {
  const v = new THREE.Vector3()
  ids.forEach((id) => v.add(new THREE.Vector3(...STICKERS.find((s) => s.id === id)!.pos)))
  return v.divideScalar(ids.length)
}

// De onde a câmera olha cada etapa: alterna levemente de lado a cada grupo,
// acompanhando o caminho sinuoso (o movimento fica contínuo, como um voo para a frente)
const STAGE_DIRS: V3[] = [
  [0.16, 0.08, 1],
  [-0.2, -0.04, 1],
  [0.18, 0.1, 1],
  [-0.2, 0.02, 1],
  [0.16, -0.06, 1],
]
const STAGE_DIST = [6.6, 6.4, 6.6, 6.4, 6.6]

// Abertura: foco nos adesivos da frente (z≈0); os do fundo viram bokeh atrás do título
const HERO: Pose = {
  target: new THREE.Vector3(0, 0.6, -0.6),
  dir: new THREE.Vector3(0, 0, 1),
  dist: 15,
  shift: 0,
  // Abertura: o foco vai para a camada da frente (retrato e adesivos soltos, z≈0.6–2.2),
  // mantendo nítidos o brilho e a purpurina; o caminho das etapas ao fundo vira bokeh suave
  bokeh: 2.2,
  range: 5,
  pull: 2,
}
// Projetos: recua e mostra o caminho inteiro ao fundo (fica atrás do véu da seção)
const WORKS: Pose = {
  target: new THREE.Vector3(0, 1.8, -17),
  dir: new THREE.Vector3(0.15, 0.1, 1).normalize(),
  dist: 26,
  shift: 0,
  bokeh: 4,
  range: 3,
  pull: 0,
}
const STAGE_POSES: Pose[] = STAGES.map((ids, i) => ({
  target: centroid(ids),
  dir: new THREE.Vector3(...(STAGE_DIRS[i] || [0, 0, 1])).normalize(),
  dist: STAGE_DIST[i] ?? 7.2,
  shift: 0.2,
  bokeh: 5,
  range: 3.2, // largo o bastante para o grupo inteiro (mesmo inclinado e flutuando) ficar nítido
  pull: 0,
}))

// ---------- Material holográfico ----------

const vert = /* glsl */ `
  uniform float uBend;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.z += uBend * p.x * p.x; // curva como papel
    vec3 n = normalize(vec3(-2.0 * uBend * p.x, 0.0, 1.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vN = normalize(normalMatrix * n);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const frag = /* glsl */ `
  uniform sampler2D map;
  uniform float uTime;
  uniform float uHolo;
  uniform vec2 uTilt;
  varying vec2 vUv;
  varying vec3 vN;
  varying vec3 vV;

  vec3 pal(float t) { return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67))); }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  void main() {
    vec4 tex = texture2D(map, vUv);
    if (tex.a < 0.5) discard;
    vec3 base = tex.rgb;
    vec3 N = normalize(vN);
    if (!gl_FrontFacing) N = -N;
    float ndv = clamp(dot(N, normalize(vV)), 0.0, 1.0);

    // Holográfico mais forte nas áreas claras (borda branca e creme), preservando o desenho e o texto
    float lum = dot(base, vec3(0.299, 0.587, 0.114));
    float mask = smoothstep(0.72, 0.93, lum); // só o quase-branco: borda e fundos creme

    float phase = vUv.x * 1.6 + vUv.y * 1.1 + (1.0 - ndv) * 3.0 + uTilt.x * 1.8 + uTilt.y * 1.2;
    vec3 rainbow = pal(phase);

    // Faixa de brilho diagonal que corre conforme o adesivo inclina
    float sweep = vUv.x + vUv.y * 0.7 - (0.85 + uTilt.x * 2.2 - uTilt.y * 1.2);
    float glare = exp(-sweep * sweep * 26.0);

    // Purpurina
    vec2 g = floor(vUv * 110.0);
    float sp = step(0.986, hash(g)) * (0.5 + 0.5 * sin(uTime * 3.0 + hash(g + 1.3) * 20.0));

    vec3 col = base;
    col = mix(col, col * 0.78 + rainbow * 0.42, mask * uHolo * 0.7);
    col += rainbow * 0.03 * uHolo;
    col += vec3(1.0) * glare * 0.42 * (0.25 + 0.75 * mask) * uHolo;
    col += vec3(sp) * mask * 0.45 * uHolo;
    col *= 0.93 + 0.07 * ndv;

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`

const shadowFrag = /* glsl */ `
  uniform sampler2D map;
  varying vec2 vUv;
  void main() {
    float a = texture2D(map, vUv).a;
    if (a < 0.5) discard;
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.3);
  }
`

function Sticker({
  def,
  tex,
  mouse,
  index,
}: {
  def: StickerDef
  tex: THREE.Texture
  mouse: MutableRefObject<{ x: number; y: number }>
  index: number
}) {
  const group = useRef<THREE.Group>(null)
  const img: any = tex.image
  const aspect = img && img.width ? img.height / img.width : 1
  const w = STICKER_WIDTH * (def.scale ?? 1)
  const h = w * aspect

  const uniforms = useMemo(
    () => ({
      map: { value: tex },
      uTime: { value: 0 },
      uHolo: { value: HOLO },
      uTilt: { value: new THREE.Vector2() },
      uBend: { value: BEND },
    }),
    [tex]
  )
  const shadowUniforms = useMemo(() => ({ map: { value: tex }, uBend: { value: BEND } }), [tex])

  const base = IS_MOBILE && def.mpos ? def.mpos : def.pos
  const phase = index * 1.37
  const baseRot = THREE.MathUtils.degToRad(def.rot ?? 0)
  const tilt = useRef({ x: 0, y: 0 })

  useFrame(({ clock }, dt) => {
    const g = group.current
    if (!g) return
    const t = clock.elapsedTime
    // Adesivo da abertura: acompanha o título, encolhe e sobe até sumir ao rolar
    let lift = 0
    if (def.hero) {
      const p = THREE.MathUtils.clamp(window.scrollY / (window.innerHeight * 0.6), 0, 1)
      const e = THREE.MathUtils.smoothstep(p, 0, 1)
      lift = e * 1.6
      g.scale.setScalar(Math.max(1 - e, 0.0001))
      g.visible = e < 0.999
    }
    // Flutuação
    g.position.set(
      base[0] + Math.sin(t * 0.5 + phase) * 0.05,
      base[1] + Math.sin(t * 0.8 + phase) * 0.12 + lift,
      base[2]
    )
    // Inclina na direção do mouse + leve balanço próprio
    const k = 1 - Math.pow(0.04, dt)
    const tx = mouse.current.x * 0.45 + Math.sin(t * 0.6 + phase) * 0.12
    const ty = -mouse.current.y * 0.3 + Math.cos(t * 0.7 + phase) * 0.1
    tilt.current.x += (tx - tilt.current.x) * k
    tilt.current.y += (ty - tilt.current.y) * k
    g.rotation.set(tilt.current.y, tilt.current.x, baseRot)
    uniforms.uTime.value = t
    uniforms.uTilt.value.set(tilt.current.x, tilt.current.y)
  })

  return (
    <group ref={group} position={base}>
      <mesh position={[0.07, -0.09, -0.06]}>
        <planeGeometry args={[w, h, 16, 1]} />
        <shaderMaterial
          vertexShader={vert}
          fragmentShader={shadowFrag}
          uniforms={shadowUniforms}
          transparent
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <planeGeometry args={[w, h, 24, 1]} />
        <shaderMaterial
          vertexShader={vert}
          fragmentShader={frag}
          uniforms={uniforms}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

function Background() {
  const theme = useTheme((s) => s.theme)
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color() },
      uBottom: { value: new THREE.Color() },
      uSteep: { value: BG_STEEP },
    }),
    []
  )
  uniforms.uTop.value.set(SCENE_COLORS[theme].top)
  uniforms.uBottom.value.set(SCENE_COLORS[theme].bottom)
  return (
    <mesh scale={100}>
      <sphereGeometry args={[1, 32, 32]} />
      <shaderMaterial
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={/* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={/* glsl */ `
          uniform vec3 uTop;
          uniform vec3 uBottom;
          uniform float uSteep;
          varying vec3 vDir;
          void main() {
            float t = clamp(vDir.y * uSteep * 0.5 + 0.5, 0.0, 1.0);
            gl_FragColor = vec4(mix(uBottom, uTop, t), 1.0);
            #include <colorspace_fragment>
          }
        `}
      />
    </mesh>
  )
}

// Rolagem → pose da câmera (mesma lógica de etapas da cena original, sem depender do glb)
function Rig({
  focusRef,
  bokehRef,
  rangeRef,
  mouse,
}: {
  focusRef: MutableRefObject<THREE.Vector3>
  bokehRef: MutableRefObject<number>
  rangeRef: MutableRefObject<number>
  mouse: MutableRefObject<{ x: number; y: number }>
}) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const anchorEls = useRef<(Element | null)[] | null>(null)
  const galleryEl = useRef<HTMLElement | null>(null)
  const isMobile = useRef(IS_MOBILE)

  const cur = useRef({
    target: HERO.target.clone(),
    pos: HERO.target.clone().addScaledVector(HERO.dir, HERO.dist),
    look: HERO.target.clone(),
    bokeh: HERO.bokeh,
    range: HERO.range,
    pull: HERO.pull,
  })
  const smouse = useRef({ x: 0, y: 0 })
  const tmp = useMemo(
    () => ({
      target: new THREE.Vector3(),
      dir: new THREE.Vector3(),
      pos: new THREE.Vector3(),
      look: new THREE.Vector3(),
      right: new THREE.Vector3(),
      up: new THREE.Vector3(0, 1, 0),
    }),
    []
  )

  useEffect(() => {
    camera.fov = 35
    camera.updateProjectionMatrix()
  }, [camera])

  const dwell = (t: number) => {
    const d = THREE.MathUtils.clamp(DWELL, 0, 0.49)
    if (t < d) return 0
    if (t > 1 - d) return 1
    return THREE.MathUtils.smoothstep((t - d) / (1 - 2 * d), 0, 1)
  }

  useFrame((_, dt) => {
    // 1) Etapa contínua s: -1 = abertura, 0…M-1 = entradas da trajetória
    if (!anchorEls.current) anchorEls.current = POINTS.map((n) => document.querySelector(`[data-point="${n}"]`))
    const els = anchorEls.current
    let s = -1
    let sFocus = -1 // igual a s, mas sem a pausa na abertura: o desfoque diminui desde o primeiro pixel rolado
    if (els.length === M && els.every(Boolean)) {
      const refLine = window.scrollY + window.innerHeight * NODE_LINE
      const tops = els.map((el) => (el as Element).getBoundingClientRect().top + window.scrollY)
      if (refLine <= tops[0]) {
        const heroScroll = Math.max(1, tops[0] - window.innerHeight * NODE_LINE)
        const raw = THREE.MathUtils.clamp(window.scrollY / heroScroll, 0, 1)
        s = -1 + dwell(raw)
        sFocus = -1 + THREE.MathUtils.smoothstep(raw, 0, 1)
      } else if (refLine >= tops[M - 1]) {
        s = M - 1
        sFocus = s
      } else {
        for (let i = 0; i < M - 1; i++) {
          if (refLine <= tops[i + 1]) {
            s = i + dwell((refLine - tops[i]) / Math.max(1, tops[i + 1] - tops[i]))
            sFocus = s
            break
          }
        }
      }
    }
    // 2) Entrada na seção de projetos (0 → 1)
    if (!galleryEl.current) galleryEl.current = document.querySelector('.wk-gallery')
    let w = 0
    if (galleryEl.current) {
      const rectTop = galleryEl.current.getBoundingClientRect().top
      w = THREE.MathUtils.clamp(1 - rectTop / window.innerHeight, 0, 1)
    }

    // 3) Interpola entre as poses vizinhas
    const poseAt = (i: number): Pose => (i < 0 ? HERO : STAGE_POSES[Math.min(i, M - 1)] || HERO)
    const iA = Math.floor(s)
    const f = s - iA
    const A = poseAt(iA)
    const B = poseAt(iA + 1)
    const mix = (a: number, b: number) => THREE.MathUtils.lerp(a, b, f)
    tmp.target.lerpVectors(A.target, B.target, f)
    tmp.dir.lerpVectors(A.dir, B.dir, f).normalize()
    let dist = mix(A.dist, B.dist)
    let shift = mix(A.shift, B.shift)
    // Foco/desfoque seguem sFocus (sem pausa na abertura)
    const iF = Math.floor(sFocus)
    const fF = sFocus - iF
    const AF = poseAt(iF)
    const BF = poseAt(iF + 1)
    const mixF = (a: number, b: number) => THREE.MathUtils.lerp(a, b, fF)
    let bokeh = mixF(AF.bokeh, BF.bokeh)
    let range = mixF(AF.range, BF.range)
    let pull = mixF(AF.pull, BF.pull)
    if (w > 0) {
      const we = THREE.MathUtils.smoothstep(w, 0, 1)
      tmp.target.lerp(WORKS.target, we)
      tmp.dir.lerp(WORKS.dir, we).normalize()
      dist = THREE.MathUtils.lerp(dist, WORKS.dist, we)
      shift = THREE.MathUtils.lerp(shift, WORKS.shift, we)
      bokeh = THREE.MathUtils.lerp(bokeh, WORKS.bokeh, we)
      range = THREE.MathUtils.lerp(range, WORKS.range, we)
      pull = THREE.MathUtils.lerp(pull, WORKS.pull, we)
    }
    // Peso das etapas: 0 na abertura e nos projetos, 1 durante a trajetória
    const stageW = THREE.MathUtils.clamp(s + 1, 0, 1) * (1 - w)
    let lift = 0
    if (isMobile.current) {
      // Celular: sem deslocamento lateral; nas etapas a câmera recua para o grupo caber na largura
      // e mira abaixo dele, deixando os adesivos na metade de cima (o texto fica na de baixo)
      dist *= THREE.MathUtils.lerp(1.3, 1.95, stageW)
      shift = 0
      lift = 0.11 * stageW
    } else {
      // Telas mais estreitas que 16:10: afasta a câmera nas etapas para o grupo não cair sob o texto
      const narrow = THREE.MathUtils.clamp(1.6 / camera.aspect, 1, 1.35)
      dist *= 1 + (narrow - 1) * THREE.MathUtils.clamp(s + 1, 0, 1) * (1 - w)
    }

    // 4) Leve órbita com o mouse
    const me = 1 - Math.pow(0.1, dt)
    smouse.current.x += (mouse.current.x - smouse.current.x) * me
    smouse.current.y += (mouse.current.y - smouse.current.y) * me
    tmp.dir.applyAxisAngle(tmp.up, -smouse.current.x * 0.06)
    tmp.dir.y += smouse.current.y * 0.04
    tmp.dir.normalize()

    tmp.pos.copy(tmp.target).addScaledVector(tmp.dir, dist)
    // Olha um pouco à direita do alvo → os adesivos ficam à esquerda, o texto à direita
    tmp.right.crossVectors(tmp.up, tmp.dir).normalize()
    tmp.look.copy(tmp.target).addScaledVector(tmp.right, shift * dist)
    tmp.look.y -= lift * dist

    // 5) Suaviza e aplica
    const a = 1 - Math.pow(0.08, dt)
    const c = cur.current
    c.target.lerp(tmp.target, a)
    c.pos.lerp(tmp.pos, a)
    c.look.lerp(tmp.look, a)
    c.bokeh += (bokeh - c.bokeh) * a
    c.range += (range - c.range) * a
    c.pull += (pull - c.pull) * a
    camera.position.copy(c.pos)
    camera.lookAt(c.look)
    // Ponto de foco = alvo, deslocado `pull` unidades em direção à câmera
    focusRef.current.copy(c.pos).sub(c.target).normalize().multiplyScalar(c.pull).add(c.target)
    bokehRef.current = c.bokeh
    rangeRef.current = c.range
  })

  return null
}

function Post({
  focusRef,
  bokehRef,
  rangeRef,
}: {
  focusRef: MutableRefObject<THREE.Vector3>
  bokehRef: MutableRefObject<number>
  rangeRef: MutableRefObject<number>
}) {
  const dofRef = useRef<any>(null)
  // No claro o fundo é quase branco: o brilho (bloom) precisa de um limiar maior para não estourar a tela
  const light = useTheme((s) => s.theme) === 'light'
  useFrame(() => {
    const e = dofRef.current
    if (!e) return
    if (e.target) e.target.copy(focusRef.current)
    e.bokehScale = bokehRef.current
    if (e.cocMaterial) e.cocMaterial.focusRange = rangeRef.current
  })
  return (
    <EffectComposer multisampling={0} stencilBuffer={false} depthBuffer>
      <DepthOfField ref={dofRef} target={[0, 0, 0]} worldFocusRange={3} bokehScale={3} height={900} />
      <Bloom
        mipmapBlur
        // só o reflexo mais forte brilha; a borda branca não cria halo
        intensity={light ? 0.12 : 0.22}
        luminanceThreshold={light ? 0.99 : 0.95}
        luminanceSmoothing={0.04}
      />
      <SMAA />
    </EffectComposer>
  )
}

export default function StickerScene() {
  const textures = useTexture(STICKERS.map((s) => `${import.meta.env.BASE_URL}stickers/${s.id}.webp`))
  const gl = useThree((s) => s.gl)
  useMemo(() => {
    const aniso = gl.capabilities.getMaxAnisotropy()
    textures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = aniso
      t.needsUpdate = true
    })
  }, [textures, gl])

  const mouse = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const focusRef = useRef(HERO.target.clone())
  const bokehRef = useRef(HERO.bokeh)
  const rangeRef = useRef(HERO.range)

  return (
    <>
      <Background />
      {STICKERS.map((def, i) => (
        <Sticker key={def.id} def={def} tex={textures[i]} mouse={mouse} index={i} />
      ))}
      <Rig focusRef={focusRef} bokehRef={bokehRef} rangeRef={rangeRef} mouse={mouse} />
      <Post focusRef={focusRef} bokehRef={bokehRef} rangeRef={rangeRef} />
    </>
  )
}
