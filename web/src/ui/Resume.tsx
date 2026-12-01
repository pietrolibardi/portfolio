import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/pietrolzanetti/' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/pietrolibardi' },
]

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  desc?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  desc?: string
  stack?: string
  groups?: ResumeGroup[]
}
const RESUME: Record<'en' | 'pt', { title: string; entries: ResumeEntry[] }> = {
  pt: {
    title: 'Trajetória',
    entries: [
      {
        period: '2018 – 2023',
        place: 'UFMG · Belo Horizonte',
        role: 'Bacharelado em Engenharia Elétrica',
        desc: 'Na Universidade Federal de Minas Gerais, a engenharia elétrica me deu base sólida em matemática, sistemas embarcados e redes, e foi lá que descobri que queria construir software. Entre 2020 e 2021 fui bolsista de iniciação científica no Wireless Networks Lab (WiNet), apoiando uma linha de pesquisa sobre controle automático de redes Wi-Fi com aprendizado por reforço, guiado pela qualidade de experiência do usuário.',
      },
      {
        period: '2020 – 2022',
        place: 'Estágios em desenvolvimento',
        groups: [
          {
            heading: 'Grupo TCS',
            sub: '2020',
            desc: 'Primeiro estágio como desenvolvedor full-stack, no sistema interno de gestão da rede hospitalar Mater Dei. Trabalhei com Vue.js no front-end e Node.js com PostgreSQL e MongoDB no backend.',
          },
          {
            heading: 'CONCERT Technologies',
            sub: '2021 – 2022',
            desc: 'Estágio em produtos para o setor elétrico. No Sintropie, plataforma que organiza documentos regulatórios, desenvolvi em C#/.NET Core e Angular. No Parafuso Inteligente, criei o app em Flutter usado por técnicos para liberar e auditar o acesso a caixas de medição. Foi onde aprendi a trabalhar com testes, SonarQube e integração contínua.',
          },
        ],
      },
      {
        period: '2023',
        place: 'JJ4tech · Remoto',
        role: 'Software Developer',
        desc: 'Na empresa formada pelo time que construiu o PIX, desenvolvi o InstaPay, a infraestrutura que conecta bancos e cooperativas de crédito dos EUA ao FedNow, o sistema de pagamentos instantâneos do Federal Reserve. Trabalhei em microsserviços com Domain-Driven Design, mensageria entre filas financeiras e mensagens no padrão ISO 20022, num ambiente em que cada pagamento precisa ser processado em segundos.',
        stack: 'C# · .NET · Angular · RabbitMQ · IBM MQ · Docker · Kubernetes · AWS',
      },
      {
        period: '2023 – 2026',
        place: 'Base2 Tecnologia · Remoto',
        role: 'Full-Stack Developer',
        desc: 'Construí de ponta a ponta o MeloQA, SaaS de gestão de testes com IA e integrações com Jira, Azure DevOps e Asana, da modelagem do banco à infraestrutura na AWS. Também fui alocado na Direcional Engenharia, a maior construtora do Brasil, como desenvolvedor backend do Pode Morar, o portal e app dos clientes, onde trabalhei em microsserviços .NET e na modernização de serviços internos.',
        stack: 'Node.js · TypeScript · Angular · C# · .NET · MySQL · AWS Lambda · Docker',
      },
      {
        period: '2026 – hoje',
        place: 'Vixteam Consultoria & Sistemas',
        role: 'Sr. Full-Stack Developer',
        desc: 'Desenvolvo a Safety Tower, plataforma de segurança industrial da ArcelorMittal que transforma detecções de visão computacional em informação acionável para as equipes de segurança. Atuo de ponta a ponta, das APIs em .NET às telas em Angular e aos serviços na Azure, com o objetivo de ajudar a operação a prevenir acidentes em vez de apenas registrá-los.',
        stack: 'C# · .NET · Angular · Azure',
        groups: [{ heading: 'Contato', links: SOCIAL_LINKS }],
      },
    ],
  },
  en: {
    title: 'Résumé',
    entries: [
      {
        period: '2018 – 2023',
        place: 'UFMG · Belo Horizonte',
        role: 'B.Eng. in Electrical Engineering',
        desc: 'At the Federal University of Minas Gerais, electrical engineering gave me a solid foundation in math, embedded systems and networking, and it is where I realized I wanted to build software. From 2020 to 2021 I was an undergraduate research fellow at the Wireless Networks Lab (WiNet), supporting research on automatic Wi-Fi network control with reinforcement learning, driven by users\' quality of experience.',
      },
      {
        period: '2020 – 2022',
        place: 'Software internships',
        groups: [
          {
            heading: 'Grupo TCS',
            sub: '2020',
            desc: 'My first internship as a full-stack developer, on the internal management system of the Mater Dei hospital network. I worked with Vue.js on the front end and Node.js with PostgreSQL and MongoDB on the backend.',
          },
          {
            heading: 'CONCERT Technologies',
            sub: '2021 – 2022',
            desc: 'An internship building products for the power sector. On Sintropie, a platform that organizes regulatory documents, I worked with C#/.NET Core and Angular. On Parafuso Inteligente, I built the Flutter app technicians use to release and audit access to meter boxes. It is where I learned to work with tests, SonarQube and continuous integration.',
          },
        ],
      },
      {
        period: '2023',
        place: 'JJ4tech · Remote',
        role: 'Software Developer',
        desc: 'At the company founded by the team behind PIX, I built InstaPay, the infrastructure that connects U.S. banks and credit unions to FedNow, the Federal Reserve\'s instant payments service. I worked on Domain-Driven Design microservices, messaging across financial queues and ISO 20022 messages, in an environment where every payment has to be processed in seconds.',
        stack: 'C# · .NET · Angular · RabbitMQ · IBM MQ · Docker · Kubernetes · AWS',
      },
      {
        period: '2023 – 2026',
        place: 'Base2 Tecnologia · Remote',
        role: 'Full-Stack Developer',
        desc: 'I built MeloQA end to end, an AI-powered test management SaaS with Jira, Azure DevOps and Asana integrations, from database design to AWS infrastructure. I was also placed at Direcional Engenharia, Brazil\'s largest homebuilder, as a backend developer on Pode Morar, its customer portal and app, working on .NET microservices and modernizing internal services.',
        stack: 'Node.js · TypeScript · Angular · C# · .NET · MySQL · AWS Lambda · Docker',
      },
      {
        period: '2026 – Now',
        place: 'Vixteam Consultoria & Sistemas',
        role: 'Sr. Full-Stack Developer',
        desc: 'I build Safety Tower, ArcelorMittal\'s industrial safety platform that turns computer-vision detections into actionable information for safety teams. I work end to end, from .NET APIs to Angular screens and Azure services, to help operations prevent accidents rather than just record them.',
        stack: 'C# · .NET · Angular · Azure',
        groups: [{ heading: 'Contact', links: SOCIAL_LINKS }],
      },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.desc && <p className="tl-desc">{group.desc}</p>}
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.desc && (
          <motion.p className="tl-desc" variants={itemV}>
            {entry.desc}
          </motion.p>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
        {entry.stack && (
          <motion.p className="tl-stack" variants={itemV}>
            {entry.stack}
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'pt' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
