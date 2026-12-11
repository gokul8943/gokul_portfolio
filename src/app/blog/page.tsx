import { Metadata } from "next";
import { blogPosts, blogCategories } from "@/data";
import { Section, Container, Heading, Text, Badge, Button } from "@/components/ui";
import { Blog } from "@/components/sections";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts on development, tutorials, and insights from my journey as a software engineer.",
  openGraph: {
    title: "Blog - Gokul M R",
    description: "Thoughts on development, tutorials, and insights from my journey as a software engineer.",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <>
      <Section variant="muted" size="lg">
        <Container size="lg">
          <div className="text-center mb-16">
            <Heading as="h1" size="5xl" weight="bold" className="mb-4">
              Blog
            </Heading>
            <Text size="xl" color="muted" className="max-w-2xl mx-auto">
              Thoughts on development, tutorials, and insights from my journey as a software engineer.
            </Text>
          </div>
        </Container>
      </Section>

      <Blog posts={blogPosts} categories={blogCategories} />
    </>
  );
}