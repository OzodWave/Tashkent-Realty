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
import { formatPrice, getStatusLabel } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getProjectImage } from "@/lib/projectImages";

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
                <Link
                  key={project.id}
                  href={`/project/${project.id}`}
                  className="group rounded-2xl border border-white/5 bg-canvas-card overflow-hidden hover:border-accent-light/30 transition-all shadow-soft hover:shadow-card"
                >
                  <div className="h-40 relative overflow-hidden bg-canvas-muted">
                    <img
                      src={getProjectImage(project.id)}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <Badge
                      variant={project.status === "ready" ? "success" : "accent"}
                      className="absolute top-3 left-3 z-10"
                    >
                      {getStatusLabel(project.status)}
                    </Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-ink group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-xs text-ink-muted flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      {project.district}
                    </p>
                    <p className="text-sm font-semibold text-accent mt-3">
                      From {formatPrice(project.priceFrom)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Details Card */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/5 bg-canvas-card p-6 shadow-soft space-y-6">
              <h3 className="font-display font-semibold text-ink text-lg">Contact Information</h3>
              
              <div className="space-y-4">
                {company.phone && (
                  <a
                    href={`tel:${company.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 text-sm text-ink-muted hover:text-accent transition-colors group"
                  >
                    <div className="h-9 w-9 rounded-lg bg-accent/5 flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                      <Phone className="h-4 w-4 text-accent" />
                    </div>
                    <span>{company.phone}</span>
                  </a>
                )}

                {company.email && (
                  <a
                    href={`mailto:${company.email}`}
                    className="flex items-center gap-3 text-sm text-ink-muted hover:text-accent transition-colors group"
                  >
                    <div className="h-9 w-9 rounded-lg bg-accent/5 flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                      <Mail className="h-4 w-4 text-accent" />
                    </div>
                    <span className="truncate">{company.email}</span>
                  </a>
                )}

                {company.website && (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-ink-muted hover:text-accent transition-colors group"
                  >
                    <div className="h-9 w-9 rounded-lg bg-accent/5 flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                      <Globe className="h-4 w-4 text-accent" />
                    </div>
                    <span className="truncate">{company.website.replace("https://", "")}</span>
                  </a>
                )}

                {company.address && (
                  <div className="flex items-start gap-3 text-sm text-ink-muted">
                    <div className="h-9 w-9 rounded-lg bg-accent/5 flex items-center justify-center shrink-0">
                      <MapPin className="h-4 w-4 text-accent" />
                    </div>
                    <span className="mt-1.5">{company.address}</span>
                  </div>
                )}
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/5">
                <p className="text-xs uppercase tracking-widest text-ink-faint mb-3 font-semibold">
                  Follow Developer
                </p>
                <div className="flex gap-2">
                  {company.telegram && (
                    <a
                      href={`https://t.me/${company.telegram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 w-9 rounded-lg bg-canvas-muted flex items-center justify-center hover:bg-accent/10 hover:text-accent transition-all text-ink-muted"
                      title="Telegram"
                    >
                      <Send className="h-4 w-4" />
                    </a>
                  )}

                  {company.instagram && (
                    <a
                      href={`https://instagram.com/${company.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 w-9 rounded-lg bg-canvas-muted flex items-center justify-center hover:bg-accent/10 hover:text-accent transition-all text-ink-muted"
                      title="Instagram"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}

                  {company.facebook && (
                    <a
                      href={`https://facebook.com/${company.facebook}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 w-9 rounded-lg bg-canvas-muted flex items-center justify-center hover:bg-accent/10 hover:text-accent transition-all text-ink-muted"
                      title="Facebook"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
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

