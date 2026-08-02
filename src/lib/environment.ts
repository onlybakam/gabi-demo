// Which environment and which deployment is serving this request?
//
// Omega injects these into the compute environment automatically — we didn't
// set them with `aws omega var set` and they aren't in omega.jsonc. That's the
// point worth making on stage: the platform tells the app where it's running.
//
//   OMEGA_ENVIRONMENT_NAME  -> "production" | "preview"
//   OMEGA_CP_DEPLOYMENT_ID  -> e.g. "ler1dsq0si"
//
// The deployment ID is the useful one for a demo. A rollback doesn't change the
// URL — production is production — so the only honest on-screen evidence that
// you're looking at a different build is the ID changing.

export type EnvKind = "production" | "preview" | "local";

export type EnvBadge = {
  kind: EnvKind;
  label: string; // what the banner says
  deploymentId: string | null; // short form, for the banner
  // A variable *we* set with `aws omega var set`, shown separately from the
  // platform-injected values so the room can see which is which.
  customVar: { name: string; value: string } | null;
  // Tailwind classes, kept here so the banner component stays dumb.
  bar: string;
  wash: string;
};

// Colors were picked by measurement, not vibe. Two constraints fight here: the
// washes must differ enough to read when you switch tabs *sequentially* (you
// never see them side by side on stage), while staying quiet enough that the
// giant red word stays the loudest thing on screen.
//
// Cool blue = production, warm amber = preview. That pairing survives a
// washed-out projector and doesn't rely on hue alone, since the banner also
// carries a text label for anyone who can't separate the two by color.
//
//   wash pair  : deltaE 10.2  (>10 reads as clearly different, not "did it change?")
//   banner bars: deltaE 82.6  (unmistakable)
//   red word on either wash : >= 4.17:1
//   body text on either wash: >= 15:1
const STYLES: Record<EnvKind, { label: string; bar: string; wash: string }> = {
  // Navy reads as "settled, live". Deliberately not green — green next to the
  // app's red (#e81010) looks like a holiday card.
  production: {
    label: "Producción",
    bar: "bg-[#12314f] text-white",
    wash: "bg-[#eef3f9]",
  },
  // Amber reads as "work in progress" and survives a bad projector.
  preview: {
    label: "Vista previa",
    bar: "bg-[#a35907] text-white",
    wash: "bg-[#fdf6ea]",
  },
  local: {
    label: "Local",
    bar: "bg-[#4b5563] text-white",
    wash: "bg-white",
  },
};

export function getEnvBadge(): EnvBadge {
  const raw = process.env.OMEGA_ENVIRONMENT_NAME?.toLowerCase();
  const kind: EnvKind =
    raw === "production" ? "production" : raw === "preview" ? "preview" : "local";

  const id = process.env.OMEGA_CP_DEPLOYMENT_ID ?? null;

  // Two kinds of configuration meet here, and the difference is the point.
  //
  // The values above are injected by the platform: Omega tells the app where it
  // is running. GABI_ENV_LABEL is *ours* — set per environment with
  // `aws omega var set GABI_ENV_LABEL "..." --env preview`, and deliberately
  // left unset in production.
  //
  // We surface it as its own labeled item rather than silently swapping the
  // environment name, because a value that quietly replaces another teaches the
  // room nothing. Shown as `GABI_ENV_LABEL=...`, it's obvious that the app is
  // reading configuration it was handed at deploy time.
  //
  // Same build, same code, different config per environment, and no
  // `if (isProduction)` anywhere in the app.
  const custom = process.env.GABI_ENV_LABEL?.trim();

  return {
    kind,
    deploymentId: id,
    customVar: custom ? { name: "GABI_ENV_LABEL", value: custom } : null,
    ...STYLES[kind],
  };
}
