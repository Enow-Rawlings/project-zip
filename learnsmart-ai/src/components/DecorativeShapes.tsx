import { motion } from "framer-motion";

export function DecorativeShapes() {
  return (
    <>
      {/* Decorative diamond shapes */}
      <motion.div
        className="absolute bottom-32 left-24 w-24 h-24 rotate-45 border border-white/20 rounded-xl backdrop-blur-sm bg-white/5"
        animate={{
          rotate: [45, 50, 45],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 left-32 w-32 h-32 rotate-45 border border-white/15 rounded-xl backdrop-blur-sm bg-white/5"
        animate={{
          rotate: [45, 40, 45],
          y: [0, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Additional decorative dots */}
      <motion.div
        className="absolute top-1/4 left-16 w-3 h-3 rounded-full bg-white/30"
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.div
        className="absolute top-1/3 right-24 w-2 h-2 rounded-full bg-white/40"
        animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-1/4 right-16 w-4 h-4 rounded-full bg-white/20"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
      />
    </>
  );
}
