// A thin bar across the top of the screen naming the environment, the
// deployment serving the page, and who is signed in. Deliberately plain: the
// app itself is one red word on white, and this must not compete with it.
//
// All three facts live in one strip on purpose. On stage the question is "how
// is this URL different from that one?", and the answer is right here:
// environment, exact build, and viewer.
//
// Why the deployment ID is on screen: a rollback keeps the same URL, so without
// an ID the room has to take your word for it that anything changed.
//
// Why the viewer is here rather than in the subtitle: as grey subtitle text it
// read as part of the tagline and vanished on a projector.

import type { EnvBadge } from "@/lib/environment";

export default function EnvBanner({
  env,
  firstName,
}: {
  env: EnvBadge;
  firstName: string | null;
}) {
  return (
    <div
      className={`${env.bar} flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-1.5 text-center text-xs font-semibold uppercase tracking-widest`}
    >
      <span>{env.label}</span>

      {env.deploymentId && (
        <span className="font-mono font-normal normal-case tracking-normal opacity-80">
          {env.deploymentId}
        </span>
      )}

      {/* Only rendered on a gated environment. On public production there is no
          access-control cookie, so there is nobody to name. */}
      {firstName && (
        <span className="normal-case tracking-normal">
          <span className="opacity-70">·</span>{" "}
          <span aria-hidden="true">👤</span> {firstName}
        </span>
      )}

      {/* A variable we set ourselves, shown as NAME=value so it's unmistakably
          app configuration rather than a hardcoded string. Absent in production
          because we never set it there. */}
      {env.customVar && (
        <span className="font-mono text-[11px] font-normal normal-case tracking-normal opacity-80">
          <span className="opacity-70">·</span> {env.customVar.name}=
          {env.customVar.value}
        </span>
      )}
    </div>
  );
}
