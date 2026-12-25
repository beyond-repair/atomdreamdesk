import { create } from "zustand";
import { APPS_KEY, type CustomConnector } from "@/lib/floor/integrations";

export interface FloorCall {
  id: string;
  clock: number;
  botId: string;
  botName: string;
  connectorId: string;
  connectorName: string;
  text: string;
}

interface AppsData {
  connected: string[];
  custom: CustomConnector[];
  calls: FloorCall[];
}

interface AppsState extends AppsData {
  ready: boolean;
  hydrate: () => void;
  toggle: (id: string) => void;
  addCustom: (name: string, url: string) => string | null;
  removeCustom: (id: string) => void;
  recordCall: (call: Omit<FloorCall, "id">) => void;
}

function persist(data: AppsData) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(APPS_KEY, JSON.stringify(data));
  } catch {
    /* quota or private mode */
  }
}

function load(): AppsData {
  if (typeof window === "undefined") return { connected: [], custom: [], calls: [] };
  try {
    const raw = localStorage.getItem(APPS_KEY);
    if (!raw) return { connected: [], custom: [], calls: [] };
    const parsed = JSON.parse(raw) as Partial<AppsData>;
    return {
      connected: Array.isArray(parsed.connected) ? parsed.connected.filter((id) => typeof id === "string") : [],
      custom: Array.isArray(parsed.custom)
        ? parsed.custom.filter((item) => item && typeof item.id === "string" && typeof item.name === "string" && typeof item.url === "string")
        : [],
      calls: Array.isArray(parsed.calls)
        ? parsed.calls
            .filter(
              (item) =>
                item &&
                typeof item.id === "string" &&
                typeof item.text === "string" &&
                typeof item.botName === "string" &&
                typeof item.connectorId === "string",
            )
            .slice(0, 12)
        : [],
    };
  } catch {
    return { connected: [], custom: [], calls: [] };
  }
}

export const useApps = create<AppsState>((set, get) => ({
  connected: [],
  custom: [],
  calls: [],
  ready: false,
  hydrate: () => {
    if (get().ready) return;
    set({ ...load(), ready: true });
  },
  toggle: (id) => {
    const state = get();
    const connected = state.connected.includes(id) ? state.connected.filter((item) => item !== id) : [...state.connected, id];
    const next = { connected, custom: state.custom, calls: state.calls };
    persist(next);
    set(next);
  },
  addCustom: (name, url) => {
    const cleanName = name.trim().slice(0, 40);
    const cleanUrl = url.trim().slice(0, 180);
    if (!cleanName || !cleanUrl) return null;
    const state = get();
    const id = `custom-${state.calls.length}-${cleanName.length}-${state.custom.length}-${Math.floor(performance.now())}`;
    const custom = [...state.custom, { id, name: cleanName, url: cleanUrl }];
    const connected = [...state.connected, id];
    const next = { connected, custom, calls: state.calls };
    persist(next);
    set(next);
    return id;
  },
  removeCustom: (id) => {
    const state = get();
    const next = {
      connected: state.connected.filter((item) => item !== id),
      custom: state.custom.filter((item) => item.id !== id),
      calls: state.calls,
    };
    persist(next);
    set(next);
  },
  recordCall: (call) => {
    const state = get();
    const entry: FloorCall = { ...call, id: `c${call.clock}-${call.connectorId}` };
    const calls = [entry, ...state.calls.filter((item) => item.id !== entry.id)].slice(0, 12);
    const next = { connected: state.connected, custom: state.custom, calls };
    persist(next);
    set({ calls });
  },
}));
