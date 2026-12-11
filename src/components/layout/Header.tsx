"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button, Separator } from "@/components/ui";
import { MenuIcon, XIcon, SunIcon, MoonIcon, GithubIcon, LinkedinIcon, TwitterIcon, GlobeIcon, ArrowRightIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialDark = savedTheme ? savedTheme === "dark" : prefersDark;
    setIsDark(initialDark);
    document.documentElement.classList.toggle("dark", initialDark);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted]);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem("theme", newDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", newDark);
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  if (!mounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-sticky h-16 bg-surface/80 backdrop-blur-md border-b border-border dark:bg-surface/80 dark:border-border">
        <div className="mx-auto flex h-full max-w-[80rem] items-center justify-between px-4 sm:px-6 lg:px-8" />
      </header>
    );
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-sticky h-16 transition-all duration-300",
        isScrolled
          ? "bg-surface/95 backdrop-blur-md border-b border-border shadow-elevation-1 dark:bg-surface/95 dark:border-border"
          : "bg-surface/80 backdrop-blur-md border-b border-transparent dark:bg-surface/80"
      )}
    >
      <nav className="mx-auto flex h-full max-w-[80rem] items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link
          href="#home"
          className="flex items-center gap-2 text-heading-sm font-extrabold text-on-surface hover:opacity-80 transition-opacity"
          aria-label="Gokul M R - Home"
        >
          <span className="text-primary-600 dark:text-primary-400">GM</span>
          <span className="hidden sm:block">Gokul M R</span>
        </Link>

        <div className="hidden md:flex md:items-center md:gap-8">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className="text-label-md font-medium text-on-surface-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors relative py-1"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 right-0 h-px bg-primary-500 scale-x-0 origin-center transition-transform duration-300 hover:scale-x-100" aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex sm:items-center sm:gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              aria-label="Twitter"
            >
              <TwitterIcon size={20} />
            </a>
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-on-surface-muted hover:text-on-surface hover:bg-surface-highlight dark:hover:bg-surface-highlight transition-colors"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <SunIcon size={20} /> : <MoonIcon size={20} />}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-on-surface-muted hover:text-on-surface hover:bg-surface-highlight dark:hover:bg-surface-highlight transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-surface dark:border-border dark:bg-surface animate-slide-down">
          <div className="px-4 py-4 space-y-4">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="Twitter"
              >
                <TwitterIcon size={20} />
              </a>
            </div>
            <Separator />
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="w-full text-left px-3 py-2 text-body-md font-medium text-on-surface-muted hover:text-primary-600 dark:hover:text-primary-400 rounded-lg hover:bg-surface-highlight dark:hover:bg-surface-highlight transition-colors"
              >
                {item.name}
              </button>
            ))}
            <Separator />
            <Button
              variant="primary"
              className="w-full"
              onClick={() => scrollToSection("#contact")}
            >
              Get In Touch
              <ArrowRightIcon size={18} />
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}