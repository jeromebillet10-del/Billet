import { motion, useTransform, type MotionValue } from "framer-motion";

type Props = {
  progress: MotionValue<number>;
  className?: string;
};

/**
 * Layered mountain ridgelines. Each layer drifts at a different rate as
 * `progress` (0-1, typically scroll progress) changes, producing a parallax
 * "mountains breathing" effect behind the hero content.
 */
export default function Mountains({ progress, className = "" }: Props) {
  const yBack = useTransform(progress, [0, 1], [0, -30]);
  const yMid = useTransform(progress, [0, 1], [0, -70]);
  const yFront = useTransform(progress, [0, 1], [0, -120]);
  const yFog = useTransform(progress, [0, 1], [0, 40]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <motion.svg
        style={{ y: yBack }}
        className="absolute bottom-0 left-0 w-full h-[62%] md:h-[70%]"
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
      >
        <path
          d="M0 340 L120 260 L230 320 L360 180 L480 300 L620 140 L760 300 L860 220 L1000 320 L1140 200 L1280 300 L1440 240 L1440 500 L0 500 Z"
          fill="var(--color-stone-light)"
          opacity="0.55"
        />
      </motion.svg>

      <motion.svg
        style={{ y: yMid }}
        className="absolute bottom-0 left-0 w-full h-[48%] md:h-[56%]"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <path
          d="M0 300 L160 180 L260 260 L400 100 L520 240 L660 60 L780 220 L900 120 L1040 260 L1180 140 L1320 240 L1440 160 L1440 400 L0 400 Z"
          fill="var(--color-sage-light)"
          opacity="0.65"
        />
      </motion.svg>

      <motion.svg
        style={{ y: yFront }}
        className="absolute bottom-0 left-0 w-full h-[36%] md:h-[42%]"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
      >
        <path
          d="M0 240 L140 120 L240 190 L380 40 L500 170 L640 20 L760 160 L880 70 L1000 190 L1160 90 L1300 180 L1440 110 L1440 300 L0 300 Z"
          fill="var(--color-sage-dark)"
        />
      </motion.svg>

      <motion.div
        style={{ y: yFog }}
        className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-(--color-cream) via-(--color-cream)/70 to-transparent"
      />
    </div>
  );
}
