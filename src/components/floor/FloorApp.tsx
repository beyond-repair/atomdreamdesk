import { Activity, Blocks, Hammer, Library } from "lucide-react";
import { cn } from "@/lib/cn";
import { useFloor } from "@/lib/floor/store";
import type { MobileView } from "@/lib/floor/types";
import { Apps } from "@/components/floor/Apps";
import { Office } from "@/components/floor/Office";
import { Builder } from "@/components/floor/Builder";
import { Skills } from "@/components/floor/Skills";
import { AccountChip } from "@/components/floor/Account";
import { Button } from "@/components/ui/button";

const VIEWS: { id: MobileView; label: string; icon: typeof Activity }[] = [
  { id: "floor", label: "People", icon: Activity },
  { id: "build", label: "Build", icon: Hammer },
  { id: "skills", label: "Skills", icon: Library },
  { id: "apps", label: "Apps", icon: Blocks },
];

export function FloorApp() {
  const view = useFloor((state) => state.view);
  const setView = useFloor((state) => state.setView);
  const shown = view === "build" || view === "skills" || view === "apps" ? view : "floor";

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-void text-ink">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line px-3 md:gap-3 md:px-4">
        <img src="/favicon.svg" alt="" className="size-8 shrink-0" />
        <h1 className="shrink-0 text-base font-semibold tracking-wide whitespace-nowrap">
          <span className="hidden text-mute sm:inline">GROK </span>
          <span className="text-phosphor">FLOOR</span>
        </h1>
        <p className="hidden min-w-0 flex-1 truncate font-mono text-xs text-mute lg:block">
          Proposals stay on the board
        </p>
        <div className="ml-auto hidden min-w-0 items-center gap-2 overflow-x-auto md:flex">
          {VIEWS.map((item) => (
            <Button
              key={item.id}
              variant={shown === item.id ? "primary" : "line"}
              aria-pressed={shown === item.id}
              onClick={() => setView(item.id)}
            >
              {item.label}
            </Button>
          ))}
          <AccountChip />
        </div>
        <div className="ml-auto md:hidden">
          <AccountChip />
        </div>
      </header>
      <div className={cn("min-h-0 flex-1 flex-col", shown === "floor" ? "flex" : "hidden")}>
        <Office />
      </div>
      <div className={cn("min-h-0 flex-1 flex-col", shown === "build" ? "flex" : "hidden")}>
        <Builder />
      </div>
      <div className={cn("min-h-0 flex-1 flex-col", shown === "skills" ? "flex" : "hidden")}>
        <Skills />
      </div>
      <div className={cn("min-h-0 flex-1 flex-col", shown === "apps" ? "flex" : "hidden")}>
        <Apps />
      </div>
      <nav className="grid h-16 shrink-0 grid-cols-4 border-t border-line bg-panel md:hidden" aria-label="Floor sections">
        {VIEWS.map((item) => {
          const Icon = item.icon;
          const active = shown === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={() => setView(item.id)}
              className={cn("flex flex-col items-center justify-center gap-1 text-xs", active ? "text-phosphor" : "text-mute")}
            >
              <Icon className="size-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
