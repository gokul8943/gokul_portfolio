/**
 * Portfolio Data - Centralized content for the portfolio
 * Modify this file to update your portfolio information
 */

export const personalInfo = {
  name: "Gokul M R",
  title: "Full-Stack Developer & Software Engineer",
  email: "gokul.mr@example.com",
  location: "Bangalore, India",
  availability: "Open to opportunities",
  responseTime: "24-48 hours",
  bio: "I'm a passionate full-stack developer with 5+ years of experience building scalable web applications. I specialize in React, Node.js, and cloud technologies, with a strong focus on clean code, performance, and delightful user experiences. When I'm not coding, you'll find me contributing to open source, writing technical articles, or exploring new technologies.",
  description: "I build modern, performant web applications with a focus on developer experience and user satisfaction.",
  socialLinks: [
    { name: "GitHub", href: "https://github.com/gokulmr", icon: "github" as const },
    { name: "LinkedIn", href: "https://linkedin.com/in/gokulmr", icon: "linkedin" as const },
    { name: "Twitter", href: "https://twitter.com/gokulmr", icon: "twitter" as const },
  ],
  avatar: "/avatar.svg",
};

export const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Svelte", "Vite", "Storybook"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "NestJS", "PostgreSQL", "MongoDB", "Redis", "GraphQL", "REST APIs"],
  },
  {
    category: "DevOps",
    items: ["Docker", "Kubernetes", "AWS", "Vercel", "CI/CD", "GitHub Actions", "Terraform", "Linux"],
  },
  {
    category: "Design",
    items: ["Figma", "UI/UX", "Design Systems", "Accessibility", "Responsive Design", "Motion Design"],
  },
  {
    category: "Mobile",
    items: ["React Native", "Expo", "iOS", "Android", "Capacitor", "Push Notifications"],
  },
  {
    category: "Other",
    items: ["Testing", "TypeScript", "GraphQL", "WebSockets", "Serverless", "Microfrontends"],
  },
];

export const experience = [
  {
    role: "Senior Full-Stack Engineer",
    company: "TechCorp Solutions",
    period: "2022 - Present",
    description: "Leading the development of a multi-tenant SaaS platform serving 10,000+ users. Architected microservices infrastructure, implemented CI/CD pipelines, and mentored junior developers.",
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "AWS", "Docker", "Kubernetes", "TypeScript"],
  },
  {
    role: "Full-Stack Developer",
    company: "StartupXYZ",
    period: "2020 - 2022",
    description: "Built and maintained multiple client projects from concept to deployment. Developed real-time collaboration features, payment integrations, and automated testing pipelines.",
    technologies: ["Vue.js", "Nuxt.js", "Express", "MongoDB", "Redis", "GraphQL", "Docker", "GitHub Actions"],
  },
  {
    role: "Frontend Developer",
    company: "Digital Agency",
    period: "2019 - 2020",
    description: "Created responsive, accessible web applications for diverse clients. Implemented design systems, optimized performance, and collaborated closely with designers and backend teams.",
    technologies: ["React", "Redux", "Styled Components", "Jest", "Cypress", "Webpack", "Sass"],
  },
  {
    role: "Junior Developer",
    company: "Local Tech Company",
    period: "2018 - 2019",
    description: "Started career building internal tools and client websites. Learned modern development practices, version control, and agile methodologies.",
    technologies: ["HTML", "CSS", "JavaScript", "jQuery", "PHP", "MySQL", "Git", "WordPress"],
  },
];

export const education = [
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "Indian Institute of Technology",
    period: "2014 - 2018",
    description: "Graduated with honors. Focused on algorithms, data structures, and distributed systems. Active member of the coding club and open source community.",
  },
  {
    degree: "AWS Certified Solutions Architect - Associate",
    institution: "Amazon Web Services",
    period: "2021",
    description: "Validated expertise in designing distributed systems on AWS.",
  },
  {
    degree: "Google Cloud Professional Cloud Developer",
    institution: "Google Cloud",
    period: "2022",
    description: "Certified in building scalable applications on Google Cloud Platform.",
  },
];

