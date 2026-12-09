import { useRef, type MouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useInView,
} from 'framer-motion';
import ScrollRevealText from '../components/ScrollRevealText';

interface TechChip {
  name: string;
  icon?: string;
}

interface BentoCardConfig {
  id: string;
  title: string;
  subtitle: string;
  spanClass: string;
  items: TechChip[];
}

const bentoCards: BentoCardConfig[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Interactive UI systems, motion choreography, and responsive architecture.',
    spanClass: 'md:col-span-7',
    items: [
      { name: 'React.js', icon: 'assets/tech/react.svg' },
      { name: 'TypeScript', icon: 'assets/tech/typescript.svg' },
      { name: 'JavaScript (ES6+)', icon: 'assets/tech/javascript.svg' },
      { name: 'Tailwind CSS', icon: 'assets/tech/tailwindcss.svg' },
      { name: 'Vite', icon: 'assets/tech/vitejs.svg' },
      { name: 'Framer Motion', icon: 'assets/tech/framer.svg' },
      { name: 'HTML5 & CSS3', icon: 'assets/tech/html5.svg' },
      { name: 'Responsive UI' },
    ],
  },
  {
    id: 'languages',
    title: 'Core Languages',
    subtitle: 'Systems programming, DSA, and backend scripting.',
    spanClass: 'md:col-span-5',
    items: [
      { name: 'C++', icon: 'assets/tech/cplusplus.svg' },
      { name: 'Java', icon: 'assets/tech/java.svg' },
      { name: 'Python', icon: 'assets/tech/python.svg' },
      { name: 'C', icon: 'assets/tech/c.svg' },
      { name: 'SQL / PL-SQL', icon: 'assets/tech/postgresql.svg' },
      { name: 'DSA & Algorithms' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Low-latency servers, auth flows, and real-time services.',
    spanClass: 'md:col-span-5',
    items: [
      { name: 'Node.js', icon: 'assets/tech/nodejs.svg' },
      { name: 'Express.js', icon: 'assets/tech/express.svg' },
      { name: 'FastAPI', icon: 'assets/tech/fastapi.svg' },
      { name: 'JWT Auth', icon: 'assets/tech/jwt.svg' },
      { name: 'RESTful APIs' },
      { name: 'OAuth 2.0' },
      { name: 'JDBC' },
      { name: 'Microservices' },
    ],
  },
  {
    id: 'data-cloud',
    title: 'Databases, AI & Cloud',
    subtitle: 'Persistence engines, LLM inference, and Linux infrastructure.',
    spanClass: 'md:col-span-7',
    items: [
      { name: 'MongoDB', icon: 'assets/tech/mongodb.svg' },
      { name: 'PostgreSQL', icon: 'assets/tech/postgresql.svg' },
      { name: 'MySQL', icon: 'assets/tech/mysql.svg' },
      { name: 'Supabase', icon: 'assets/tech/supabase.svg' },
      { name: 'NVIDIA NIM', icon: 'assets/tech/nvidia.svg' },
      { name: 'OCI GenAI', icon: 'assets/tech/oracle.svg' },
      { name: 'Red Hat Linux', icon: 'assets/tech/redhat.svg' },
      { name: 'Prompt Engineering' },
    ],
  },
  {
    id: 'workflow',
    title: 'Developer Ecosystem & Tooling',
    subtitle: 'Daily workflow, API verification, browser extensions, and shell environments.',
    spanClass: 'md:col-span-12',
    items: [
      { name: 'Git & GitHub', icon: 'assets/tech/git.svg' },
      { name: 'VS Code', icon: 'assets/tech/vscode.svg' },
      { name: 'Postman', icon: 'assets/tech/postman.svg' },
      { name: 'Jupyter Notebook', icon: 'assets/tech/jupyter.svg' },
      { name: 'Chrome Extensions', icon: 'assets/tech/chrome.svg' },
      { name: 'Linux Bash / CLI', icon: 'assets/tech/linux.svg' },
    ],
  },
];

function BentoTechCard({
  card,
  index,
}: {
  card: BentoCardConfig;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-40px' });

  const rawX = useMotionValue(50);
  const rawY = useMotionValue(50);
  const sx = useSpring(rawX, { stiffness: 240, damping: 28 });
  const sy = useSpring(rawY, { stiffness: 240, damping: 28 });

  const sheenBg = useTransform(
    [sx, sy],
    ([x, y]) =>
      `radial-gradient(360px circle at ${x}% ${y}%, rgba(12, 12, 12, 0.04), transparent 70%)`
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width) * 100);
    rawY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`${card.spanClass} group relative rounded-[24px] border border-zinc-200/90 hover:border-zinc-300 bg-[#F7F8FA] p-6 sm:p-7 overflow-hidden transition-colors duration-300 font-ui`}
    >
      {/* Subtle Cursor Sheen */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: sheenBg }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between gap-5">
        {/* Card Header — Pure Typography, Zero Numbering or Generic Icon Boxes */}
        <div>
          <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#0C0C0C] mb-1">
            {card.title}
          </h3>
          <p className="text-xs sm:text-[13px] text-zinc-500 leading-relaxed">
            {card.subtitle}
          </p>
        </div>

        {/* Authentic Brand Logo Tiles */}
        <div className="flex flex-wrap gap-2.5">
          {card.items.map((item) => (
            <div
              key={item.name}
              className="group/chip inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white border border-zinc-200/80 hover:border-zinc-400/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-200 cursor-default"
            >
              {item.icon ? (
                <img
                  src={`${import.meta.env.BASE_URL}${item.icon}`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] object-contain shrink-0 transition-transform duration-200 group-hover/chip:scale-110"
                />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 group-hover/chip:bg-[#0C0C0C] transition-colors shrink-0" />
              )}
              <span className="text-[13px] font-medium text-zinc-800 whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

const TechStackSection = () => {
  return (
    <section
      id="tech-stack"
      className="bg-white section-panel px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-44 sm:pb-52 md:pb-60 relative z-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <p className="font-ui text-xs font-medium text-zinc-500 mb-2">
              Capabilities &amp; Stack
            </p>
            <ScrollRevealText
              text="Tech Stack"
              as="h2"
              splitBy="chars"
              className="text-[#0C0C0C] font-black uppercase text-[clamp(2.6rem,6.5vw,5rem)] leading-[0.95] tracking-tight"
              delay={0.02}
            />
          </div>

          <p className="font-ui text-sm text-zinc-500 max-w-sm leading-relaxed">
            Production languages, frameworks, persistence engines, and cloud tools powering end-to-end systems.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {bentoCards.map((card, i) => (
            <BentoTechCard key={card.id} card={card} index={i} />
          ))}
        </div>
      </div>

      {/* Smooth light-to-dark transition into Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-52 md:h-60 z-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(236,238,242,0.5) 28%, rgba(160,164,174,0.72) 55%, rgba(36,38,44,0.94) 82%, #0C0C0C 100%)',
        }}
      />
    </section>
  );
};

export default TechStackSection;
