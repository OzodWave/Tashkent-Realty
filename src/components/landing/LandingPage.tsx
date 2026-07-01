"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Search,
  MousePointerClick,
  MessageSquare,
} from "lucide-react";
import {
  countByCategory,
  getCompanyById,
  getFeaturedProjects,
} from "@/data/mockData";
import { CATEGORIES, LANDING_DISTRICTS } from "@/lib/categories";
import { buildMapUrl } from "@/lib/filters";
import { formatPrice, getStatusLabel } from "@/lib/utils";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

import { getProjectImage } from "@/lib/projectImages";

export function LandingPage() {
  const featured = getFeaturedProjects();
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const amount = 340;
    carouselRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50/30">
        {/* Tashkent silhouette gradient illustration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 right-0 h-48 opacity-[0.06]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 200'%3E%3Cpath d='M0,200 L0,140 L30,140 L30,100 L50,100 L50,80 L70,80 L70,60 L90,60 L90,80 L110,80 L110,120 L130,120 L130,90 L150,90 L150,60 L160,40 L170,60 L180,60 L180,100 L200,100 L200,130 L220,130 L220,110 L240,110 L240,70 L260,70 L260,50 L270,30 L280,50 L300,50 L300,80 L320,80 L320,120 L340,120 L340,100 L360,100 L360,130 L380,130 L380,110 L400,110 L400,80 L420,80 L420,55 L440,55 L440,35 L450,20 L460,35 L470,35 L470,70 L490,70 L490,100 L510,100 L510,130 L530,130 L530,110 L550,110 L550,90 L570,90 L570,70 L590,70 L590,50 L600,30 L610,50 L620,50 L620,80 L640,80 L640,110 L660,110 L660,130 L680,130 L680,100 L700,100 L700,75 L720,75 L720,55 L740,55 L740,40 L750,25 L760,40 L770,40 L770,65 L790,65 L790,90 L810,90 L810,120 L830,120 L830,140 L850,140 L850,110 L870,110 L870,90 L890,90 L890,130 L910,130 L910,100 L930,100 L930,80 L950,80 L950,110 L970,110 L970,130 L990,130 L990,100 L1010,100 L1010,80 L1030,80 L1030,120 L1050,120 L1050,140 L1070,140 L1070,120 L1090,120 L1090,100 L1110,100 L1110,130 L1130,130 L1130,140 L1150,140 L1150,120 L1170,120 L1170,140 L1200,140 L1200,200 Z' fill='%2316a34a'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "bottom center",
              backgroundSize: "cover",
            }}
          />
          <div className="absolute top-12 right-16 h-72 w-72 rounded-full bg-green-200/20 blur-3xl" />
          <div className="absolute top-32 left-8 h-56 w-56 rounded-full bg-emerald-100/30 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/8 border border-accent/15 px-4 py-1.5 text-xs font-semibold text-accent mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              Toshkent shahrida yangi qurilishlar
            </div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink md:text-[3.5rem] md:leading-[1.1] text-balance">
              Toshkentdagi yangi uylarni xaritada toping
              <span className="text-accent"> — hali qurilayotgan paytidan</span>
            </h1>
            <p className="mt-6 text-lg text-ink-muted leading-relaxed max-w-xl">
              Interaktiv 3D xaritada turar-joy majmualarini ko&apos;ring, qavatma-qavat xonadoningizni
              tanlang va qurilish kompaniyasi bilan bevosita bog&apos;laning.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/map"
                className="inline-flex items-center gap-2.5 rounded-xl bg-accent px-7 py-4 text-base font-semibold text-white shadow-lg shadow-accent/20 hover:bg-accent-muted transition-all hover:shadow-xl hover:shadow-accent/25"
              >
                Xaritani ochish
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-4 text-base font-medium text-ink hover:border-gray-300 hover:shadow-sm transition-all"
              >
                Kategoriyalar
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────── */}
      <section className="border-y border-gray-100 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-8 md:grid-cols-4"
          >
            {[
              { value: "120+", label: "Loyihalar" },
              { value: "8,400+", label: "Xonadonlar" },
              { value: "18", label: "Kompaniyalar" },
              { value: "11", label: "Tumanlar" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-4xl font-extrabold text-ink md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-ink-muted font-medium">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────────── */}
      <section id="categories" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-2xl font-bold text-ink md:text-3xl mb-2">
            Kategoriyalar bo&apos;yicha qidiring
          </h2>
          <p className="text-ink-muted mb-8">Byudjet va turmush tarzingizga mos loyihalarni toping.</p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            const count = countByCategory(cat.id);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={buildMapUrl({ category: cat.id })}
                  className="group flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-soft hover:shadow-card hover:border-accent/20 transition-all"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/8 group-hover:bg-accent/12 transition-colors">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="font-display font-semibold text-ink group-hover:text-accent transition-colors">
                      {cat.label}
                    </p>
                    <p className="text-xs text-ink-faint mt-0.5">{cat.labelUz}</p>
                    <p className="text-sm text-ink-muted mt-1">{count} ta majmua</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-ink-faint mt-1 group-hover:text-accent transition-colors" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── Featured projects carousel ───────────────────────── */}
      <section className="bg-gray-50/60 border-y border-gray-100 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink md:text-3xl mb-2">
                Mashhur loyihalar
              </h2>
              <p className="text-ink-muted">Hoziroq ko&apos;rib chiqishingiz mumkin bo&apos;lgan loyihalar.</p>
            </div>
            <div className="hidden sm:flex gap-2">
              <button
                onClick={() => scrollCarousel("left")}
                className="h-10 w-10 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors shadow-soft"
              >
                <ChevronLeft className="h-5 w-5 text-ink-muted" />
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                className="h-10 w-10 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors shadow-soft"
              >
                <ChevronRight className="h-5 w-5 text-ink-muted" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto pb-4 custom-scrollbar snap-x snap-mandatory"
          >
            {featured.map((project) => {
              const company = getCompanyById(project.companyId);
              return (
                <Link
                  key={project.id}
                  href={`/project/${project.id}`}
                  className="snap-start shrink-0 w-[320px] rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-soft hover:shadow-card transition-all group"
                >
                  <div className="h-48 relative overflow-hidden bg-gray-100">
                    <img
                      src={getProjectImage(project.id)}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    <span
                      className={`absolute top-3 left-3 z-10 inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        project.status === "ready"
                          ? "bg-emerald-500 text-white"
                          : "bg-blue-500 text-white"
                      }`}
                    >
                      {getStatusLabel(project.status)}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-display font-semibold text-lg text-ink group-hover:text-accent transition-colors truncate max-w-[200px]">
                        {project.name}
                      </h3>
                      <span className="text-[11px] font-medium text-ink-muted bg-gray-100 px-2 py-0.5 rounded shrink-0 ml-2">
                        {project.bedsMin}–{project.bedsMax} xona
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted flex items-center gap-1.5 mt-1">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                      <span className="truncate">{project.address}</span>
                    </p>
                    <p className="text-xs text-ink-faint mt-1 pl-5">
                      {company?.name}
                    </p>
                    <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-4">
                      <p className="text-sm font-bold text-accent">
                        {formatPrice(project.priceFrom)} dan
                      </p>
                      <div className="flex gap-1.5">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.open(`tel:${company?.phone || ""}`, "_self");
                          }}
                          className="h-8 w-8 rounded-full bg-gray-50 hover:bg-accent/10 hover:text-accent flex items-center justify-center text-ink-muted transition-colors border border-gray-100"
                          title="Qo'ng'iroq qilish"
                        >
                          <Phone className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.open(`https://t.me/${company?.telegram || ""}`, "_blank");
                          }}
                          className="h-8 w-8 rounded-full bg-gray-50 hover:bg-accent/10 hover:text-accent flex items-center justify-center text-ink-muted transition-colors border border-gray-100"
                          title="Telegram"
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

      {/* ── Districts ────────────────────────────────────────── */}
      <section id="districts" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-2xl font-bold text-ink md:text-3xl mb-2">
            Toshkent tumanlari
          </h2>
          <p className="text-ink-muted mb-6">Tuman bo&apos;yicha loyihalarni toping. Bossangiz xarita ochiladi.</p>
        </motion.div>
        <div className="flex flex-wrap gap-2.5">
          {LANDING_DISTRICTS.map((district) => (
            <Link
              key={district}
              href={buildMapUrl({ district })}
              className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-ink-muted hover:border-accent hover:text-accent hover:bg-accent/5 transition-all shadow-soft"
            >
              {district}
            </Link>
          ))}
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section id="how-it-works" className="bg-gray-50/60 border-t border-gray-100 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl font-bold text-ink md:text-3xl mb-10 text-center">
              Qanday ishlaydi?
            </h2>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                icon: Search,
                title: "Xaritada qidiring",
                desc: "Toshkent bo'ylab yangi qurilish loyihalarini interaktiv 3D xaritada filtrlar yordamida ko'ring.",
              },
              {
                step: "02",
                icon: MousePointerClick,
                title: "Bino va xonadonni tanlang",
                desc: "Loyihani kattalashtiring, binoni 3D ko'rinishda ko'ring, keyin o'zingizga kerakli qavatni va xonadonni tanlang.",
              },
              {
                step: "03",
                icon: Phone,
                title: "Kompaniya bilan bog'laning",
                desc: "Qurilish kompaniyasidan bevosita ma'lumot so'rang — vositachilarsiz, komissiasiz.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
                  <item.icon className="h-6 w-6 text-accent" />
                </div>
                <p className="text-xs font-bold text-accent tracking-widest mb-2">
                  {item.step}-QADAM
                </p>
                <h3 className="font-display font-semibold text-lg text-ink mb-2">{item.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/map"
              className="inline-flex items-center gap-2.5 rounded-xl bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent/20 hover:bg-accent-muted transition-all"
            >
              Hoziroq boshlang
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
