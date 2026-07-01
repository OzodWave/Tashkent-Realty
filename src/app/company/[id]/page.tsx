import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Star,
  Phone,
  Mail,
  Globe,
  Send,
  Instagram,
  Facebook,
} from "lucide-react";
import { getCompanyById, getProjectsByCompanyId } from "@/data/mockData";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProjectCard } from "@/components/project/ProjectCard";
import { ContactLink } from "@/components/company/ContactLink";
import { SocialLink } from "@/components/company/SocialLink";

interface PageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return [
    { id: "co-golden" },
    { id: "co-murad" },
    { id: "co-nrg" },
    { id: "co-1" },
    { id: "co-2" },
    { id: "co-3" },
    { id: "co-5" },
  ];
}

export default function CompanyPage({ params }: PageProps) {
  const company = getCompanyById(params.id);
  if (!company) {
    return (
      <div className="min-h-screen bg-canvas">
        <SiteHeader />
        <div className="flex flex-col items-center justify-center py-32">
          <p className="text-ink-muted">Company not found.</p>
          <Link href="/" className="mt-4 text-accent hover:underline">
            Back home
          </Link>
        </div>
      </div>
    );
  }

  const companyProjects = getProjectsByCompanyId(company.id);

  return (
    <div className="min-h-screen bg-canvas">
      <SiteHeader />

      <div
        className="relative border-b border-white/5 overflow-hidden"
        style={{
          background: `linear-gradient(160deg, ${company.logoColor}12 0%, #0b0c10 60%)`,
        }}
      >
        <div className="max-w-5xl mx-auto px-5 md:px-8 py-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>

          <div className="flex items-start gap-5">
            <div
              className="h-16 w-16 rounded-2xl flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: company.logoColor + "18",
                borderColor: company.logoColor + "35",
              }}
            >
              <Building2 className="h-8 w-8" style={{ color: company.logoColor }} />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-ink">{company.name}</h1>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-ink-muted">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                  {company.rating} rating
                </span>
                <span>Est. {company.foundedYear}</span>
                <span>{company.completedProjectsCount} completed projects</span>
              </div>
              <p className="text-ink-muted mt-4 max-w-2xl leading-relaxed">{company.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 md:px-8 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Projects List */}
          <div className="md:col-span-2">
            <h2 className="font-display text-xl font-semibold text-ink mb-6">
              Projects ({companyProjects.length})
            </h2>

            <div className="grid sm:grid-cols-2 gap-6">
              {companyProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          {/* Contact Details Card */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/5 bg-canvas-card p-6 shadow-soft space-y-6">
              <h3 className="font-display font-semibold text-ink text-lg">Contact Information</h3>
              
              <div className="space-y-4">
                {company.phone && (
                  <ContactLink icon={Phone} href={`tel:${company.phone.replace(/\s+/g, "")}`} label={company.phone} />
                )}
                {company.email && (
                  <ContactLink icon={Mail} href={`mailto:${company.email}`} label={company.email} />
                )}
                {company.website && (
                  <ContactLink icon={Globe} href={company.website} label={company.website.replace("https://", "")} external />
                )}
                {company.address && (
                  <ContactLink icon={MapPin} label={company.address} />
                )}
              </div>

              <div className="pt-4 border-t border-white/5">
                <p className="text-xs uppercase tracking-widest text-ink-faint mb-3 font-semibold">
                  Follow Developer
                </p>
                <div className="flex gap-2">
                  {company.telegram && (
                    <SocialLink icon={Send} href={`https://t.me/${company.telegram}`} title="Telegram" />
                  )}
                  {company.instagram && (
                    <SocialLink icon={Instagram} href={`https://instagram.com/${company.instagram}`} title="Instagram" />
                  )}
                  {company.facebook && (
                    <SocialLink icon={Facebook} href={`https://facebook.com/${company.facebook}`} title="Facebook" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}

