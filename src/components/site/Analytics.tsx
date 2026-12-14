import { useEffect } from "react";

import { consent } from "@/lib/consent";

const SCRIPT_ID = "datafast-analytics";

/** DataFast analytics: injected only once the visitor allows analytics cookies. */
function load() {
  if (document.getElementById(SCRIPT_ID) || !consent.allows("analytics")) return;
  const s = document.createElement("script");
  s.id = SCRIPT_ID;
  s.defer = true;
  s.setAttribute("data-website-id", "dfid_1JzM3XA8WQns6RwuSGOew");
  s.setAttribute("data-domain", "ourchristmasstory.org");
  s.src = "https://datafa.st/js/script.js";
  document.head.appendChild(s);
}

export function Analytics() {
  useEffect(() => {
    load();
    return consent.subscribe(() => load());
  }, []);
  return null;
}
