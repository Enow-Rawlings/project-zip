import { motion } from "framer-motion";

interface Orb {
  id: number;
  size: number;
  initialX: number;
  initialY: number;
  duration: number;
  delay: number;
}

const orbs: Orb[] = [
  { id: 1, size: 180, initialX: 80, initialY: 10, duration: 20, delay: 0 },
  { id: 2, size: 120, initialX: 20, initialY: 70, duration: 25, delay: 2 },
  { id: 3, size: 200, initialX: 60, initialY: 50, duration: 18, delay: 1 },
  { id: 4, size: 100, initialX: 10, initialY: 30, duration: 22, delay: 3 },
  { id: 5, size: 150, initialX: 90, initialY: 80, duration: 24, delay: 1.5 },
  { id: 6, size: 80, initialX: 40, initialY: 20, duration: 19, delay: 2.5 },
];

export function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "linear-gradient(135deg, #8b5cf6 0%, #a855f7 25%, #d946ef 50%, #ec4899 75%, #f43f5e 100%)",
            "linear-gradient(135deg, #7c3aed 0%, #9333ea 25%, #c026d3 50%, #db2777 75%, #e11d48 100%)",
            "linear-gradient(135deg, #6d28d9 0%, #7e22ce 25%, #a21caf 50%, #be185d 75%, #be123c 100%)",
            "linear-gradient(135deg, #8b5cf6 0%, #a855f7 25%, #d946ef 50%, #ec4899 75%, #f43f5e 100%)",
          ],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      {/* Floating orbs */}
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orb.initialX}%`,
            top: `${orb.initialY}%`,
            background: "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.05))",
            filter: "blur(2px)",
          }}
          animate={{
            x: [0, 30, -20, 40, -30, 0],
            y: [0, -40, 20, -30, 40, 0],
            scale: [1, 1.1, 0.95, 1.15, 0.9, 1],
            opacity: [0.3, 0.5, 0.25, 0.45, 0.35, 0.3],
          }}
          transition={{
            duration: orb.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: orb.delay,
          }}
        />
      ))}

      {/* Pulsing glow effects */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.2, 0.4],
        }}
        transition={{
          duration: 6,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Sparkle particles */}
      {[1, 2, 3, 4, 5, 6, 7, 8].map((sparkleId, i) => (
        <motion.div
          key={`sparkle-particle-${sparkleId}`}
          className="absolute w-2 h-2 bg-white/40 rounded-full"
          style={{
            left: `${15 + i * 10}%`,
            top: `${20 + (i % 4) * 20}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  );
}
