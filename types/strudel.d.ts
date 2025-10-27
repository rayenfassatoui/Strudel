declare module '@strudel/core' {
  export function repl(options?: any): any;
  export const controls: any;
  export const Pattern: any;
  export const note: any;
  export const sound: any;
  export const s: any;
  export class Scheduler {
    constructor(options: any);
    setPattern(pattern: any, autostart?: boolean): void;
    start(): void;
    stop(): void;
  }
}

declare module '@strudel/webaudio' {
  export const webaudio: any;
  export const samples: any;
  export function getAudioContext(): AudioContext;
  export function webaudioOutput(options?: any): any;
  export function initAudioOnFirstClick(): Promise<void>;
}

declare module '@strudel/mini' {
  export const mini: any;
}

declare module '@strudel/draw' {
  export const draw: any;
}

declare module '@strudel/transpiler' {
  export const transpiler: any;
}

declare module '@strudel/tonal' {
  export const tonal: any;
}
