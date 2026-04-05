import { motion } from "framer-motion";

export function Logo() {
  return (
    <motion.div
      className="flex items-center gap-2 mb-12"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative w-8 h-8">
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <polygon
            points="20,2 38,20 20,38 2,20"
            fill="none"
            stroke="url(#gradient1)"
            strokeWidth="2.5"
          />
          <polygon points="20,10 30,20 20,30 10,20" fill="url(#gradient2)" />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a5b4fc" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <span className="text-xl font-semibold text-gray-900 dark:text-white tracking-tight">
        LearnSmart AI
      </span>
    </motion.div>
  );
}
