import { createFileRoute, Navigate } from "@tanstack/react-router";
import { GROK_PROVIDERS, signIn } from "@/lib/auth/client";
import { useSettledUser } from "@/components/floor/Account";

export const Route = createFileRoute("/login")({ component: Login });

const ORDER = ["grok-x", "grok-google"];

function Login() {
  const { user, isPending } = useSettledUser();
  if (isPending) {
    return (
      <main className="grid min-h-dvh place-items-center bg-void p-6 text-ink">
        <div className="h-11 w-full max-w-sm animate-pulse rounded-md bg-raised" />
      </main>
    );
  }
  if (user) return <Navigate to="/" />;
  const providers = [...GROK_PROVIDERS].sort(
    (a, b) => ORDER.indexOf(a.providerId) - ORDER.indexOf(b.providerId),
  );
  return (
    <main className="grid min-h-dvh place-items-center bg-void p-6 text-ink">
      <div className="flex w-full max-w-sm flex-col gap-4">
        <div>
          <p className="font-mono text-xs tracking-widest text-mute uppercase">Grok Floor</p>
          <h1 className="mt-2 text-2xl font-medium text-balance">Sign in</h1>
          <p className="mt-2 text-sm text-pretty text-mute">
            Use X, or the Google login on your Grok account. If you opened this from Grok, that account is already on and you will not see this page.
          </p>
          <p className="mt-2 text-sm text-pretty text-mute">
            This tells the floor who you are. It does not hand over X posting keys. Those stay in Grok Bot.
          </p>
        </div>
        {providers.map((provider) => (
          <button
            key={provider.providerId}
            type="button"
            onClick={() => signIn(provider.providerId, { callbackURL: "/" })}
            className={
              provider.providerId === "grok-x"
                ? "h-11 rounded-md bg-phosphor px-3 text-sm font-medium text-void"
                : "h-11 rounded-md border border-line bg-panel px-3 text-sm font-medium text-ink"
            }
          >
            Continue with {provider.label}
          </button>
        ))}
      </div>
    </main>
  );
}
