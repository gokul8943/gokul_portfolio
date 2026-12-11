import {
  Hero,
  About,
  Projects,
  Blog,
  Contact,
} from "@/components/sections";
import {
  personalInfo,
  skills,
  experience,
  education,
  stats,
  projects,
  projectCategories,
  blogPosts,
  blogCategories,
} from "@/data";

export default function Home() {
  return (
    <>
      <Hero
        name={personalInfo.name}
        title={personalInfo.title}
        description={personalInfo.description}
        primaryCTA={{ label: "View Projects", href: "#projects" }}
        secondaryCTA={{ label: "Get In Touch", href: "#contact" }}
        socialLinks={personalInfo.socialLinks}
      />

      <About
        name={personalInfo.name}
        bio={personalInfo.bio}
        skills={skills}
        experience={experience}
        education={education}
        stats={stats}
      />

      <Projects projects={projects} categories={projectCategories} />

      <Blog posts={blogPosts} categories={blogCategories} />

      <Contact
        email={personalInfo.email}
        location={personalInfo.location}
        availability={personalInfo.availability}
        responseTime={personalInfo.responseTime}
        socialLinks={personalInfo.socialLinks}
      />
    </>
  );
}