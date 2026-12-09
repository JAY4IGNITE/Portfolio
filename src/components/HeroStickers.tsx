import { motion, useTransform, type MotionValue } from 'framer-motion';
import StickerPeel, { type StickerFinish } from './StickerPeel';

interface HeroStickersProps {
  scrollYProgress: MotionValue<number>;
  layer?: 'back' | 'front';
}

interface StickerConfig {
  id: string;
  alt: string;
  src: string;
  layer: 'back' | 'front';
  size: number;
  finish: StickerFinish;
  positionClass: string;
  rotate: number;
  peelAngle: number;
  scrollRotateDelta: number;
  burstX: number;
  scrollIn: [number, number];
  scrollOut: [number, number];
  parallaxY: [number, number];
  maxOpacity: number;
  floatDuration: number;
  floatDelay: number;
  shineDelay: number;
}

const stickers: StickerConfig[] = [
  // ── Foreground Interactive Die-Cut Stickers (z-[15]) ────────────────────
  {
    id: 'claude',
    alt: 'Claude AI sticker',
    src: 'assets/stickers/claude.png',
    layer: 'front',
    size: 136,
    finish: 'gloss',
    positionClass: 'top-[10%] left-3 sm:left-8 md:left-[5%] lg:left-[7%] xl:left-[8%]',
    rotate: -12,
    peelAngle: -28,
    scrollRotateDelta: -12,
    burstX: 110,
    scrollIn: [0.01, 0.06],
    scrollOut: [0.84, 0.96],
    parallaxY: [75, -135],
    maxOpacity: 1,
    floatDuration: 4.2,
    floatDelay: 0,
    shineDelay: 0.2,
  },
  {
    id: 'gemini',
    alt: 'Google Gemini sticker',
    src: 'assets/stickers/gemini.png',
    layer: 'front',
    size: 134,
    finish: 'holo',
    positionClass: 'top-[13%] right-3 sm:right-8 md:right-[5%] lg:right-[7%] xl:right-[8%]',
    rotate: 10,
    peelAngle: 28,
    scrollRotateDelta: 14,
    burstX: -110,
    scrollIn: [0.015, 0.08],
    scrollOut: [0.85, 0.96],
    parallaxY: [90, -150],
    maxOpacity: 1,
    floatDuration: 4.6,
    floatDelay: 0.4,
    shineDelay: 1.0,
  },
  {
    id: 'chatgpt',
    alt: 'ChatGPT OpenAI sticker',
    src: 'assets/stickers/chatgpt.png',
    layer: 'front',
    size: 130,
    finish: 'gloss',
    positionClass: 'top-[42%] left-2 sm:left-6 md:left-[3%] lg:left-[5%] xl:left-[7%]',
    rotate: 8,
    peelAngle: -22,
    scrollRotateDelta: 16,
    burstX: 130,
    scrollIn: [0.03, 0.12],
    scrollOut: [0.85, 0.97],
    parallaxY: [110, -130],
    maxOpacity: 1,
    floatDuration: 4.9,
    floatDelay: 0.2,
    shineDelay: 1.8,
  },
  {
    id: 'openclaw',
    alt: 'OpenClaw sticker',
    src: 'assets/stickers/openclaw.png',
    layer: 'front',
    size: 154,
    finish: 'holo',
    positionClass: 'top-[41%] right-2 sm:right-6 md:right-[3%] lg:right-[5%] xl:right-[6.5%]',
    rotate: -8,
    peelAngle: 24,
    scrollRotateDelta: -15,
    burstX: -130,
    scrollIn: [0.04, 0.14],
    scrollOut: [0.86, 0.97],
    parallaxY: [115, -150],
    maxOpacity: 1,
    floatDuration: 4.0,
    floatDelay: 0.5,
    shineDelay: 0.6,
  },
  {
    id: 'cursor',
    alt: 'Cursor sticker',
    src: 'assets/stickers/cursor.png',
    layer: 'front',
    size: 112,
    finish: 'gloss',
    positionClass: 'bottom-[11%] left-4 sm:left-10 md:top-[71%] md:bottom-auto md:left-[7%] lg:left-[10%] xl:left-[12%]',
    rotate: -7,
    peelAngle: -26,
    scrollRotateDelta: -10,
    burstX: 95,
    scrollIn: [0.07, 0.19],
    scrollOut: [0.87, 0.98],
    parallaxY: [120, -110],
    maxOpacity: 1,
    floatDuration: 4.5,
    floatDelay: 0.3,
    shineDelay: 2.4,
  },
  {
    id: 'perplexity',
    alt: 'Perplexity sticker',
    src: 'assets/stickers/perplexity.png',
    layer: 'front',
    size: 114,
    finish: 'holo',
    positionClass: 'bottom-[11%] right-4 sm:right-10 md:top-[72%] md:bottom-auto md:right-[7%] lg:right-[10%] xl:right-[12%]',
    rotate: 7,
    peelAngle: 26,
    scrollRotateDelta: 12,
    burstX: -95,
    scrollIn: [0.09, 0.22],
    scrollOut: [0.88, 0.98],
    parallaxY: [115, -120],
    maxOpacity: 1,
    floatDuration: 4.7,
    floatDelay: 0.7,
    shineDelay: 1.4,
  },

  // ── Background Depth Stickers (z-[7], behind portrait silhouette) ──────
  {
    id: 'deepseek',
    alt: 'DeepSeek sticker',
    src: 'assets/stickers/deepseek.png',
    layer: 'back',
    size: 122,
    finish: 'gloss',
    positionClass: 'hidden sm:block sm:top-[21%] sm:left-[19%] md:left-[20%] lg:left-[22%]',
    rotate: -14,
    peelAngle: -20,
    scrollRotateDelta: -8,
    burstX: 75,
    scrollIn: [0.04, 0.15],
    scrollOut: [0.81, 0.94],
    parallaxY: [80, -90],
    maxOpacity: 0.88,
    floatDuration: 5.5,
    floatDelay: 0.45,
    shineDelay: 2.1,
  },
  {
    id: 'huggingface',
    alt: 'Hugging Face sticker',
    src: 'assets/stickers/huggingface.png',
    layer: 'back',
    size: 120,
    finish: 'holo',
    positionClass: 'hidden sm:block sm:top-[20%] sm:right-[19%] md:right-[20%] lg:right-[22%]',
    rotate: 13,
    peelAngle: 20,
    scrollRotateDelta: 9,
    burstX: -75,
    scrollIn: [0.05, 0.17],
    scrollOut: [0.82, 0.95],
    parallaxY: [85, -95],
    maxOpacity: 0.88,
    floatDuration: 5.3,
    floatDelay: 0.1,
    shineDelay: 2.9,
  },
];

