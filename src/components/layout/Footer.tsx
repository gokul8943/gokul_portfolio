import Link from "next/link";
import { GithubIcon, LinkedinIcon, TwitterIcon, GlobeIcon, MailIcon, ArrowRightIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const footerLinks = {
  product: [
    { name: "Projects", href: "#projects" },
    { name: "Blog", href: "#blog" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  social: [
    { name: "GitHub", href: "https://github.com", icon: GithubIcon, external: true },
    { name: "LinkedIn", href: "https://linkedin.com", icon: LinkedinIcon, external: true },
    { name: "Twitter", href: "https://twitter.com", icon: TwitterIcon, external: true },
  ],
  contact: [
    { name: "Email", href: "mailto:gokul@example.com", icon: MailIcon },
    { name: "Location", href: "#", icon: GlobeIcon },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-secondary border-t border-border dark:bg-surface dark:border-border">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="#home" className="flex items-center gap-2 text-heading-sm font-extrabold text-on-surface">
              <span className="text-primary-600 dark:text-primary-400">GM</span>
              <span>Gokul M R</span>
            </Link>
            <p className="mt-4 text-body-md text-on-surface-muted leading-relaxed">
              Full-stack developer passionate about building scalable web applications and beautiful user experiences.
            </p>
            <div className="mt-6 flex gap-4">
              {footerLinks.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="p-2.5 rounded-xl text-on-surface-muted hover:text-primary-600 hover:bg-surface-highlight dark:hover:bg-surface-highlight transition-colors"
                  aria-label={item.name}
                >
                  <item.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Product links">
            <h3 className="text-label-md font-semibold text-on-surface uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.product.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-body-sm text-on-surface-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    onClick={(e) => {
                      if (item.href.startsWith("#")) {
                        e.preventDefault();
                        const element = document.querySelector(item.href);
                        if (element) element.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Contact information">
            <h3 className="text-label-md font-semibold text-on-surface uppercase tracking-wider">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.contact.map((item) => (
                <li key={item.name} className="flex items-center gap-3">
                  <item.icon size={16} className="text-on-surface-muted dark:text-on-surface-muted flex-shrink-0" aria-hidden="true" />
                  <a
                    href={item.href}
                    className="text-body-sm text-on-surface-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-label-md font-semibold text-on-surface uppercase tracking-wider">
              Stay Updated
            </h3>
            <p className="mt-4 text-body-sm text-on-surface-muted">
              Subscribe to my newsletter for updates on new projects and blog posts.
            </p>
            <form className="mt-4 flex gap-2" action="#" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="email" className="visually-hidden">
                Email address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                className="flex-1 rounded-xl border border-border bg-surface px-4 py-2.5 text-body-sm text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-surface dark:border-border dark:text-on-surface dark:placeholder:text-on-surface-muted"
                required
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRightIcon size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border dark:border-border">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-body-sm text-on-surface-muted">
              © {currentYear} Gokul M R. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-body-sm text-on-surface-muted">
              <a href="/privacy" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}