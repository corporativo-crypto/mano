import { motion } from 'framer-motion';

interface BeakerIconProps {
  progress: number;
  color: string;
  size?: number;
}

export function BeakerIcon({ progress, color, size = 64 }: BeakerIconProps) {
  // Clamp progress between 0 and 100
  const clampedProgress = Math.min(100, Math.max(0, progress));
  
  // Calculate the height of the liquid based on progress
  // The beaker body is roughly from y=20 to y=90 (70 units)
  const liquidHeight = (clampedProgress / 100) * 70;
  const liquidY = 90 - liquidHeight;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-lg"
      >
        {/* Liquid Layer */}
        <mask id={`mask-${liquidY}`}>
           <path
            d="M20 20 L20 90 Q20 95 25 95 L75 95 Q80 95 80 90 L80 20 Z"
            fill="white"
          />
        </mask>

        <motion.rect
          x="0"
          y={liquidY}
          width="100"
          height={liquidHeight}
          fill={color}
          mask={`url(#mask-${liquidY})`}
          initial={{ y: 90, height: 0 }}
          animate={{ y: liquidY, height: liquidHeight }}
          transition={{ duration: 1, type: "spring", bounce: 0.2 }}
        />

        {/* Bubbles (Decoration) */}
        {clampedProgress > 0 && (
          <motion.circle
            cx="40"
            cy={liquidY + 10}
            r="2"
            fill="rgba(255,255,255,0.5)"
            animate={{ y: [0, -20], opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeOut", delay: 0.5 }}
          />
        )}
         {clampedProgress > 30 && (
          <motion.circle
            cx="60"
            cy={liquidY + 20}
            r="3"
            fill="rgba(255,255,255,0.4)"
            animate={{ y: [0, -30], opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeOut", delay: 1.2 }}
          />
        )}

        {/* Glass Container Outline */}
        <path
          d="M20 10 L20 90 Q20 95 25 95 L75 95 Q80 95 80 90 L80 10"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Rim */}
        <path
          d="M15 10 L85 10"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* Measurement Lines */}
        <line x1="25" y1="30" x2="35" y2="30" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
        <line x1="25" y1="50" x2="35" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
        <line x1="25" y1="70" x2="35" y2="70" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      </svg>
    </div>
  );
}
