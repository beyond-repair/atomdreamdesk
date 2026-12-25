import { useEffect, useRef, useState } from "react";

type ChartModule = typeof import("recharts");

export function Throughput({ series }: { series: number[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mod, setMod] = useState<ChartModule | null>(null);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setWide(el.getBoundingClientRect().width > 24);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!wide || mod) return;
    let live = true;
    import("recharts").then((loaded) => {
      if (live) setMod(loaded);
    });
    return () => {
      live = false;
    };
  }, [wide, mod]);

  const data = series.map((v, i) => ({ i, v }));

  return (
    <div ref={ref} className="h-24 w-full">
      {mod && wide ? (
        <mod.ResponsiveContainer width="100%" height="100%">
          <mod.AreaChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
            <mod.Area
              type="monotone"
              dataKey="v"
              stroke="var(--color-phosphor)"
              fill="var(--color-phosphor)"
              fillOpacity={0.16}
              strokeWidth={1.5}
              isAnimationActive={false}
            />
            <mod.Tooltip
              contentStyle={{
                background: "var(--color-panel)",
                border: "1px solid var(--color-line)",
                borderRadius: 8,
                fontFamily: "var(--font-mono)",
                fontSize: 12,
              }}
              labelStyle={{ display: "none" }}
              itemStyle={{ color: "var(--color-phosphor)" }}
              formatter={(value) => [String(value), "load"]}
            />
          </mod.AreaChart>
        </mod.ResponsiveContainer>
      ) : (
        <div className="flex h-full items-end gap-px" aria-hidden>
          {series.map((value, index) => (
            <div
              key={index}
              className="min-w-0 flex-1 rounded-sm bg-phosphor/80"
              style={{ height: `${Math.max(8, Math.min(100, value))}%` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
