// A thin bar across the top of the screen naming the environment and the
// deployment serving the page. Deliberately plain: the app itself is one red
// word on white, and this must not compete with it.
//
// Why the deployment ID is on screen: a rollback keeps the same URL, so without
// an ID the room has to take your word for it that anything changed.

import type { EnvBadge } from "@/lib/environment";

export default function EnvBanner({ env }: { env: EnvBadge }) {
  return (
    <div
      className={`${env.bar} flex items-center justify-center gap-3 px-4 py-1.5 text-center text-xs font-semibold uppercase tracking-widest`}
    >
      <span>{env.label}</span>
      {env.deploymentId && (
        <span className="font-mono font-normal normal-case tracking-normal opacity-80">
          {env.deploymentId}
        </span>
      )}
    </div>
  );
}
