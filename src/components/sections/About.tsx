"use client";

import { useEffect, useState } from "react";
import { Section, SectionHeader, Card, Badge, Text, Heading } from "@/components/ui";
import { CodeIcon, DatabaseIcon, TerminalIcon, LayoutIcon, RocketIcon, SparklesIcon, AwardIcon, GraduationCapIcon, BriefcaseIcon, UserIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

interface AboutProps {
  name: string;
  bio: string;
  skills: Array<{ category: string; items: string[] }>;
  experience: Array<{
    role: string;
    company: string;
    period: string;
    description: string;
    technologies: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    period: string;
    description?: string;
  }>;
  stats: Array<{ label: string; value: string; icon: "briefcase" | "code" | "layout" | "user" }>;
}

const statIconMap = {
  briefcase: BriefcaseIcon,
  code: CodeIcon,
  layout: LayoutIcon,
  user: UserIcon,
};

export function About({
  name,
  bio,
  skills,
  experience,
  education,
  stats,
}: AboutProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    const element = document.getElementById("about");
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const skillIcons: Record<string, React.ComponentType<{ size?: number; className?: string; weight?: "thin" | "light" | "regular" | "medium" | "bold" | "fill" }>> = {
    Frontend: CodeIcon,
    Backend: DatabaseIcon,
    DevOps: TerminalIcon,
    Design: LayoutIcon,
    Mobile: RocketIcon,
    Other: SparklesIcon,
  };

  return (
    <Section id="about" variant="muted" size="xl">
      <SectionHeader
        title="About Me"
        description="Get to know me better — my journey, skills, and what drives me as a developer."
        align="center"
      />

      <div className={cn("space-y-16 lg:space-y-20", isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8 transition-all duration-700")}>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card variant="elevated" padding="lg">
              <Heading as="h3" size="xl" weight="semibold" className="mb-4">
                Introduction
              </Heading>
              <Text size="lg" color="muted" className="leading-relaxed">
                {bio}
              </Text>
            </Card>

            <Card variant="elevated" padding="lg">
              <Heading as="h3" size="xl" weight="semibold" className="mb-4">
                Core Values
              </Heading>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: "Clean Code", description: "Writing maintainable, scalable solutions" },
                  { label: "User First", description: "Building intuitive, accessible experiences" },
                  { label: "Continuous Learning", description: "Staying curious, embracing new technologies" },
                  { label: "Open Source", description: "Contributing back to the community" },
                ].map((value, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-surface-highlight dark:bg-surface-highlight">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                      <SparklesIcon size={20} className="text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <p className="font-medium text-on-surface">{value.label}</p>
                      <p className="text-body-sm text-on-surface-muted">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card variant="elevated" padding="lg">
              <Heading as="h3" size="xl" weight="semibold" className="mb-4 flex items-center gap-2">
                <UserIcon size={24} className="text-primary-600 dark:text-primary-400" />
                Quick Facts
              </Heading>
              <dl className="space-y-4">
                {stats.map((stat, index) => {
                  const Icon = statIconMap[stat.icon];
                  return (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-border dark:border-border last:border-0">
                      <dt className="flex items-center gap-3 text-on-surface-muted">
                        <Icon size={20} className="text-primary-600 dark:text-primary-400" />
                        {stat.label}
                      </dt>
                      <dd className="font-bold text-heading-sm text-on-surface">{stat.value}</dd>
                    </div>
                  );
                })}
              </dl>
            </Card>

            <Card variant="elevated" padding="lg">
              <Heading as="h3" size="xl" weight="semibold" className="mb-4 flex items-center gap-2">
                <AwardIcon size={24} className="text-amber-600 dark:text-amber-400" />
                Achievements
              </Heading>
              <ul className="space-y-3">
                {[
                  "AWS Certified Solutions Architect",
                  "Google Cloud Professional Developer",
                  "Top 5% on Stack Overflow",
                  "Open Source Contributor (10+ repos)",
                ].map((achievement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-white dark:bg-surface" />
                    </div>
                    <span className="text-body-sm text-on-surface-muted">{achievement}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        <div>
          <Heading as="h3" size="xl" weight="semibold" className="text-center mb-10">
            Technical Skills
          </Heading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skillIcons[skill.category] || CodeIcon;
              return (
                <Card key={index} variant="outlined" padding="lg" hover className="group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon size={24} className="text-primary-600 dark:text-primary-400" />
                    </div>
                    <Heading as="h4" size="lg" weight="semibold">{skill.category}</Heading>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, i) => (
                      <Badge key={i} variant="outline" size="sm">{item}</Badge>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        <div>
          <Heading as="h3" size="xl" weight="semibold" className="text-center mb-10">
            Experience
          </Heading>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border dark:bg-border" aria-hidden="true" />
            {experience.map((job, index) => (
              <div key={index} className="relative pb-12 last:pb-0">
                <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-primary-500 border-4 border-surface dark:border-surface z-10" aria-hidden="true" />
                <Card variant="elevated" padding="lg" className="ml-10 relative">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <Heading as="h4" size="lg" weight="semibold">{job.role}</Heading>
                      <Text color="primary" weight="medium">{job.company}</Text>
                    </div>
                    <Badge variant="primary" size="sm">{job.period}</Badge>
                  </div>
                  <Text color="muted" className="mb-4">{job.description}</Text>
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech, i) => (
                      <Badge key={i} variant="outline" size="sm">{tech}</Badge>
                    ))}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Heading as="h3" size="xl" weight="semibold" className="text-center mb-10">
            Education
          </Heading>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {education.map((edu, index) => (
              <Card key={index} variant="elevated" padding="lg" className="group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                    <GraduationCapIcon size={24} className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <Heading as="h4" size="lg" weight="semibold">{edu.degree}</Heading>
                    <Text weight="medium" color="primary">{edu.institution}</Text>
                    <Text size="sm" color="muted" className="mt-1">{edu.period}</Text>
                    {edu.description && (
                      <Text size="sm" color="muted" className="mt-2">{edu.description}</Text>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}