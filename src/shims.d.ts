declare module '@deepseek-ai/cordis' {
  export interface Context {
    effect(fn: () => () => void): void;
    emit(event: string, payload?: unknown): void;
    on(event: string, fn: (payload?: unknown) => void | Promise<void>): void;
    tools: { register(tool: unknown): void };
  }
}
declare module '@deepseek-ai/dsh-tools' {
  export interface ToolParam {
    type: 'string' | 'integer' | 'array';
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    minimum?: number;
    maximum?: number;
    enum?: string[];
    items?: { type: 'string' };
  }
  export interface ToolDef {
    name: string;
    description: string;
    parameters: Record<string, ToolParam>;
    execute(args: Record<string, unknown>): Promise<unknown>;
  }
  export function defineTool(def: ToolDef): ToolDef;
}
declare module 'electron' {
  export class Notification { constructor(o: { title: string; body: string; silent?: boolean }); show(): void; }
  export interface Tray { setImage(img: unknown): void }
  export interface NativeImage {}
}
declare module 'electron-tray-indicator' {
  export function indeterminate(o: { tray: unknown }): () => void;
  export function clean(): void;
}
declare module 'play-sound' {
  interface Player { play(file: string, cb?: (err: Error | null) => void): void }
  export default function player(): Player;
}
