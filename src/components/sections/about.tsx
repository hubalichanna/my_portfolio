"use client";

import { GraduationCap, Trophy, Sparkles } from "lucide-react";
import { about } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { GlassCard } from "@/components/shared/glass-card";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          label="About Me"
          title="Crafting Digital Excellence"
          description="Passionate about building products that make a difference"
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <RevealOnScroll>
            <GlassCard className="h-full">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-violet-400" />
                Professional Biography
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {about.bio}
              </p>
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-foreground/80 uppercase tracking-wider">
                  Experience Highlights
                </h4>
                {about.highlights.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 shrink-0" />
                    <p className="text-sm text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </RevealOnScroll>

          <div className="space-y-6">
            <RevealOnScroll delay={0.1}>
              <GlassCard>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-violet-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Education</h3>
                    <p className="text-foreground font-medium">{about.education.degree}</p>
                    <p className="text-sm text-muted-foreground">
                      {about.education.school}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Class of {about.education.year} · CGPA {about.education.cgpa}
                    </p>
                    <p className="text-sm font-medium text-violet-400 mt-2">
                      {about.education.totalYears}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <GlassCard>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-fuchsia-500/10 flex items-center justify-center shrink-0">
                    <Trophy className="w-6 h-6 text-fuchsia-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-4">Achievements</h3>
                    <div className="space-y-3">
                      {about.achievements.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5"
                        >
                          <span className="text-xs font-mono text-violet-400 w-6">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <p className="text-sm text-muted-foreground">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
