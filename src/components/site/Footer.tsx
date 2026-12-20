import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/Logo";
import { BRAND_NAME } from "@/lib/brand";
import { ANSWERS } from "@/lib/content/answers";
import { LANDING_BASE, LANDINGS } from "@/lib/content/landings";
import { HOW_PATH, WHY_PATH } from "@/lib/content/pages";
import { consent } from "@/lib/consent";

export function Footer() {
  const link = "hover:text-cream underline-offset-4 hover:underline";
  const heading = "font-semibold tracking-wide text-gold";
  return (
    <footer className="border-t border-gold/30 bg-evergreen-deep px-6 py-12 text-sm text-cream/70">
      <div className="mx-auto max-w-5xl">
        <Link to="/" aria-label={BRAND_NAME} className="mx-auto block w-20">
          <Logo className="w-20 text-gold" />
        </Link>
        <div className="mt-8 grid gap-8 text-center sm:grid-cols-3 sm:text-left">
          <nav aria-label="About">
            <p className={heading}>{BRAND_NAME}</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link to={HOW_PATH} className={link}>
                  How it works
                </Link>
              </li>
              <li>
                <Link to={WHY_PATH} className={link}>
                  Why {BRAND_NAME}
                </Link>
              </li>
              <li>
                <Link to="/help" className={link}>
                  Help and FAQ
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Christmas movie ideas">
            <p className={heading}>
              <Link to={LANDING_BASE} className={link}>
                Christmas movie ideas
              </Link>
            </p>
            <ul className="mt-3 space-y-2">
              {LANDINGS.map((l) => (
                <li key={l.slug}>
                  <Link
                    to="/personalized-christmas-movie/$slug"
                    params={{ slug: l.slug }}
                    className={link}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Questions">
            <p className={heading}>
              <Link to="/questions" className={link}>
                Questions
              </Link>
            </p>
            <ul className="mt-3 space-y-2">
              {ANSWERS.map((a) => (
                <li key={a.slug}>
                  <Link to="/questions/$slug" params={{ slug: a.slug }} className={link}>
                    {a.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <nav
          aria-label="Legal"
          className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-cream/15 pt-6"
        >
          <Link to="/legal" className={link}>
            Legal notice
          </Link>
          <Link to="/privacy" className={link}>
            Privacy
          </Link>
          <Link to="/terms" className={link}>
            Terms
          </Link>
          <button type="button" onClick={() => consent.reopen()} className={link}>
            Cookie settings
          </button>
        </nav>
      </div>
      <p className="mt-6 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} {BRAND_NAME}
      </p>
    </footer>
  );
}
