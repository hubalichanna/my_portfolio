"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.3 }}
      className={cn(
        "glass-card rounded-2xl p-6 transition-all duration-300",
        hover && "hover:border-white/15 hover:shadow-violet-500/5",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
