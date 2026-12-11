"use client";

import { useState } from "react";
import { Section, SectionHeader, Card, Input, Textarea, Button, Text, Heading, Badge } from "@/components/ui";
import { MailIcon, GithubIcon, LinkedinIcon, TwitterIcon, GlobeIcon, PhoneIcon, LocationIcon, ClockIcon, SparklesIcon, SendIcon, CheckCircleIcon } from "@/components/ui/Icons";
import { cn, isValidEmail } from "@/lib/utils";

interface ContactProps {
  email: string;
  location: string;
  availability: string;
  responseTime: string;
  socialLinks: Array<{ name: string; href: string; icon: "github" | "linkedin" | "twitter" }>;
}

const contactSocialIconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
};

export function Contact({
  email,
  location,
  availability,
  responseTime,
  socialLinks,
}: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [isVisible, setIsVisible] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!isValidEmail(formData.email)) newErrors.email = "Please enter a valid email";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (formData.message.trim().length < 10) newErrors.message = "Message must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitStatus("submitting");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return (
    <Section id="contact" size="xl">
      <SectionHeader
        title="Get In Touch"
        description="Have a project in mind or just want to say hello? I'd love to hear from you."
        align="center"
        badge={<Badge variant="primary">Open to Opportunities</Badge>}
      />

      <div className={cn("space-y-12 lg:space-y-16", isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8 transition-all duration-700")}>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <Card variant="elevated" padding="lg">
              <Heading as="h3" size="xl" weight="semibold" className="mb-4">
                Let&apos;s Connect
              </Heading>
              <Text color="muted" className="mb-6">
                I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your team.
              </Text>

              <div className="space-y-4">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-surface-highlight hover:bg-border dark:bg-surface-highlight dark:hover:bg-border transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MailIcon size={20} className="text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <p className="text-label-sm text-on-surface-muted">Email</p>
                    <p className="font-medium text-on-surface group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{email}</p>
                  </div>
                </a>

                <a
                  href={`tel:+1234567890`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-surface-highlight hover:bg-border dark:bg-surface-highlight dark:hover:bg-border transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <PhoneIcon size={20} className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-label-sm text-on-surface-muted">Phone</p>
                    <p className="font-medium text-on-surface">+1 (234) 567-890</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-highlight dark:bg-surface-highlight">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                    <LocationIcon size={20} className="text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-label-sm text-on-surface-muted">Location</p>
                    <p className="font-medium text-on-surface">{location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-highlight dark:bg-surface-highlight">
                  <div className="w-10 h-10 rounded-lg bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
                    <ClockIcon size={20} className="text-rose-600 dark:text-rose-400" />
                  </div>
                  <div>
                    <p className="text-label-sm text-on-surface-muted">Availability</p>
                    <p className="font-medium text-on-surface">{availability}</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card variant="elevated" padding="lg">
              <Heading as="h3" size="xl" weight="semibold" className="mb-4 flex items-center gap-2">
                <SparklesIcon size={24} className="text-primary-600 dark:text-primary-400" />
                What to Expect
              </Heading>
              <ul className="space-y-3">
                {[
                  { icon: CheckCircleIcon, text: "Response within 24-48 hours" },
                  { icon: CheckCircleIcon, text: "Free initial consultation" },
                  { icon: CheckCircleIcon, text: "Clear project timeline &amp; estimate" },
                  { icon: CheckCircleIcon, text: "Regular progress updates" },
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <item.icon size={16} className="text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <span className="text-body-sm text-on-surface-muted">{item.text}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card variant="elevated" padding="xl">
              {submitStatus === "success" ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                    <CheckCircleIcon size={32} className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <Heading as="h3" size="xl" weight="bold" className="mb-2">Message Sent!</Heading>
                  <Text color="muted" className="mb-6 max-w-md mx-auto">
                    Thanks for reaching out! I&apos;ll get back to you within {responseTime.toLowerCase()}.
                  </Text>
                  <Button variant="outline" onClick={() => setSubmitStatus("idle")}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <Input
                      label="Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      error={errors.name}
                      placeholder="Your name"
                      required
                      autoComplete="name"
                    />
                    <Input
                      label="Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                      placeholder="your@email.com"
                      required
                      autoComplete="email"
                    />
                  </div>

                  <Input
                    label="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    error={errors.subject}
                    placeholder="What&apos;s this about?"
                    required
                  />

                  <Textarea
                    label="Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    error={errors.message}
                    placeholder="Tell me about your project, idea, or just say hello..."
                    minRows={6}
                    required
                  />

                  <div className="flex items-center gap-4">
                    <Button type="submit" size="lg" isLoading={submitStatus === "submitting"} rightIcon={<SendIcon size={20} />}>
                      {submitStatus === "submitting" ? "Sending..." : "Send Message"}
                    </Button>
                    {errors.general && (
                      <Text color="error" size="sm" className="flex items-center gap-1">
                        <span className="w-4 h-4 rounded-full bg-error flex items-center justify-center">
                          <CheckCircleIcon size={10} className="text-white" />
                        </span>
                        {errors.general}
                      </Text>
                    )}
                  </div>

                  <p className="text-caption text-on-surface-muted text-center">
                    By submitting this form, you agree to our <a href="/privacy" className="underline hover:text-primary-600">Privacy Policy</a> and <a href="/terms" className="underline hover:text-primary-600">Terms of Service</a>.
                  </p>
                </form>
              )}
            </Card>
          </div>
        </div>

        <div className="pt-8 border-t border-border dark:border-border">
          <Heading as="h3" size="lg" weight="semibold" className="text-center mb-8">Connect Elsewhere</Heading>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {socialLinks.map((link) => {
              const Icon = contactSocialIconMap[link.icon];
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface border border-border text-on-surface hover:border-primary-500 hover:text-primary-600 dark:hover:border-primary-500 dark:hover:text-primary-400 transition-all font-medium"
                  aria-label={link.name}
                >
                  <Icon size={20} />
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}