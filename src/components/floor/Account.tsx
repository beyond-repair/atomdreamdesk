import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { LogIn } from "lucide-react";
import { UserButton } from "@/lib/auth/gates";
import { useCurrentUserState, type CurrentUserState } from "@/lib/auth/use-current-user";
import { whoami, type AccountLinks } from "@/lib/floor/whoami";
import { useFloor } from "@/lib/floor/store";

export function useSettledUser(): CurrentUserState {
  const state = useCurrentUserState();
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    setSettled(true);
  }, []);
  if (!settled) return { user: null, isPending: true };
  return state;
}

export function AccountChip() {
  const { user, isPending } = useSettledUser();
  const setView = useFloor((state) => state.setView);
  const navigate = useNavigate();
  if (isPending) return <span className="size-11 shrink-0 animate-pulse rounded-md bg-raised" aria-hidden />;
  if (!user) {
    return (
      <button
        type="button"
        aria-label="Sign in"
        onClick={() => navigate({ to: "/login" })}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-line text-ink"
      >
        <LogIn className="size-4" />
      </button>
    );
  }
  const label = user.displayName ?? user.primaryEmail ?? "Account";
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => setView("apps")}
      className="inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-phosphor text-sm font-medium text-phosphor"
    >
      {user.profileImageUrl ? (
        <img src={user.profileImageUrl} alt="" className="size-full object-cover" />
      ) : (
        label.charAt(0).toUpperCase()
      )}
    </button>
  );
}

export function AccountCard() {
  const { user, isPending } = useSettledUser();
  const navigate = useNavigate();
  const [links, setLinks] = useState<AccountLinks | null>(null);

  useEffect(() => {
    if (!user) return;
    let stop = false;
    whoami()
      .then((value) => {
        if (!stop) setLinks(value);
      })
      .catch(() => {
        if (!stop) setLinks(null);
      });
    return () => {
      stop = true;
    };
  }, [user?.id]);

  return (
    <section className="flex flex-col gap-2 border-b border-line p-3">
      <p className="font-mono text-xs tracking-widest text-mute uppercase">Account</p>
      {isPending ? (
        <div className="h-11 animate-pulse rounded-md bg-raised" />
      ) : user ? (
        <>
          <UserButton />
          <p className="text-sm text-pretty text-mute">
            {links?.grok
              ? "This session is your Grok login, the same account Grok Bot uses."
              : links?.x
                ? "This session is your X login."
                : "You are signed in."}{" "}
            {links?.x ? "X identity is on." : "X is not this session."} Posting keys stay in Grok Bot.
          </p>
        </>
      ) : (
        <>
          <p className="text-sm text-pretty text-mute">
            Sign in with X, or with the Google login on your Grok account. Opened from Grok, that account is already used and this stays hidden.
          </p>
          <button
            type="button"
            onClick={() => navigate({ to: "/login" })}
            className="inline-flex h-11 items-center justify-center rounded-md bg-phosphor px-3 text-sm font-medium text-void"
          >
            Sign in
          </button>
        </>
      )}
    </section>
  );
}
