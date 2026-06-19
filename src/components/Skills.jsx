import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiAngular,
  SiNextdotjs,
  SiRedux,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiFigma,
  SiVite,
  SiGit,
  SiPython,
  SiDjango,
  SiFastapi,
  SiNodedotjs,
  SiPostgresql,
  SiDocker,
  SiStrapi,
  SiGithubactions,
  SiJest,
  SiSwagger,
} from 'react-icons/si'
import { useScrollReveal } from '../hooks/useScrollReveal'

const SKILL_GROUPS = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React',       Icon: SiReact,      color: '#61DAFB' },
      { name: 'TypeScript',  Icon: SiTypescript,  color: '#3178C6' },
      { name: 'JavaScript',  Icon: SiJavascript,  color: '#F7DF1E' },
      { name: 'Angular',     Icon: SiAngular,     color: '#DD0031' },
      { name: 'Next.js',     Icon: SiNextdotjs,   color: '#ffffff' },
      { name: 'Redux',       Icon: SiRedux,       color: '#764ABC' },
      { name: 'HTML5',       Icon: SiHtml5,       color: '#E34F26' },
      { name: 'CSS3',        Icon: SiCss,         color: '#1572B6' },
    ],
  },
  {
    category: 'Styling & Design',
    skills: [
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Figma',        Icon: SiFigma,       color: '#F24E1E' },
      { name: 'Vite',         Icon: SiVite,        color: '#646CFF' },
      { name: 'Git',          Icon: SiGit,         color: '#F05032' },
    ],
  },
  {
    category: 'Backend & DevOps',
    skills: [
      { name: 'Python',         Icon: SiPython,        color: '#3776AB' },
      { name: 'FastAPI',        Icon: SiFastapi,       color: '#009688' },
      { name: 'Django',         Icon: SiDjango,        color: '#0C4B33' },
      { name: 'Node.js',        Icon: SiNodedotjs,     color: '#339933' },
      { name: 'PostgreSQL',     Icon: SiPostgresql,    color: '#4169E1' },
      { name: 'Docker',         Icon: SiDocker,        color: '#2496ED' },
      { name: 'GitHub Actions', Icon: SiGithubactions, color: '#2088FF' },
    ],
  },
  {
    category: 'Testing & APIs',
    skills: [
      { name: 'Jest',    Icon: SiJest,    color: '#C21325' },
      { name: 'Swagger', Icon: SiSwagger, color: '#85EA2D' },
      { name: 'Strapi',  Icon: SiStrapi,  color: '#4945FF' },
    ],
  },
]

function SkillCard({ name, Icon, color }) {
  return (
    <div className="reveal group flex flex-col items-center gap-3 bg-neutral-900 border border-neutral-800 rounded-xl p-5 cursor-default hover:border-amber-400/40 hover:bg-neutral-800/50 transition-all duration-200">
      <Icon size={30} style={{ color }} aria-hidden="true" />
      <span className="text-sm text-neutral-500 group-hover:text-neutral-200 transition-colors text-center">
        {name}
      </span>
    </div>
  )
}

export default function Skills() {
  const ref = useScrollReveal('.reveal')

  return (
    <section id="skills" className="py-24 bg-neutral-900/30" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        <span className="reveal block text-xs text-amber-400 tracking-[0.3em] uppercase font-medium mb-3">
          Skills
        </span>
        <h2 className="reveal text-4xl md:text-5xl font-bold mb-14 leading-tight">
          What I work with
        </h2>

        <div className="space-y-14">
          {SKILL_GROUPS.map(({ category, skills }) => (
            <div key={category}>
              <h3 className="reveal text-xs text-neutral-600 uppercase tracking-[0.25em] mb-5">
                {category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {skills.map((skill) => (
                  <SkillCard key={skill.name} {...skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