export const stats = [
  { label: "Years Experience", value: "5+", icon: "briefcase" as const },
  { label: "Projects Completed", value: "50+", icon: "code" as const },
  { label: "Technologies", value: "20+", icon: "layout" as const },
  { label: "Happy Clients", value: "30+", icon: "user" as const },
];

export const projects: Array<{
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
}> = [
  {
    id: "1",
    title: "TaskFlow",
    description: "A modern project management tool with real-time collaboration, Kanban boards, and advanced analytics.",
    longDescription: "TaskFlow is a comprehensive project management application built for teams of all sizes. Features include real-time updates via WebSockets, drag-and-drop Kanban boards, Gantt charts, time tracking, and detailed reporting dashboards. Built with a microservices architecture for scalability.",
    image: "/projects/taskflow.svg",
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "Redis", "Socket.io", "Tailwind CSS", "Docker"],
    category: "Full-Stack",
    featured: true,
    githubUrl: "https://github.com/gokulmr/taskflow",
    liveUrl: "https://taskflow.example.com",
    status: "live",
    year: 2024,
  },
  {
    id: "2",
    title: "DevMetrics",
    description: "Developer productivity analytics platform integrating with GitHub, GitLab, and Jira.",
    longDescription: "DevMetrics helps engineering teams measure and improve their productivity through actionable insights. It aggregates data from multiple sources, provides DORA metrics, and offers customizable dashboards with real-time alerts.",
    image: "/projects/devmetrics.svg",
    technologies: ["Vue.js", "Nuxt.js", "Python", "FastAPI", "PostgreSQL", "ClickHouse", "Docker", "Kubernetes"],
    category: "Web",
    featured: true,
    githubUrl: "https://github.com/gokulmr/devmetrics",
    liveUrl: "https://devmetrics.example.com",
    status: "live",
    year: 2023,
  },
  {
    id: "3",
    title: "CodeShare",
    description: "Real-time collaborative code editor with voice/video chat and AI-powered code suggestions.",
    longDescription: "CodeShare enables developers to pair program remotely with minimal latency. Features include collaborative editing using CRDTs, integrated voice/video calls, AI code completion, and session recording for later review.",
    image: "/projects/codeshare.svg",
    technologies: ["React", "TypeScript", "Yjs", "WebRTC", "Node.js", "PostgreSQL", "Redis", "OpenAI API"],
    category: "Web",
    featured: false,
    githubUrl: "https://github.com/gokulmr/codeshare",
    liveUrl: "https://codeshare.example.com",
    status: "development",
    year: 2024,
  },
  {
    id: "4",
    title: "CloudDeploy",
    description: "Zero-config deployment platform for modern web applications with preview deployments.",
    longDescription: "CloudDeploy simplifies the deployment process for frontend and full-stack applications. Connect your Git repository and get automatic preview deployments for every pull request, with custom domains, SSL, and edge caching included.",
    image: "/projects/clouddeploy.svg",
    technologies: ["Go", "React", "Next.js", "Docker", "Kubernetes", "NGINX", "Let's Encrypt", "AWS"],
    category: "DevOps",
    featured: true,
    githubUrl: "https://github.com/gokulmr/clouddeploy",
    liveUrl: "https://clouddeploy.example.com",
    status: "live",
    year: 2023,
  },
  {
    id: "5",
    title: "React Native Starter",
    description: "Production-ready React Native template with TypeScript, navigation, auth, and testing setup.",
    longDescription: "A comprehensive starter kit for React Native applications. Includes authentication flows, navigation structure, state management, API layer, testing configuration, CI/CD, and design system components. Saves weeks of setup time.",
    image: "/projects/rn-starter.svg",
    technologies: ["React Native", "Expo", "TypeScript", "React Navigation", "Redux Toolkit", "React Query", "Jest", "Detox"],
    category: "Mobile",
    featured: false,
    githubUrl: "https://github.com/gokulmr/rn-starter",
    liveUrl: undefined,
    status: "live",
    year: 2022,
  },
  {
    id: "6",
    title: "Design System Kit",
    description: "Accessible component library with tokens, documentation, and multi-framework support.",
    longDescription: "A complete design system implementation with design tokens, React/Vue/Svelte components, Storybook documentation, Figma integration, and automated visual regression testing. Built for scalability and team adoption.",
    image: "/projects/design-system.svg",
    technologies: ["React", "Vue", "Svelte", "TypeScript", "Storybook", "Style Dictionary", "Figma API", "Chromatic"],
    category: "Design",
    featured: false,
    githubUrl: "https://github.com/gokulmr/design-system",
    liveUrl: "https://design-system.example.com",
    status: "live",
    year: 2022,
  },
];

