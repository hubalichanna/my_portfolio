"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Download, ArrowRight, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social-icons";
import { siteConfig, stats, techIcons } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { scrollToSection } from "@/lib/utils";

function AnimatedCounter({
  value,
  suffix,
  decimals = 0,
}: {
  value: number;
  suffix: string;
  decimals?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
}

const floatingTech = [
  { name: "TCP/IP", icon: "🌐", x: "10%", y: "20%", delay: 0 },
  { name: "CCNA", icon: "🔷", x: "85%", y: "15%", delay: 0.5 },
  { name: "VLAN", icon: "VLAN", x: "5%", y: "70%", delay: 1 },
  { name: "IoT", icon: "📡", x: "90%", y: "60%", delay: 1.5 },
];

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {floatingTech.map((tech) => (
        <motion.div
          key={tech.name}
          className="absolute hidden lg:flex items-center justify-center w-12 h-12 rounded-xl glass text-xs font-mono font-bold z-10"
          style={{ left: tech.x, top: tech.y }}
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 4 + tech.delay,
            repeat: Infinity,
            ease: "easeInOut",
            delay: tech.delay,
          }}
        >
          {tech.icon}
        </motion.div>
      ))}

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-4 sm:mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs sm:text-sm text-muted-foreground">
                  Open to Network Engineer & IT Support roles
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-3 sm:mb-4">
                <span className="gradient-text">{siteConfig.name}</span>
              </h1>

              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-foreground/80 mb-4 sm:mb-6">
                {siteConfig.role}
              </h2>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6 sm:mb-8 max-w-xl">
                {siteConfig.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-6 sm:mb-8">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-violet-400 shrink-0" />
                  {siteConfig.location}
                </div>
                <div className="flex gap-2">
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                    aria-label="GitHub"
                  >
                    <GitHubIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <a href={siteConfig.resumeUrl} download="Hub-Ali-Channa-Resume.png" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto group">
                    <Download className="w-4 h-4" />
                    Download Resume
                  </Button>
                </a>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection("projects")}
                  className="w-full sm:w-auto group"
                >
                  View Projects
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="glass"
                  onClick={() => scrollToSection("contact")}
                  className="w-full sm:w-auto"
                >
                  <Mail className="w-4 h-4" />
                  Contact Me
                </Button>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 to-fuchsia-600/30 rounded-full blur-3xl scale-110" />
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl">
                <Image
                  src={siteConfig.profileImage}
                  alt={siteConfig.name}
                  fill
                  sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="absolute -bottom-2 -right-2 md:bottom-4 md:-right-4 glass-card px-3 sm:px-4 py-2 rounded-xl">
                <p className="text-xs sm:text-sm font-medium">16 Years</p>
                <p className="text-xs text-muted-foreground">Education</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-16 md:mt-24"
        >
          {stats.map((stat) => (
            <GlassCard key={stat.label} className="text-center py-4 sm:py-6">
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-1">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
            </GlassCard>
          ))}
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-8 sm:mt-12">
          {techIcons.map((tech) => (
            <span
              key={tech}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-medium glass border border-white/5"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
