"use client";

import { Briefcase } from "lucide-react";
import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { GlassCard } from "@/components/shared/glass-card";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          label="Career"
          title="Education & Experience"
          description="Academic journey and volunteer contributions"
        />

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-fuchsia-500/50 to-transparent md:-translate-x-px" />

          {experience.map((job, i) => (
            <RevealOnScroll key={job.title} delay={i * 0.15}>
              <div
                className={`relative flex items-start gap-8 mb-12 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block md:w-1/2" />

                <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 border-4 border-background -translate-x-1/2 mt-6 z-10 shadow-lg shadow-violet-500/30" />

                <div className="ml-16 md:ml-0 md:w-1/2">
                  <GlassCard>
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center shrink-0">
                        <Briefcase className="w-5 h-5 text-violet-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{job.title}</h3>
                        <p className="text-violet-400 text-sm font-medium">
                          {job.company}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3 font-mono">
                      {job.period}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {job.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {job.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
