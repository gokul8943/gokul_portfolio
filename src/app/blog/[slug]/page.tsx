import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { blogPosts } from "@/data";
import { Section, Container, Heading, Text, Card, Badge, Button, Avatar, Link as UILink } from "@/components/ui";
import {
  CalendarIcon,
  ClockIcon,
  TagIcon,
  ShareIcon,
  BookOpenIcon,
  ArrowLeftIcon,
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  MailIcon,
} from "@/components/ui/Icons";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.author.name],
      tags: post.tags,
      images: post.coverImage ? [{ url: post.coverImage }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : [],
    },
    other: {
      "article:published_time": post.publishedAt,
      "article:modified_time": post.updatedAt || post.publishedAt,
      "article:author": post.author.name,
      "article:section": post.category,
      "article:tag": post.tags.join(", "),
    },
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage ? `https://gokulmr.dev${post.coverImage}` : undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
      url: "https://gokulmr.dev",
    },
    publisher: {
      "@type": "Organization",
      name: "Gokul M R",
      logo: {
        "@type": "ImageObject",
        url: "https://gokulmr.dev/icon-512.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://gokulmr.dev/blog/${post.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Section id="blog-post" size="lg" variant="default">
        <Container size="lg">
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-8 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <ArrowLeftIcon size={20} />
            <span>Back to Home</span>
          </Link>

          <article className="max-w-3xl mx-auto">
            <header className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="primary">{post.category}</Badge>
                {post.featured && <Badge variant="amber">Featured</Badge>}
              </div>
              <Heading as="h1" size="5xl" weight="bold" className="mb-6">
                {post.title}
              </Heading>
              <div className="flex flex-wrap items-center gap-6 text-neutral-600 dark:text-neutral-400">
                <div className="flex items-center gap-2">
                  <Avatar name={post.author.name} size="sm" src={post.author.avatar} />
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-neutral-100">{post.author.name}</p>
                    <p className="text-sm">{post.author.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <CalendarIcon size={16} aria-hidden="true" />
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </div>
                {post.updatedAt && post.updatedAt !== post.publishedAt && (
                  <div className="flex items-center gap-1">
                    <CalendarIcon size={16} aria-hidden="true" />
                    <time dateTime={post.updatedAt}>Updated {formatDate(post.updatedAt)}</time>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <ClockIcon size={16} aria-hidden="true" />
                  <span>{post.readTime} min read</span>
                </div>
              </div>
            </header>

            {post.coverImage && (
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-10">
                <img
                  src={post.coverImage}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>') }} />
            </div>

            <footer className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <TagIcon size={16} className="text-neutral-400 dark:text-neutral-500" aria-hidden="true" />
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline" size="sm" className="mr-1">{tag}</Badge>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Share:</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=https://gokulmr.dev/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg text-neutral-500 hover:text-primary-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                      aria-label="Share on Twitter"
                    >
                      <TwitterIcon size={20} />
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=https://gokulmr.dev/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg text-neutral-500 hover:text-primary-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                      aria-label="Share on LinkedIn"
                    >
                      <LinkedinIcon size={20} />
                    </a>
                    <a
                      href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this article: https://gokulmr.dev/blog/${post.slug}`)}`}
                      className="p-2 rounded-lg text-neutral-500 hover:text-primary-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                      aria-label="Share via Email"
                    >
                      <MailIcon size={20} />
                    </a>
                  </div>
                </div>

                <Button variant="outline" size="sm" asChild>
                  <a href="https://github.com/gokulmr" target="_blank" rel="noopener noreferrer">
                    <GithubIcon size={18} />
                    <span className="hidden sm:inline">View Source</span>
                  </a>
                </Button>
              </div>
            </footer>
          </article>

          <Section variant="muted" size="md" className="mt-16">
            <Container size="lg">
              <Card variant="outlined" padding="lg">
                <Heading as="h2" size="xl" weight="semibold" className="mb-4 flex items-center gap-2">
                  <BookOpenIcon size={24} className="text-primary-600 dark:text-primary-400" />
                  More Articles
                </Heading>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {blogPosts
                    .filter((p) => p.id !== post.id)
                    .slice(0, 3)
                    .map((relatedPost) => (
                      <Link
                        key={relatedPost.id}
                        href={`/blog/${relatedPost.slug}`}
                        className="p-4 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-primary-500 hover:shadow-md transition-all group"
                      >
                        <p className="font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                          {relatedPost.title}
                        </p>
                        <div className="mt-2 flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                          <CalendarIcon size={14} aria-hidden="true" />
                          <span>{formatDate(relatedPost.publishedAt)}</span>
                          <span>•</span>
                          <ClockIcon size={14} aria-hidden="true" />
                          <span>{relatedPost.readTime} min</span>
                        </div>
                      </Link>
                    ))}
                </div>
              </Card>
            </Container>
          </Section>
        </Container>
      </Section>
    </>
  );
}