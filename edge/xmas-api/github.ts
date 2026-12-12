// Start the render workflow as soon as an order is ready for it, instead of waiting on
// GitHub's cron (which runs late or skips runs when GitHub is busy).
//
// Secret (fillsign Supabase secrets): XMAS_GITHUB_DISPATCH_TOKEN, a fine-grained token on
// this repository only, with "Actions: read and write". Without it the cron still renders.

import { env } from "./db";

const REPO = "capemountco-cell/Ourchristmasstory";

export async function dispatchRender(): Promise<boolean> {
  const token = env("XMAS_GITHUB_DISPATCH_TOKEN");
  if (!token) return false;
  const res = await fetch(
    `https://api.github.com/repos/${REPO}/actions/workflows/render.yml/dispatches`,
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        accept: "application/vnd.github+json",
        "x-github-api-version": "2022-11-28",
        "user-agent": "xmas-api",
      },
      body: JSON.stringify({ ref: "main" }),
    },
  );
  if (!res.ok) {
    console.error(`render dispatch ${res.status}: ${(await res.text()).slice(0, 200)}`);
    return false;
  }
  console.log("render workflow dispatched");
  return true;
}
