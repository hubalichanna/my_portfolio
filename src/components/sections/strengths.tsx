"use client";

import {
  Zap,
  Wrench,
  Lightbulb,
  Users,
  MessageCircle,
  BookOpen,
  LucideIcon,
} from "lucide-react";
import { strengths } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { GlassCard } from "@/components/shared/glass-card";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Wrench,
  Lightbulb,
  Users,
  MessageCircle,
  BookOpen,
};

export function StrengthsSection() {
  return (
    <section id="strengths" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          label="Strengths"
          title="Professional Strengths"
          description="Core qualities that define my approach to work and learning"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {strengths.map((strength, i) => {
            const Icon = iconMap[strength.icon] || Zap;
            return (
              <RevealOnScroll key={strength.title} delay={i * 0.1}>
                <GlassCard className="group h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-violet-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-violet-400 transition-colors">
                    {strength.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {strength.description}
                  </p>
                </GlassCard>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
