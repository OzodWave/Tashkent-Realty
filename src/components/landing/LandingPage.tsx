"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  MapPin,
  MousePointerClick,
  Phone,
  Search,
  MessageSquare,
} from "lucide-react";
import {
  countByCategory,
  getCompanyById,
  getFeaturedProjects,
  getLandingStats,
} from "@/data/mockData";
import { CATEGORIES, LANDING_DISTRICTS } from "@/lib/categories";
import { buildMapUrl } from "@/lib/filters";
import { formatPrice, getStatusLabel } from "@/lib/utils";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

import { getProjectImage } from "@/lib/projectImages";

export function LandingPage() {
  const stats = getLandingStats();
  const featured = getFeaturedProjects();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-canvas to-accent/2" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(59,130,246,0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(234,179,8,0.08) 0%, transparent 40%)
            `,
          }}
        />
        {/* Abstract geometric shapes */}
        <div className="absolute top-20 right-10 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-10 left-10 h-48 w-48 rotate-45 rounded-3xl bg-accent/10 blur-2xl" />

        <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <Badge variant="accent" className="mb-6 border-accent/20 bg-accent/10 text-accent-light">
              Tashkent · Premium Real Estate
            </Badge>
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink md:text-6xl md:leading-[1.08] text-balance">
              Connecting you to the home you love
            </h1>
            <p className="mt-6 text-lg text-ink-muted leading-relaxed max-w-xl">
              Explore residential complexes on an interactive 3D map, pick your exact unit
              floor-by-floor, and connect directly with developers. No agents, no guesswork.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/map">
                <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-white font-medium rounded-xl">
                  Open Interactive Map
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#categories">
                <Button variant="outline" size="lg" className="border-white/10 hover:bg-white/5 rounded-xl">
                  Browse by category
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-white/5 bg-canvas-card">
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { value: stats.totalProjects, label: "Active Projects" },
              { value: stats.availableUnits.toLocaleString(), label: "Units Available" },
              { value: stats.partnerCompanies, label: "Partner Developers" },
              { value: stats.districtsCovered, label: "Districts Covered" },
            ].map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="font-display text-3xl font-bold text-ink md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-bold text-ink md:text-3xl mb-2">
          Browse by category
        </h2>
        <p className="text-ink-muted mb-8">Find projects that match your budget and lifestyle.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const count = countByCategory(cat.id);
            return (
              <Link
                key={cat.id}
                href={buildMapUrl({ category: cat.id })}
                className="group flex items-start gap-4 rounded-2xl border border-white/5 bg-canvas-card p-5 shadow-soft hover:border-accent/20 hover:shadow-card transition-all"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
                  <Icon className="h-5 w-5 text-accent-light" />
                </div>
                <div>
                  <p className="font-display font-semibold text-ink group-hover:text-accent-light transition-colors">
                    {cat.label}
                  </p>
                  <p className="text-xs text-ink-faint mt-0.5">{cat.labelUz}</p>
                  <p className="text-sm text-ink-muted mt-1">{count} complexes</p>
                </div>
                <ChevronRight className="h-4 w-4 text-ink-faint ml-auto mt-1 group-hover:text-accent-light transition-colors" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured projects carousel */}
      <section className="border-y border-white/5 bg-canvas-muted py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="font-display text-2xl font-bold text-ink md:text-3xl mb-2">
            Featured projects
          </h2>
          <p className="text-ink-muted mb-8">Real developments you can explore right now.</p>
          <div className="flex gap-6 overflow-x-auto pb-6 custom-scrollbar snap-x snap-mandatory">
            {featured.map((project) => {
              const company = getCompanyById(project.companyId);
              return (
                <Link
                  key={project.id}
                  href={`/project/${project.id}`}
                  className="snap-start shrink-0 w-80 rounded-2xl border border-white/5 bg-canvas-card overflow-hidden shadow-soft hover:shadow-card hover:border-accent/20 transition-all group"
                >
                  <div className="h-48 relative overflow-hidden bg-canvas-muted">
                    <img
                      src={getProjectImage(project.id)}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-canvas-card via-transparent to-transparent" />
                    <Badge
                      variant={project.status === "ready" ? "success" : "accent"}
                      className="absolute top-4 left-4 z-10 border-accent/20 bg-accent/20 text-accent-light"
                    >
                      {getStatusLabel(project.status)}
                    </Badge>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-semibold text-lg text-ink group-hover:text-accent-light transition-colors truncate max-w-[200px]">
                        {project.name}
                      </h3>
                      <span className="text-xs font-semibold text-ink-muted bg-white/5 px-2 py-0.5 rounded">
                        {project.bedsMin}–{project.bedsMax} Beds
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted flex items-center gap-1.5 mt-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-accent-light" />
                      <span className="truncate">{project.address}</span>
                    </p>
                    <p className="text-xs text-ink-faint mt-1 pl-5">
                      Developer: {company?.name ?? "Unknown"}
                    </p>
                    <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-4">
                      <p className="text-sm font-semibold text-accent-light">
                        From {formatPrice(project.priceFrom)}
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            alert(`Call developer (${company?.name ?? "Unknown"}): ${company?.phone || 'N/A'}`);
                          }}
                          className="h-8 w-8 rounded-full bg-white/5 hover:bg-accent/20 hover:text-accent-light flex items-center justify-center text-ink-muted transition-colors border border-white/5"
                          title="Call Developer"
                        >
                          <Phone className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            alert(`Message developer (${company?.name ?? "Unknown"}) on Telegram: @${company?.telegram || 'N/A'}`);
                          }}
                          className="h-8 w-8 rounded-full bg-white/5 hover:bg-accent/20 hover:text-accent-light flex items-center justify-center text-ink-muted transition-colors border border-white/5"
                          title="Message Developer"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>


      {/* Districts */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <h2 className="font-display text-2xl font-bold text-ink md:text-3xl mb-2">
          Browse by district
        </h2>
        <p className="text-ink-muted mb-6">Jump straight to projects in your preferred area.</p>
        <div className="flex flex-wrap gap-2">
          {LANDING_DISTRICTS.map((district) => (
            <Link
              key={district}
              href={buildMapUrl({ district })}
              className="rounded-full border border-white/10 bg-canvas-card px-4 py-2 text-sm font-medium text-ink-muted hover:border-accent-light/30 hover:text-accent-light hover:bg-accent/5 transition-all shadow-soft"
            >
              {district}
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-t border-white/5 bg-canvas-card py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="font-display text-2xl font-bold text-ink md:text-3xl mb-10 text-center">
            How it works
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                icon: Search,
                title: "Explore the map",
                desc: "Browse new construction projects across Tashkent on an interactive 3D map with filters.",
              },
              {
                step: "02",
                icon: MousePointerClick,
                title: "Pick your building & unit",
                desc: "Zoom into a project, view the building in 3D, then select your exact floor and unit.",
              },
              {
                step: "03",
                icon: Phone,
                title: "Contact the developer",
                desc: "Request info directly from the construction company — no middlemen, no fees.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
                  <item.icon className="h-6 w-6 text-accent" />
                </div>
                <p className="text-xs font-bold text-accent tracking-widest mb-2">
                  STEP {item.step}
                </p>
                <h3 className="font-display font-semibold text-lg text-ink mb-2">{item.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/map">
              <Button size="lg">
                Start exploring
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
