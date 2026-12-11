"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui";
import { ArrowRightIcon, GithubIcon, LinkedinIcon, TwitterIcon, SparklesIcon, CodeIcon, RocketIcon, TerminalIcon, DatabaseIcon, LayoutIcon, CheckIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

interface HeroProps {
  name: string;
  title: string;
  description: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  socialLinks?: Array<{ name: string; href: string; icon: "github" | "linkedin" | "twitter" }>;
}

const socialIconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
};

// Code editor mockup data
const codeLines = [
  { line: 1, code: 'const developer = {', highlight: false },
  { line: 2, code: '  name: "Gokul M R",', highlight: false },
  { line: 3, code: '  role: "Full-Stack Developer",', highlight: false },
  { line: 4, code: '  stack: [', highlight: false },
  { line: 5, code: '    "React", "Next.js", "TypeScript",', highlight: true },
  { line: 6, code: '    "Node.js", "PostgreSQL", "AWS"', highlight: true },
  { line: 7, code: '  ],', highlight: false },
  { line: 8, code: '  build: () => "🚀 Amazing Products"', highlight: true },
  { line: 9, code: '};', highlight: false },
  { line: 10, code: '', highlight: false },
  { line: 11, code: 'developer.build(); // 🚀', highlight: true },
];

const terminalLines = [
  { prefix: '~/portfolio', command: 'npm run dev', output: '▲ Next.js 16.5.1 ready on localhost:3000' },
  { prefix: '~/portfolio', command: 'git status', output: 'On branch main\nYour branch is up to date.' },
  { prefix: '~/portfolio', command: 'docker build -t portfolio .', output: 'Successfully built abc123def' },
];

