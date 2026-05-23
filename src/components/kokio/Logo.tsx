import { motion } from "framer-motion";

interface Props { size?: "sm" | "md" | "lg"; }
export function Logo({ size = "md" }: Props) {
  const sizes = { sm: "text-2xl", md: "text-4xl", lg: "text-6xl md:text-8xl" } as const;
  return (
    <div className="inline-flex items-center gap-1 select-none">
      <span className="text-pink-glow text-xs">✦</span>
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className={`font-display ${sizes[size]} text-neon animate-flicker leading-none`}
      >
        KOKIO
      </motion.span>
      <span className="text-pink-glow text-xs">✦</span>
    </div>
  );
}
