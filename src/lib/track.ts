// DataFast custom goals (https://datafa.st/docs/custom-goals). The queue stub in
// __root.tsx holds calls made before the deferred script loads; tracking must never throw.
//
// Goals, in funnel order:
//   start_preview_click  a "Start free preview" button (param: location)
//   funnel_started       first question screen of a draft
//   funnel_step          every funnel screen (param: step = node id)
//   preview_reached      the preview page with poster and order form
//   checkout_started     "Pay" pressed on the preview page (params: length, addons)
//   purchase_completed   order page confirms payment, once per order (param: amount)
// Revenue itself is the reserved `payment` goal, attributed by DataFast from the
// datafast_visitor_id / datafast_session_id metadata on the Stripe Checkout Session.

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    datafast?: (goal: string, params?: Record<string, string>) => void;
  }
}

const clean = (s: string, max: number) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9_:-]/g, "_")
    .slice(0, max);

export function track(goal: string, params?: Params) {
  if (typeof window === "undefined" || typeof window.datafast !== "function") return;
  const p: Record<string, string> = {};
  for (const [k, v] of Object.entries(params ?? {}).slice(0, 10))
    if (v !== undefined) p[clean(k, 64).replace(/:/g, "_")] = String(v).slice(0, 255);
  try {
    window.datafast(clean(goal, 64), Object.keys(p).length ? p : undefined);
  } catch {
    // analytics must never break the page
  }
}

/** Fire a goal at most once per browser for this key (e.g. one purchase per order). */
export function trackOnce(key: string, goal: string, params?: Params) {
  try {
    const k = `xmas_goal:${key}`;
    if (localStorage.getItem(k)) return;
    localStorage.setItem(k, "1");
  } catch {
    // no storage: still send it
  }
  track(goal, params);
}

/** DataFast's visitor and session ids, for revenue attribution on the Stripe session. */
export function datafastIds(): { visitorId?: string; sessionId?: string } {
  if (typeof document === "undefined") return {};
  const get = (name: string) => {
    const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return m ? decodeURIComponent(m[1]!) : undefined;
  };
  const visitorId = get("datafast_visitor_id");
  const sessionId = get("datafast_session_id");
  return { ...(visitorId ? { visitorId } : {}), ...(sessionId ? { sessionId } : {}) };
}