export const projectCategories = ["All", "Full-Stack", "Web", "Mobile", "DevOps", "Design"];

export const blogPosts = [
  {
    id: "1",
    title: "Building Scalable React Applications with Next.js 14",
    excerpt: "Learn how to leverage the latest Next.js features including Server Components, Server Actions, and the new App Router to build performant, scalable applications.",
    content: `<p>Next.js 14 introduces powerful new features that fundamentally change how we build React applications. In this comprehensive guide, we'll explore Server Components, Server Actions, and the App Router.</p><h2>Server Components</h2><p>Server Components allow you to write components that run exclusively on the server, reducing the JavaScript bundle sent to the client...</p><h2>Server Actions</h2><p>Server Actions enable you to define server-side functions that can be called directly from your components...</p><h2>App Router</h2><p>The new App Router provides a more intuitive way to handle routing with nested layouts, loading states, and error boundaries...</p>`,
    coverImage: "/blog/nextjs-14.svg",
    author: { name: "Gokul M R", avatar: "/avatar.svg", role: "Senior Full-Stack Engineer" },
    publishedAt: "2024-01-15",
    updatedAt: "2024-01-20",
    readTime: 12,
    tags: ["Next.js", "React", "Performance", "Server Components"],
    category: "Tutorial",
    featured: true,
    slug: "building-scalable-react-applications-nextjs-14",
  },
  {
    id: "2",
    title: "TypeScript Patterns for Large-Scale Applications",
    excerpt: "Advanced TypeScript patterns and best practices that help maintain type safety and developer productivity in large codebases.",
    content: `<p>As applications grow, maintaining type safety becomes crucial. This article covers advanced TypeScript patterns that scale.</p><h2>Utility Types</h2><p>Leverage TypeScript's built-in utility types like Partial, Pick, Omit, and Record...</p><h2>Conditional Types</h2><p>Create flexible type definitions that adapt based on input types...</p><h2>Template Literal Types</h2><p>Generate precise string types for API endpoints, event names, and more...</p>`,
    coverImage: "/blog/typescript-patterns.svg",
    author: { name: "Gokul M R", avatar: "/avatar.svg", role: "Senior Full-Stack Engineer" },
    publishedAt: "2023-12-10",
    readTime: 8,
    tags: ["TypeScript", "Architecture", "Best Practices"],
    category: "Best Practices",
    featured: false,
    slug: "typescript-patterns-large-scale-applications",
  },
  {
    id: "3",
    title: "Docker Multi-Stage Builds for Production",
    excerpt: "Optimize your Docker images with multi-stage builds, layer caching, and security best practices for production deployments.",
    content: `<p>Docker multi-stage builds are essential for creating small, secure production images. Learn the patterns that matter.</p><h2>Build Stages</h2><p>Separate your build environment from your runtime environment...</p><h2>Layer Caching</h2><p>Optimize your Dockerfile instruction order for maximum cache utilization...</p><h2>Security</h2><p>Run as non-root, scan for vulnerabilities, and use distroless base images...</p>`,
    coverImage: "/blog/docker-multistage.svg",
    author: { name: "Gokul M R", avatar: "/avatar.svg", role: "Senior Full-Stack Engineer" },
    publishedAt: "2023-11-28",
    readTime: 10,
    tags: ["Docker", "DevOps", "Production", "Optimization"],
    category: "DevOps",
    featured: true,
    slug: "docker-multi-stage-builds-production",
  },
  {
    id: "4",
    title: "Accessibility First: Building Inclusive Web Apps",
    excerpt: "Practical guide to implementing WCAG 2.1 AA compliance in your React applications with testing strategies and tools.",
    content: `<p>Accessibility isn't a feature—it's a requirement. Learn how to build inclusive applications from the ground up.</p><h2>Semantic HTML</h2><p>Use proper heading hierarchy, landmarks, and form labels...</p><h2>Keyboard Navigation</h2><p>Ensure all interactive elements are keyboard accessible...</p><h2>Testing</h2><p>Automated testing with axe-core and manual testing strategies...</p>`,
    coverImage: "/blog/accessibility.svg",
    author: { name: "Gokul M R", avatar: "/avatar.svg", role: "Senior Full-Stack Engineer" },
    publishedAt: "2023-11-05",
    readTime: 15,
    tags: ["Accessibility", "WCAG", "React", "Testing"],
    category: "Best Practices",
    featured: false,
    slug: "accessibility-first-building-inclusive-web-apps",
  },
  {
    id: "5",
    title: "State Management in 2024: Beyond Redux",
    excerpt: "Exploring modern state management solutions including Zustand, Jotai, React Query, and when to use each approach.",
    content: `<p>The state management landscape has evolved. Let's explore modern alternatives to Redux.</p><h2>Zustand</h2><p>Minimal, fast, and unopinionated state management...</p><h2>Jotai</h2><p>Atomic state management with React's mental model...</p><h2>React Query</h2><p>Server state management that just works...</p>`,
    coverImage: "/blog/state-management.svg",
    author: { name: "Gokul M R", avatar: "/avatar.svg", role: "Senior Full-Stack Engineer" },
    publishedAt: "2023-10-22",
    readTime: 11,
    tags: ["State Management", "Zustand", "Jotai", "React Query", "Redux"],
    category: "Opinion",
    featured: false,
    slug: "state-management-2024-beyond-redux",
  },
  {
    id: "6",
    title: "CI/CD Pipelines That Don't Suck",
    excerpt: "Designing reliable, fast, and maintainable CI/CD pipelines with GitHub Actions, including testing, deployment, and rollback strategies.",
    content: `<p>Good CI/CD pipelines are invisible—they just work. Here's how to build them.</p><h2>Pipeline Structure</h2><p>Organize jobs for parallelism and fast feedback...</p><h2>Caching Strategies</h2><p>Cache dependencies, build artifacts, and Docker layers...</p><h2>Deployment</h2><p>Blue-green deployments, feature flags, and rollback procedures...</p>`,
    coverImage: "/blog/cicd-pipelines.svg",
    author: { name: "Gokul M R", avatar: "/avatar.svg", role: "Senior Full-Stack Engineer" },
    publishedAt: "2023-10-08",
    readTime: 9,
    tags: ["CI/CD", "GitHub Actions", "DevOps", "Deployment"],
    category: "DevOps",
    featured: false,
    slug: "cicd-pipelines-that-dont-suck",
  },
];

export const blogCategories = ["All", "Tutorial", "Best Practices", "DevOps", "Opinion", "Case Study"];

export const siteConfig = {
  name: "Gokul M R",
  title: "Gokul M R - Full-Stack Developer",
  description: "Full-stack developer passionate about building scalable web applications and beautiful user experiences. Specializing in React, Next.js, Node.js, and cloud technologies.",
  url: "https://gokulmr.dev",
  ogImage: "/og-image.jpg",
  keywords: ["Full-Stack Developer", "React", "Next.js", "Node.js", "TypeScript", "AWS", "Software Engineer"],
  author: {
    name: "Gokul M R",
    twitter: "@gokulmr",
    github: "gokulmr",
  },
};