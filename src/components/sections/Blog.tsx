"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Section, SectionHeader, Card, CardContent, CardFooter, Badge, Button, Text, Heading } from "@/components/ui";
import { CalendarIcon, ClockIcon, TagIcon, ArrowRightIcon, BookOpenIcon, FileTextIcon, ShareIcon } from "@/components/ui/Icons";
import { cn, formatDate, truncate } from "@/lib/utils";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  author: { name: string; avatar?: string; role: string };
  publishedAt: string;
  updatedAt?: string;
  readTime: number;
  tags: string[];
  category: string;
  featured: boolean;
  slug: string;
}

interface BlogProps {
  posts: BlogPost[];
  categories: string[];
}

export function Blog({ posts, categories }: BlogProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isVisible, setIsVisible] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);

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
    const element = document.getElementById("blog");
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const filteredPosts = activeCategory === "All"
    ? posts
    : posts.filter((p) => p.category === activeCategory);

  const displayedPosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  const loadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 3);
      setLoadingMore(false);
    }, 500);
  };

  return (
    <Section id="blog" variant="muted" size="xl">
      <SectionHeader
        title="Latest Articles"
        description="Thoughts on development, tutorials, and insights from my journey as a software engineer."
        align="center"
        badge={<Badge variant="primary">Updated Weekly</Badge>}
      />

      <div className={cn("space-y-8 lg:space-y-12", isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8 transition-all duration-700")}>
        <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Blog categories">
          <button
            role="tab"
            aria-selected={activeCategory === "All"}
            onClick={() => { setActiveCategory("All"); setVisibleCount(6); }}
            className={cn(
              "px-4 py-2 rounded-full text-label-md font-medium transition-all",
              activeCategory === "All"
                ? "bg-primary-600 text-white shadow-elevation-2"
                : "bg-surface text-on-surface hover:bg-surface-highlight dark:bg-surface dark:text-on-surface dark:hover:bg-surface-highlight border border-border dark:border-border"
            )}
          >
            All Articles
          </button>
          {categories.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => { setActiveCategory(category); setVisibleCount(6); }}
              className={cn(
                "px-4 py-2 rounded-full text-label-md font-medium transition-all",
                activeCategory === category
                  ? "bg-primary-600 text-white shadow-elevation-2"
                  : "bg-surface text-on-surface hover:bg-surface-highlight dark:bg-surface dark:text-on-surface dark:hover:bg-surface-highlight border border-border dark:border-border"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" role="tabpanel" aria-label={`${activeCategory} articles`}>
          {displayedPosts.map((post, index) => (
            <article key={post.id} className="group" style={{ animationDelay: `${index * 100}ms` }}>
              <Card variant="elevated" padding="none" hover className="overflow-hidden h-full flex flex-col">
                {post.coverImage && (
                  <Link href={`/blog/${post.slug}`} className="block relative aspect-video overflow-hidden" aria-label={`Read ${post.title}`}>
                    <img
                      src={post.coverImage}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-4 left-4 right-4 flex justify-between">
                      <Badge variant="primary" size="sm">{post.category}</Badge>
                      {post.featured && <Badge variant="amber" size="sm">Featured</Badge>}
                    </div>
                  </Link>
                )}

                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <TagIcon size={14} className="text-on-surface-muted dark:text-on-surface-muted" aria-hidden="true" />
                    <Text size="sm" color="muted" weight="medium">{post.category}</Text>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="block">
                    <Heading
                      as="h3"
                      size="lg"
                      weight="semibold"
                      className="mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2"
                    >
                      {post.title}
                    </Heading>
                  </Link>

                  <Text size="sm" color="muted" className="mb-4 line-clamp-3 flex-1">
                    {truncate(post.excerpt, 160)}
                  </Text>

                  <div className="flex items-center justify-between pt-4 border-t border-border dark:border-border">
                    <div className="flex items-center gap-3">
                      {post.author.avatar ? (
                        <img
                          src={post.author.avatar}
                          alt=""
                          className="w-8 h-8 rounded-full"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                          <span className="text-caption font-medium text-primary-600 dark:text-primary-400">
                            {post.author.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div>
                        <p className="text-body-sm font-medium text-on-surface">{post.author.name}</p>
                        <p className="text-caption text-on-surface-muted">{post.author.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-caption text-on-surface-muted">
                      <span className="flex items-center gap-1">
                        <CalendarIcon size={12} aria-hidden="true" />
                        {formatDate(post.publishedAt, { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                      <span className="flex items-center gap-1">
                        <ClockIcon size={12} aria-hidden="true" />
                        {post.readTime} min read
                      </span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="px-6 pb-6 pt-0 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 3).map((tag, i) => (
                      <Badge key={i} variant="outline" size="sm">{tag}</Badge>
                    ))}
                    {post.tags.length > 3 && (
                      <Badge variant="ghost" size="sm">+{post.tags.length - 3}</Badge>
                    )}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-body-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 flex items-center gap-1 transition-colors"
                  >
                    Read More
                    <ArrowRightIcon size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </CardFooter>
              </Card>
            </article>
          ))}

          {displayedPosts.length === 0 && (
            <div className="col-span-full text-center py-16">
              <FileTextIcon size={48} className="mx-auto text-border dark:text-border mb-4" />
              <Heading as="h3" size="xl" weight="semibold" className="mb-2">No articles found</Heading>
              <Text color="muted">Try selecting a different category</Text>
            </div>
          )}
        </div>

        {hasMore && (
          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={loadMore}
              disabled={loadingMore}
              className="w-full sm:w-auto"
            >
              {loadingMore ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                  Loading...
                </>
              ) : (
                <>
                  Load More Articles
                  <ArrowRightIcon size={20} />
                </>
              )}
            </Button>
          </div>
        )}

        {!hasMore && filteredPosts.length > 0 && (
          <div className="text-center py-8">
            <Text color="muted">You've seen all articles in this category</Text>
          </div>
        )}

        <div className="text-center pt-8 border-t border-border dark:border-border">
          <Heading as="h3" size="lg" weight="semibold" className="mb-2">Want more content?</Heading>
          <Text color="muted" className="mb-4 max-w-md mx-auto">
            Subscribe to my newsletter to get new articles delivered straight to your inbox. No spam, unsubscribe anytime.
          </Text>
          <Button size="lg" variant="primary" asChild>
            <a href="#contact">Subscribe Now</a>
          </Button>
        </div>
      </div>
    </Section>
  );
}