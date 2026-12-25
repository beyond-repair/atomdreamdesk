import { ROLES } from "@/lib/floor/catalog";
import type { Bot } from "@/lib/floor/types";

export function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}

export function formatClock(seconds: number) {
  const s = ((Math.floor(seconds) % 86400) + 86400) % 86400;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return [h, m, sec].map((part) => String(part).padStart(2, "0")).join(":");
}

export function formatSpan(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  const sec = s % 60;
  if (m > 0) return `${m}m ${sec}s`;
  return `${sec}s`;
}

export function compact(n: number) {
  const v = Math.max(0, Math.floor(n));
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}m`;
  if (v >= 10_000) return `${Math.round(v / 1000)}k`;
  if (v >= 1000) return `${(v / 1000).toFixed(1)}k`;
  return String(v);
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.trim().slice(0, 2).toUpperCase() || "—";
}

export function progressOf(bot: Bot) {
  if (bot.status === "dream") {
    const total = ROLES[bot.roleId]?.dream.length ?? 1;
    return (bot.dreamBeat / total) * 100;
  }
  if (bot.beats.length === 0) return 0;
  return (bot.beat / bot.beats.length) * 100;
}

export function slot(index: number, count: number) {
  if (count <= 1) return { x: 50, y: 54 };
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
  return {
    x: 50 + Math.cos(angle) * 36,
    y: 54 + Math.sin(angle) * 32,
  };
}
