"use client";

import { useEffect, useState } from "react";
import { Section, SectionHeader, Card, CardContent, CardFooter, Badge, Button, Link, Heading, Text } from "@/components/ui";
import { GithubIcon, ExternalLinkIcon, CodeIcon, LayoutIcon, DatabaseIcon, RocketIcon, TagIcon, ChevronDownIcon, ChevronUpIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image?: string;
  technologies: string[];
  category: string;
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  status: "live" | "development" | "archived";
  year: number;
}

interface ProjectsProps {
  projects: Project[];
  categories: string[];
}

export function Projects({ projects, categories }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(new Set());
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
    const element = document.getElementById("projects");
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedProjects((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const categoryIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
    Web: CodeIcon,
    Mobile: RocketIcon,
    "Full-Stack": LayoutIcon,
    Backend: DatabaseIcon,
    Other: TagIcon,
  };

  return (
    <Section id="projects" size="xl">
      <SectionHeader
        title="Featured Projects"
        description="A collection of projects I've worked on — from side projects to production applications."
        align="center"
        action={
          <Button variant="ghost" size="sm" asChild>
            <a href="#projects" onClick={(e) => e.preventDefault()}>
              View All Projects
              <ExternalLinkIcon size={16} />
            </a>
          </Button>
        }
      />

      <div className={cn("space-y-8 lg:space-y-12", isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8 transition-all duration-700")}>
        <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Project categories">
          <button
            role="tab"
            aria-selected={activeCategory === "All"}
            onClick={() => setActiveCategory("All")}
            className={cn(
              "px-4 py-2 rounded-full text-label-md font-medium transition-all",
              activeCategory === "All"
                ? "bg-primary-600 text-white shadow-elevation-2"
                : "bg-surface text-on-surface hover:bg-surface-highlight dark:bg-surface dark:text-on-surface dark:hover:bg-surface-highlight border border-border dark:border-border"
            )}
          >
            All
          </button>
          {categories.map((category) => {
            const Icon = categoryIcons[category];
            return (
              <button
                key={category}
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-4 py-2 rounded-full text-label-md font-medium transition-all flex items-center gap-2",
                  activeCategory === category
                    ? "bg-primary-600 text-white shadow-elevation-2"
                    : "bg-surface text-on-surface hover:bg-surface-highlight dark:bg-surface dark:text-on-surface dark:hover:bg-surface-highlight border border-border dark:border-border"
                )}
              >
                {Icon && <Icon size={14} />}
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" role="tabpanel" aria-label={`${activeCategory} projects`}>
          {filteredProjects.map((project, index) => {
            const isExpanded = expandedProjects.has(project.id);
            const Icon = categoryIcons[project.category] || CodeIcon;

            return (
              <Card
                key={project.id}
                variant="outlined"
                padding="none"
                hover
                className={cn(
                  "overflow-hidden flex flex-col h-full transition-all duration-300",
                  project.featured && "ring-2 ring-primary-500/50 dark:ring-primary-500/30"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {project.image && (
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {(project.githubUrl || project.liveUrl) && (
                      <div className="absolute bottom-4 left-4 right-4 flex gap-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/90 text-on-surface hover:bg-white backdrop-blur-sm text-body-sm font-medium transition-colors"
                            aria-label={`View ${project.title} on GitHub`}
                          >
                            <GithubIcon size={16} />
                            Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 text-body-sm font-medium transition-colors"
                            aria-label={`View ${project.title} live`}
                          >
                            <ExternalLinkIcon size={16} />
                            Live
                          </a>
                        )}
                      </div>
                    )}
                    <div className="absolute top-4 right-4 flex gap-2">
                      <Badge variant={project.featured ? "primary" : "outline"} size="sm">
                        {project.featured ? "Featured" : project.category}
                      </Badge>
                      <Badge variant="outline" size="sm">
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                )}

                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                      <Icon size={18} className="text-primary-600 dark:text-primary-400" />
                    </div>
                    <Heading as="h3" size="lg" weight="semibold" className="text-on-surface">
                      {project.title}
                    </Heading>
                  </div>

                  <Text color="muted" className="mb-4 line-clamp-3" style={{ maxHeight: isExpanded ? "none" : "4.5rem" }}>
                    {isExpanded && project.longDescription ? project.longDescription : project.description}
                  </Text>

                  {(project.longDescription && project.longDescription !== project.description) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mb-4 self-start"
                      onClick={() => toggleExpand(project.id)}
                    >
                      {isExpanded ? (
                        <>
                          Show Less
                          <ChevronUpIcon size={16} />
                        </>
                      ) : (
                        <>
                          Read More
                          <ChevronDownIcon size={16} />
                        </>
                      )}
                    </Button>
                  )}

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies.slice(0, 6).map((tech, i) => (
                      <Badge key={i} variant="outline" size="sm">{tech}</Badge>
                    ))}
                    {project.technologies.length > 6 && (
                      <Badge variant="ghost" size="sm">+{project.technologies.length - 6} more</Badge>
                    )}
                  </div>
                </CardContent>

                <CardFooter className="px-6 pb-6 pt-0 border-t border-border dark:border-border">
                  <div className="flex items-center justify-between">
                    <Text size="sm" color="muted">{project.year}</Text>
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-on-surface-muted hover:text-primary-600 hover:bg-surface-highlight dark:hover:bg-surface-highlight transition-colors"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <GithubIcon size={18} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-on-surface-muted hover:text-primary-600 hover:bg-surface-highlight dark:hover:bg-surface-highlight transition-colors"
                          aria-label={`View ${project.title} live`}
                        >
                          <ExternalLinkIcon size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </CardFooter>
              </Card>
            );
          })}

          {filteredProjects.length === 0 && (
            <div className="col-span-full text-center py-16">
              <CodeIcon size={48} className="mx-auto text-border dark:text-border mb-4" />
              <Heading as="h3" size="xl" weight="semibold" className="mb-2">No projects found</Heading>
              <Text color="muted">Try selecting a different category</Text>
            </div>
          )}
        </div>

        {activeCategory !== "All" && (
          <div className="text-center">
            <Button variant="outline" onClick={() => setActiveCategory("All")}>
              Show All Projects
              <ChevronDownIcon size={18} />
            </Button>
          </div>
        )}
      </div>
    </Section>
  );
}