function ScrollStickerItem({
  sticker,
  scrollYProgress,
}: {
  sticker: StickerConfig;
  scrollYProgress: MotionValue<number>;
}) {
  const [inStart, inEnd] = sticker.scrollIn;
  const [outStart, outEnd] = sticker.scrollOut;

  const opacity = useTransform(
    scrollYProgress,
    [0, inStart, inEnd, outStart, outEnd],
    [0, 0, sticker.maxOpacity, sticker.maxOpacity, 0]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, inStart, inEnd, outStart, outEnd],
    [0.3, 0.42, 1.05, 1, 0.78]
  );

  const burstX = useTransform(
    scrollYProgress,
    [inStart, inEnd, outEnd],
    [sticker.burstX, 0, sticker.burstX * -0.22]
  );

  const scrollY = useTransform(scrollYProgress, [inStart, outEnd], sticker.parallaxY);

  const scrollRotate = useTransform(
    scrollYProgress,
    [inStart, outEnd],
    [-sticker.scrollRotateDelta * 0.5, sticker.scrollRotateDelta]
  );

  const pointerEvents = useTransform(opacity, (v): 'auto' | 'none' =>
    sticker.layer === 'front' && v > 0.15 ? 'auto' : 'none'
  );

  return (
    <motion.div
      className={`absolute ${sticker.positionClass}`}
      style={{
        opacity,
        scale,
        x: burstX,
        y: scrollY,
        rotate: scrollRotate,
        pointerEvents,
      }}
    >
      <div className="scale-[0.72] sm:scale-[0.88] lg:scale-100 origin-center">
        {/* Perpetual floating wave + gentle tilt */}
        <motion.div
          animate={{
            y: [0, -16, 0],
            rotate: [-3, 3, -3],
          }}
          transition={{
            repeat: Infinity,
            duration: sticker.floatDuration,
            delay: sticker.floatDelay,
            ease: 'easeInOut',
          }}
        >
          <StickerPeel
            imageSrc={`${import.meta.env.BASE_URL}${sticker.src}`}
            alt={sticker.alt}
            width={sticker.size}
            rotate={sticker.rotate}
            peelAngle={sticker.peelAngle}
            peelBackActivePct={sticker.layer === 'front' ? 44 : 0}
            finish={sticker.finish}
            shineDelay={sticker.shineDelay}
            draggable={sticker.layer === 'front'}
            interactive={sticker.layer === 'front'}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function HeroStickers({
  scrollYProgress,
  layer = 'front',
}: HeroStickersProps) {
  const layerStickers = stickers.filter((s) => s.layer === layer);

  return (
    <div
      className={`absolute inset-0 ${
        layer === 'back' ? 'z-[7]' : 'z-[15]'
      } pointer-events-none overflow-hidden`}
      aria-hidden="true"
    >
      {layerStickers.map((sticker) => (
        <ScrollStickerItem
          key={sticker.id}
          sticker={sticker}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </div>
  );
}
