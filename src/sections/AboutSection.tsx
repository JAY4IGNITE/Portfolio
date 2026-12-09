import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import { Download } from 'lucide-react';
import { aboutDecorativeImages } from '@/data/decorations';

const AboutSection = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 sm:px-10 md:px-14 py-20 sm:py-24 relative bg-[#0C0C0C] overflow-hidden"
    >
      {/* Decorative 3D images — positioned clear of central content */}
      {aboutDecorativeImages.map((img, i) => (
        <FadeIn key={i} {...img.fadeProps} className={img.className}>
          <img
            src={`${import.meta.env.BASE_URL}${img.src.slice(1)}`}
            alt={img.alt}
            className="w-full pointer-events-none select-none"
            draggable={false}
          />
        </FadeIn>
      ))}

      {/* Main Content Block */}
      <div className="max-w-4xl w-full relative z-10">
        <FadeIn delay={0.1} y={20}>
          <span className="inline-block text-[#B600A8] uppercase tracking-[0.25em] text-xs sm:text-sm font-bold mb-5">
            / About Me
          </span>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left Column - Display Headline */}
          <div className="md:col-span-5">
            <FadeIn delay={0.2} y={24}>
              <h3
                className="text-[#D7E2EA] font-black uppercase tracking-tight leading-[1.1]"
                style={{ fontSize: 'clamp(1.75rem, 2.75vw, 2.5rem)' }}
              >
                Building smooth,{' '}
                <span className="whitespace-nowrap">high-impact</span> web
                experiences.
              </h3>
            </FadeIn>
          </div>

          {/* Right Column - Aligned Descriptive Copy */}
          <div className="md:col-span-7 flex flex-col gap-5 text-[#D7E2EA]/80 font-ui font-normal text-sm sm:text-[15px] md:text-base leading-relaxed">
            <FadeIn delay={0.3} y={24}>
              <p>
                I am a passionate Computer Science student and web developer
                dedicated to crafting highly interactive, modern, and
                pixel-perfect websites. I enjoy bridging the gap between
                functional logic and creative user interface design to build
                interfaces that feel alive and engaging.
              </p>
            </FadeIn>
            <FadeIn delay={0.4} y={24}>
              <p>
                Whether designing responsive frontends with smooth animations or
                developing robust, secure backends using Java and Python, my
                focus is always on writing clean, efficient code that solves
                real-world challenges. Let&apos;s work together to bring your
                ideas to life.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Resume & Contact Actions — Centered */}
        <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-wrap justify-center items-center gap-4 sm:gap-5">
          <FadeIn delay={0.5} y={16}>
            <ContactButton />
          </FadeIn>

          <FadeIn delay={0.58} y={16}>
            <a
              href={`${import.meta.env.BASE_URL}assets/Resume.pdf`}
              download="Krishna_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D7E2EA]/20 hover:border-[#B600A8] bg-[#0C0C0C] text-[#D7E2EA]/90 hover:text-white transition-all duration-300 font-medium uppercase tracking-widest text-[11px] hover:shadow-[0_0_20px_rgba(182,0,168,0.15)]"
            >
              <Download className="w-4 h-4 text-[#B600A8]" />
              Download Resume
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
