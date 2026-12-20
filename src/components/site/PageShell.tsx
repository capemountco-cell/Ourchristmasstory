import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/Logo";
import { Footer } from "@/components/site/Footer";
import { BRAND_NAME } from "@/lib/brand";
import type { Faq } from "@/lib/seo";

/** Layout for the public content pages: slim header with the call to action, then the footer. */
export function PageShell({ children, cta = "header" }: { children: ReactNode; cta?: string }) {
  return (
    <div className="bg-cream text-ink">
      <header className="sticky top-0 z-40 border-b border-gold/30 bg-evergreen-deep text-cream">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6">
          <Link to="/" aria-label={BRAND_NAME}>
            <Logo className="w-12 text-gold sm:w-16" />
          </Link>
          <Link
            to="/create"
            data-fast-goal="start_preview_click"
            data-fast-goal-location={cta}
            className="inline-flex min-h-11 items-center rounded-full bg-gold px-5 text-sm font-semibold text-evergreen-deep hover:brightness-105"
          >
            Start free preview
          </Link>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  );
}

/** Visible breadcrumb trail; mirrors the BreadcrumbList JSON-LD of the page. */
export function Crumbs({ trail }: { trail: [string, string | null][] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-cream/70">
      <ol className="flex flex-wrap items-center justify-center gap-x-2">
        <li>
          <Link to="/" className="hover:text-cream hover:underline">
            Home
          </Link>
        </li>
        {trail.map(([label, href]) => (
          <li key={label} className="flex items-center gap-2">
            <span aria-hidden>›</span>
            {href ? (
              <a href={href} className="hover:text-cream hover:underline">
                {label}
              </a>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Dark hero band used at the top of every content page. */
export function PageHero({
  kicker,
  title,
  children,
  crumbs,
}: {
  kicker?: string;
  title: string;
  children?: ReactNode;
  crumbs?: [string, string | null][];
}) {
  return (
    <section className="bg-evergreen px-5 pt-6 pb-12 text-center text-cream sm:pt-8 sm:pb-16">
      <div className="mx-auto max-w-3xl">
        {crumbs ? <Crumbs trail={crumbs} /> : null}
        {kicker ? (
          <p className="mt-6 text-xs font-semibold tracking-[0.22em] text-gold uppercase sm:text-sm">
            {kicker}
          </p>
        ) : null}
        <h1 className="mt-3 font-display text-3xl leading-tight font-semibold text-balance sm:text-5xl">
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}

/** The big call to action into the product, with the trust line under it. */
export function StartCta({
  location,
  label = "Start my free preview",
  light = false,
}: {
  location: string;
  label?: string;
  light?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <Link
        to="/create"
        data-fast-goal="start_preview_click"
        data-fast-goal-location={location}
        className={`inline-flex min-h-tap w-full max-w-xs items-center justify-center gap-2 rounded-full px-8 text-lg font-semibold shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)] transition sm:w-auto sm:max-w-none ${
          light
            ? "bg-gold text-evergreen-deep hover:brightness-105"
            : "bg-evergreen text-cream hover:bg-evergreen-deep"
        }`}
      >
        {label} <ArrowRight className="size-5" aria-hidden />
      </Link>
      <TrustLine light={light} />
    </div>
  );
}

export function TrustLine({ light = false }: { light?: boolean }) {
  return (
    <ul
      className={`flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm ${light ? "text-cream/85" : "text-ink-soft"}`}
    >
      {["Free preview", "No card needed", "You approve the script"].map((t) => (
        <li key={t} className="flex items-center gap-1.5">
          <Check className={`size-4 ${light ? "text-gold" : "text-evergreen"}`} aria-hidden /> {t}
        </li>
      ))}
    </ul>
  );
}

/** A content section with a heading. */
export function Block({
  title,
  children,
  tone = "cream",
  id,
}: {
  title?: string;
  children: ReactNode;
  tone?: "cream" | "deep";
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-5 py-12 sm:py-16 ${tone === "deep" ? "bg-cream-deep" : ""}`}
    >
      <div className="mx-auto max-w-3xl">
        {title ? (
          <h2 className="text-center font-display text-2xl leading-tight font-semibold text-evergreen sm:text-4xl">
            {title}
          </h2>
        ) : null}
        <div className={title ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}

/** Questions as native disclosure widgets: answers stay in the HTML for crawlers. */
export function FaqList({ faqs, open = false }: { faqs: Faq[]; open?: boolean }) {
  return (
    <div className="divide-y divide-line rounded-2xl bg-white ring-1 ring-line">
      {faqs.map((f) => (
        <details key={f.q} open={open} className="group px-5 py-1">
          <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown
              className="size-5 shrink-0 text-evergreen transition group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <p className="pb-4 text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Numbered steps, as on the home page. */
export function Steps({
  steps,
  anchors = false,
}: {
  steps: { title: string; text: string }[];
  /** Give each step an id (step-1, step-2…) for HowTo step URLs. */
  anchors?: boolean;
}) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {steps.map((s, i) => (
        <li
          key={s.title}
          id={anchors ? `step-${i + 1}` : undefined}
          className="flex scroll-mt-24 gap-4 rounded-2xl bg-white p-5 ring-1 ring-line"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-evergreen font-display text-xl font-semibold text-gold">
            {i + 1}
          </span>
          <div>
            <h3 className="font-display text-xl font-semibold text-evergreen">{s.title}</h3>
            <p className="mt-1 text-ink-soft">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
