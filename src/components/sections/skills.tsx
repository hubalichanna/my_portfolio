"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { GlassCard } from "@/components/shared/glass-card";
import { Progress } from "@/components/ui/progress";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { cn } from "@/lib/utils";

const categories = Object.keys(skills) as (keyof typeof skills)[];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] =
    useState<keyof typeof skills>("Networking");

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          label="Skills"
          title="Networking & IT Expertise"
          description="Technologies and tools I use to bring ideas to life"
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === cat
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25"
                  : "glass hover:bg-white/10 text-muted-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto"
        >
          {skills[activeCategory].map((skill, i) => (
            <RevealOnScroll key={skill.name} delay={i * 0.05}>
              <GlassCard className="group">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium group-hover:text-violet-400 transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-sm text-violet-400 font-mono">
                    {skill.level}%
                  </span>
                </div>
                <Progress value={skill.level} className="h-1.5" />
              </GlassCard>
            </RevealOnScroll>
          ))}
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {categories.map((cat, i) => (
            <RevealOnScroll key={cat} delay={i * 0.1}>
              <GlassCard className="text-center py-6">
                <p className="text-2xl font-bold gradient-text mb-1">
                  {skills[cat].length}
                </p>
                <p className="text-sm text-muted-foreground">{cat}</p>
              </GlassCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
