export type Status = "live" | "idle" | "dream" | "hold" | "fault";

export type LogKind = "think" | "act" | "done" | "alert" | "order" | "handoff";

export type MobileView = "bots" | "floor" | "deck" | "apps" | "desk" | "build" | "skills";

export interface Mission {
  title: string;
  beats: string[];
}

export interface LogLine {
  id: string;
  clock: number;
  kind: LogKind;
  text: string;
}

export interface FloorEvent {
  id: string;
  clock: number;
  fromId: string;
  toId: string | null;
  text: string;
}

export interface Bot {
  id: string;
  name: string;
  roleId: string;
  status: Status;
  resume: Status;
  autonomy: boolean;
  heat: number;
  load: number;
  tasks: number;
  tokens: number;
  orders: number;
  born: number;
  missionTitle: string;
  beats: string[];
  beat: number;
  dreamBeat: number;
  inbox: Mission[];
  log: LogLine[];
  stride: number;
}

export interface FloorData {
  v: 1;
  bots: Bot[];
  events: FloorEvent[];
  selectedId: string;
  fleetAutonomy: boolean;
  clock: number;
  seq: number;
  series: number[];
}
