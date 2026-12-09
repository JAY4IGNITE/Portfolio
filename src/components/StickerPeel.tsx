import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export type StickerFinish = 'gloss' | 'holo' | 'matte';

export interface StickerPeelProps {
  imageSrc: string;
  alt?: string;
  width?: number;
  rotate?: number;
  peelAngle?: number;
  peelBackActivePct?: number;
  finish?: StickerFinish;
  backColor?: string;
  shineDelay?: number;
  draggable?: boolean;
  interactive?: boolean;
  className?: string;
}

/**
 * Die-cut vinyl StickerPeel component with:
 * - Diagonal corner peel-back on press/drag using clip-path + CSS mask-image backing
 * - Perpetual masked vinyl gloss/holo shimmer sweep
 * - Draggable spring snap-back physics (no hover effects)
 */
export default function StickerPeel({
  imageSrc,
  alt = 'Sticker',
  width = 132,
  rotate = 0,
  peelAngle = -24,
  peelBackActivePct = 44,
  finish = 'gloss',
  backColor = '#e2e8f0',
  shineDelay = 0,
  draggable = true,
  interactive = true,
  className = '',
}: StickerPeelProps) {
  const rawPeel = useMotionValue(0);
  const peelSpring = useSpring(rawPeel, { stiffness: 280, damping: 22 });

  const mainClipPath = useTransform(
    peelSpring,
    (p) => `polygon(-20% ${p}%, 120% ${p}%, 120% 120%, -20% 120%)`
  );
  const flapClipPath = useTransform(
    peelSpring,
    (p) => `polygon(-20% ${100 - p}%, 120% ${100 - p}%, 120% 120%, -20% 120%)`
  );
  const flapTop = useTransform(peelSpring, (p) => `${2 * p - 100}%`);
  const flapOpacity = useTransform(peelSpring, (p) => (p > 0.5 ? 1 : 0));
  const creaseTop = useTransform(peelSpring, (p) => `${p}%`);
  const creaseOpacity = useTransform(peelSpring, (p) => Math.min(0.55, p * 0.02));

  const maskStyle = {
    maskImage: `url("${imageSrc}")`,
    WebkitMaskImage: `url("${imageSrc}")`,
    maskSize: 'contain',
    WebkitMaskSize: 'contain',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskPosition: 'center',
    WebkitMaskPosition: 'center',
  } as const;

  return (
    <motion.div
      drag={interactive && draggable}
      dragConstraints={{ left: -160, right: 160, top: -160, bottom: 160 }}
      dragElastic={0.24}
      dragSnapToOrigin
      initial={{ rotate }}
      animate={{ rotate }}
      whileTap={interactive ? { scale: 0.96 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onTapStart={() => {
        if (interactive) rawPeel.set(peelBackActivePct);
      }}
      onTap={() => {
        if (interactive) rawPeel.set(0);
      }}
      onTapCancel={() => {
        if (interactive) rawPeel.set(0);
      }}
      className={`relative inline-block select-none ${
        interactive
          ? draggable
            ? 'cursor-grab active:cursor-grabbing'
            : 'cursor-pointer'
          : 'pointer-events-none'
      } ${className}`}
      style={{
        width,
        height: width,
        filter:
          'drop-shadow(0 14px 24px rgba(0, 0, 0, 0.72)) drop-shadow(0 0 10px rgba(255, 255, 255, 0.1))',
      }}
    >
      {/* Angled peel coordinate frame */}
      <div
        className="relative w-full h-full pointer-events-none"
        style={{ transform: `rotate(${peelAngle}deg)` }}
      >
        {/* Main die-cut sticker + masked vinyl shine */}
        <motion.div
          className="relative w-full h-full pointer-events-none"
          style={{ clipPath: mainClipPath }}
        >
          <div
            className="relative w-full h-full"
            style={{ transform: `rotate(${-peelAngle}deg)` }}
          >
            <img
              src={imageSrc}
              alt={alt}
              draggable={false}
              className="w-full h-full object-contain pointer-events-none select-none"
            />

            {/* Masked shine container — strictly hugs die-cut sticker contour */}
            {finish !== 'matte' && (
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none overflow-hidden"
                style={maskStyle}
              >
                {/* Perpetual ambient vinyl light sweep */}
                <motion.div
                  className="absolute -inset-y-6 w-[55%] pointer-events-none"
                  style={{
                    background:
                      finish === 'holo'
                        ? 'linear-gradient(110deg, transparent 0%, rgba(255,115,210,0.45) 30%, rgba(255,255,255,0.85) 50%, rgba(56,189,248,0.45) 70%, transparent 100%)'
                        : 'linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.22) 35%, rgba(255,255,255,0.72) 50%, rgba(255,255,255,0.22) 65%, transparent 100%)',
                    transform: 'skewX(-22deg)',
                    mixBlendMode: 'screen',
                  }}
                  animate={{ x: ['-160%', '280%'] }}
                  transition={{
                    repeat: Infinity,
                    repeatDelay: 2.8,
                    duration: 1.5,
                    delay: shineDelay,
                    ease: 'easeInOut',
                  }}
                />

                {/* Subtle static holographic foil tint */}
                {finish === 'holo' && (
                  <div
                    className="absolute inset-0 pointer-events-none opacity-[0.16]"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(244,114,182,0.38) 0%, rgba(167,139,250,0.35) 35%, rgba(56,189,248,0.38) 70%, rgba(250,204,21,0.35) 100%)',
                      mixBlendMode: 'color-dodge',
                    }}
                  />
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* Soft shadow crease along the diagonal peel hinge */}
        {interactive && (
          <motion.div
            aria-hidden="true"
            className="absolute -left-4 -right-4 h-6 pointer-events-none"
            style={{
              top: creaseTop,
              opacity: creaseOpacity,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, transparent 100%)',
            }}
          />
        )}

        {/* Curled vinyl paper backing masked cleanly to flipped sticker silhouette */}
        {interactive && (
          <motion.div
            aria-hidden="true"
            className="absolute left-0 w-full h-full pointer-events-none"
            style={{
              top: flapTop,
              clipPath: flapClipPath,
              opacity: flapOpacity,
              transform: 'scaleY(-1)',
              filter: 'drop-shadow(0 6px 12px rgba(0, 0, 0, 0.55))',
            }}
          >
            <div
              className="w-full h-full"
              style={{
                transform: `rotate(${-peelAngle}deg)`,
                background: `linear-gradient(180deg, #94a3b8 0%, ${backColor} 32%, #ffffff 78%, #cbd5e1 100%)`,
                ...maskStyle,
              }}
            />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
