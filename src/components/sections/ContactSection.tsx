import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/config/site";
import type { PublicContactLinks } from "@/lib/cms/public-data";
import type { ContactData } from "@/types/portfolio";

interface ContactSectionProps {
  data: ContactData;
  links: PublicContactLinks;
}

/**
 * Clean contact call-to-action with configurable email and social channels.
 */
export function ContactSection({ data, links }: ContactSectionProps) {
  const { email, githubUrl, linkedinUrl, ctaUrl, additionalLinks } = links;
  const emailLabel =
    email === siteConfig.social.email ? "Email (Placeholder)" : "Email";

  return (
    <Section id="contact" bordered={false}>
      <Container>
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <SectionHeading
                eyebrow={data.eyebrow}
                title={data.title}
                description={data.description}
              />

              <div className="pt-1">
                <a
                  href={ctaUrl || `mailto:${email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white shadow-2xs transition-colors hover:bg-zinc-800"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{data.ctaLabel}</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <a
                href={`mailto:${email}`}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-3.5 text-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span className="flex flex-col">
                    <span className="text-xs font-medium text-zinc-500">
                      {emailLabel}
                    </span>
                    <span className="font-medium text-zinc-900">
                      {email}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-3.5 text-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50"
              >
                <span className="flex items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 text-zinc-500" />
                  <span className="flex flex-col">
                    <span className="text-xs font-medium text-zinc-500">
                      {siteConfig.social.linkedinLabel}
                    </span>
                    <span className="font-medium text-zinc-900">
                      Connect on LinkedIn
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-3.5 text-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50"
              >
                <span className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-zinc-500" />
                  <span className="flex flex-col">
                    <span className="text-xs font-medium text-zinc-500">
                      GitHub
                    </span>
                    <span className="font-medium text-zinc-900">
                      {githubUrl.replace(/^https?:\/\//, "")}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>

              {additionalLinks.map((link, index) => (
                <a
                  key={`${link.url}-${index}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-3.5 text-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <span className="font-medium text-zinc-900">{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