export function Hero({
  name,
  title,
  description,
  primaryCTA,
  secondaryCTA,
  socialLinks = [],
}: HeroProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'code' | 'terminal'>('code');
  const setTab = (tab: 'code' | 'terminal') => setActiveTab(tab);
  const [typedLines, setTypedLines] = useState<number[]>([]);
  const typingRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  // Typing animation for code editor
  useEffect(() => {
    if (activeTab !== 'code') return;
    
    const lines = codeLines.map((_, i) => i);
    let currentIndex = 0;
    
    typingRef.current = window.setInterval(() => {
      if (currentIndex < lines.length) {
        setTypedLines(prev => [...prev, currentIndex]);
        currentIndex++;
      } else {
        if (typingRef.current) clearInterval(typingRef.current);
      }
    }, 120);

    return () => {
      if (typingRef.current) clearInterval(typingRef.current);
    };
  }, [activeTab]);

  // Floating animation for decorative elements
  const [floatOffset, setFloatOffset] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setFloatOffset(prev => prev + 0.02);
    }, 50);
    return () => clearInterval(id);
  }, []);

  if (!mounted) {
    return (
      <section id="home" className="relative min-h-screen flex items-center justify-center bg-surface overflow-hidden" aria-labelledby="hero-heading">
        <div className="mx-auto max-w-[80rem] px-4 sm:px-6 lg:px-8 py-20" />
      </section>
    );
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-surface overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-100/50 via-transparent to-emerald-100/50 dark:from-primary-900/20 dark:via-transparent dark:to-emerald-900/20" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center bg-no-repeat opacity-5" aria-hidden="true" />
      
      {/* Floating decorative orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary-500/10 blur-3xl animate-pulse-slow" style={{ transform: `translateY(${Math.sin(floatOffset) * 20}px)` }} aria-hidden="true" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl animate-pulse-slow" style={{ transform: `translateY(${Math.cos(floatOffset) * 15}px)` }} aria-hidden="true" />
      <div className="absolute top-1/2 left-5 w-48 h-48 rounded-full bg-amber-500/10 blur-3xl" style={{ transform: `translateY(${Math.sin(floatOffset + 1) * 10}px)` }} aria-hidden="true" />

      <div className="relative mx-auto max-w-[80rem] px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className={cn("text-center lg:text-left", isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8 transition-all duration-700")}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-label-md font-medium mb-6 dark:bg-primary-900/30 dark:text-primary-300 animate-fade-in-up stagger-1">
              <SparklesIcon size={16} />
              <span>Full-Stack Developer</span>
            </div>

            {/* Name */}
            <h1
              id="hero-heading"
              className="text-display-md font-extrabold tracking-tighter text-on-surface leading-tight animate-fade-in-up stagger-2"
            >
              Hi, I&apos;m <span className="text-primary-600 dark:text-primary-400">{name}</span>
            </h1>

            {/* Title */}
            <p className="mt-6 text-heading-md font-medium text-on-surface-muted animate-fade-in-up stagger-3">
              {title}
            </p>

            {/* Description */}
            <p className="mt-6 text-body-lg text-on-surface-muted leading-relaxed max-w-xl mx-auto lg:mx-0 animate-fade-in-up stagger-4">
              {description}
            </p>

            {/* Stats bar */}
            <div className="mt-10 grid grid-cols-3 gap-6 animate-fade-in-up stagger-5">
              {[
                { value: "5+", label: "Years Experience" },
                { value: "50+", label: "Projects" },
                { value: "20+", label: "Technologies" },
              ].map((stat, i) => (
                <div key={i} className="text-center p-4 rounded-2xl bg-surface-secondary/50 dark:bg-surface-highlight/50 border border-border/50 dark:border-border/50 backdrop-blur-sm">
                  <div className="text-display-xs font-extrabold text-on-surface text-gradient">{stat.value}</div>
                  <div className="text-body-sm text-on-surface-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in-up stagger-6">
              <Button
                size="lg"
                asChild
                rightIcon={<ArrowRightIcon size={20} />}
                className="group"
              >
                <a href={primaryCTA.href}>{primaryCTA.label}</a>
              </Button>
              {secondaryCTA && (
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="group"
                >
                  <a href={secondaryCTA.href}>{secondaryCTA.label}</a>
                  <ArrowRightIcon size={20} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              )}
            </div>

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 animate-fade-in-up stagger-7">
                <span className="text-body-sm text-on-surface-muted hidden sm:block">Connect:</span>
                <div className="flex items-center gap-4">
                  {socialLinks.map((link) => {
                    const Icon = socialIconMap[link.icon];
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl text-on-surface-muted hover:text-primary-600 hover:bg-surface-highlight dark:hover:bg-surface-highlight transition-all duration-200 group border border-border/50 dark:border-border/50"
                        aria-label={link.name}
                      >
                        <Icon size={20} className="group-hover:scale-110 transition-transform" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Visual - Code Editor Mockup */}
          <div className="relative" aria-hidden="true">
            <div className="relative max-w-lg mx-auto">
              {/* Tab Bar */}
              <div className="flex items-center gap-1 p-1 rounded-t-3xl bg-surface-secondary/80 dark:bg-surface-highlight/80 backdrop-blur-xl border border-border/50 dark:border-border/50 border-b-0">
                {([
                  { id: 'code', label: 'portfolio.ts', icon: CodeIcon },
                  { id: 'terminal', label: 'terminal', icon: TerminalIcon },
                ] as const).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-2xl text-label-md font-medium transition-all duration-200",
                      activeTab === tab.id
                        ? "bg-surface text-on-surface shadow-elevation-2"
                        : "text-on-surface-muted hover:text-on-surface hover:bg-surface/50"
                    )}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                  >
                    <tab.icon size={14} />
                    <span>{tab.label}</span>
                    {activeTab === tab.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                    )}
                  </button>
                ))}
              </div>

              {/* Code Editor / Terminal Content */}
              <div className="relative rounded-b-3xl bg-surface border border-border/50 dark:border-border/50 overflow-hidden shadow-elevation-5">
                {/* Window controls */}
                <div className="flex items-center gap-2 p-4 border-b border-border/50 dark:border-border/50">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <div className="flex-1 text-center text-body-xs text-on-surface-muted font-mono">
                    {activeTab === 'code' ? 'portfolio.ts' : 'zsh'}
                  </div>
                </div>

                {/* Editor Content */}
                <div className="p-6 font-mono text-body-sm leading-relaxed overflow-x-auto">
                  {activeTab === 'code' ? (
                    // Code Editor View
                    <div className="grid grid-cols-[auto_1fr] gap-4">
                      {/* Line numbers */}
                      <div className="text-on-surface-muted/50 select-none text-right pr-4">
                        {codeLines.map((_, i) => (
                          <div key={i} className="h-5" style={{ opacity: typedLines.includes(i) ? 1 : 0.3 }}>
                            {i + 1}
                          </div>
                        ))}
                      </div>
                      
                      {/* Code */}
                      <div>
                        {codeLines.map((line, i) => (
                          <div
                            key={i}
                            className={cn(
                              "h-5 transition-all duration-300",
                              typedLines.includes(i) ? "opacity-100" : "opacity-0 translate-x-4"
                            )}
                          >
                            <span className="text-primary-500">{line.code.includes('const') || line.code.includes('name') || line.code.includes('role') || line.code.includes('stack') || line.code.includes('build') ? '' : ''}</span>
                            <span className={cn(
                              "font-medium",
                              line.highlight ? "text-primary-600 dark:text-primary-400" : "text-on-surface"
                            )}>
                              {line.code.replace(/("([^"]*)")/g, '<span class="text-emerald-600 dark:text-emerald-400">$1</span>')
                                        .replace(/(const|let|return|=>)/g, '<span class="text-rose-600 dark:text-rose-400">$1</span>')
                                        .replace(/(\/\/.*$)/g, '<span class="text-on-surface-muted">$1</span>')}
                            </span>
                          </div>
                        ))}
                        
                        {/* Cursor */}
                        {typedLines.length === codeLines.length && (
                          <div className="h-5 flex items-center">
                            <span className="text-on-surface"> </span>
                            <span className="w-1.5 h-5 bg-primary-500 animate-pulse ml-1" />
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    // Terminal View
                    <div className="space-y-3">
                      {terminalLines.map((line, i) => (
                        <div key={i} className="opacity-0 animate-fade-in-up" style={{ animationDelay: `${i * 150 + 300}ms` }}>
                          <div className="flex items-baseline gap-3 text-body-sm">
                            <span className="text-on-surface-muted font-mono">{line.prefix}</span>
                            <span className="text-primary-600 dark:text-primary-400 font-mono">{'$'}</span>
                            <span className="text-on-surface font-mono">{line.command}</span>
                          </div>
                          <div className="ml-8 text-body-sm text-on-surface-muted/70 font-mono whitespace-pre-wrap mt-1">
                            {line.output}
                          </div>
                        </div>
                      ))}
                      
                      {/* Active prompt */}
                      <div className="flex items-baseline gap-3 text-body-sm mt-2">
                        <span className="text-on-surface-muted font-mono">~/portfolio</span>
                        <span className="text-primary-600 dark:text-primary-400 font-mono">$</span>
                        <span className="text-on-surface font-mono">_</span>
                        <span className="w-1.5 h-5 bg-primary-500 animate-pulse ml-1 inline-block" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Status bar */}
                <div className="flex items-center justify-between px-4 py-2 border-t border-border/50 dark:border-border/50 bg-surface-secondary/50 dark:bg-surface-highlight/50 text-caption text-on-surface-muted">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <CheckIcon size={10} className="text-emerald-500" />
                      TypeScript
                    </span>
                    <span className="flex items-center gap-1">
                      <DatabaseIcon size={10} className="text-primary-500" />
                      UTF-8
                    </span>
                    <span className="flex items-center gap-1">
                      <LayoutIcon size={10} className="text-amber-500" />
                      LF
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>Ln {codeLines.length}</span>
                    <span>Col 1</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating tech badges around the editor */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl bg-primary-500/10 blur-2xl" aria-hidden="true" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl bg-emerald-500/10 blur-2xl" aria-hidden="true" />
            
            {/* Floating skill pills */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 animate-fade-in-up stagger-3" style={{ animationDelay: '1200ms' }}>
              <div className="flex gap-2">
                {['React', 'Next.js', 'TypeScript', 'Node.js', 'AWS'].map((tech, i) => (
                  <div
                    key={tech}
                    className="glass px-3 py-1 rounded-full text-caption font-medium text-on-surface border border-border/50 shadow-elevation-2 animate-fade-in-up"
                    style={{ animationDelay: `${1300 + i * 100}ms` }}
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            {/* Floating indicator dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-primary-500/50 animate-bounce-slow"
                  style={{ animationDelay: `${i * 200}ms` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow" aria-hidden="true">
        <div className="flex flex-col items-center gap-2">
          <svg className="w-6 h-6 text-on-surface-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          <span className="text-caption text-on-surface-muted font-medium">Scroll</span>
        </div>
      </div>
    </section>
  );
}