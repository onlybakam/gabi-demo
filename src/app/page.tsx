// This page is a Server Component. It runs on Omega's compute, not in the
// browser, which is what lets it read three things the client can't:
//
//   1. The viewer's identity, from Omega's HttpOnly access-control cookie.
//   2. Which environment and deployment is serving the request — Omega injects
//      OMEGA_ENVIRONMENT_NAME and OMEGA_CP_DEPLOYMENT_ID automatically.
//   3. Environment variables we set ourselves with `aws omega var set`.
//
// Everything interactive lives in <Home>, a client component. This is the
// ordinary Next.js server/client split — nothing Omega-specific about it.

import { getViewer } from "@/lib/identity";
import { getEnvBadge } from "@/lib/environment";
import Home from "@/components/Home";

export default async function Page() {
  const viewer = await getViewer();
  const env = getEnvBadge();

  // A server-side log line, so `aws omega logs get` has something to show.
  // stdout from server rendering lands in CloudWatch automatically — we didn't
  // configure a log group, an agent, or a retention policy. Tagged [gabi] so
  // it's easy to filter out of the framework's own chatter.
  console.log(
    `[gabi] home rendered — viewer=${viewer?.firstName ?? "anonymous"} env=${
      env.kind
    } deployment=${env.deploymentId ?? "local"}`,
  );

  // ---------------------------------------------------------------------------
  // DEMO BREAKAGE — remove this block to restore the page.
  //
  // The build succeeds: reading cookies() in getViewer() above already opted
  // this route into dynamic rendering, so nothing here runs at build time. It
  // runs once per request on Omega's compute, which is the point — a green
  // deployment that serves a 500.
  //
  // Logged before throwing so `aws omega logs get` shows the cause, not just
  // Next.js's digest. stdout and stderr both land in CloudWatch.
  // ---------------------------------------------------------------------------
  console.error(
    `[gabi] render failed — viewer=${viewer?.firstName ?? "anonymous"} env=${
      env.kind
    } deployment=${env.deploymentId ?? "local"}`,
  );

  throw new Error("[gabi] deliberately broken SSR render (demo)");

  return <Home firstName={viewer?.firstName ?? null} env={env} />;
}
