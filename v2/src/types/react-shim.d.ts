/* Minimalne typy React (środowisko bez rejestru npm – brak @types/react). Komponenty to cienkie widoki,
   reguły i dane mają pełne typy w core/*. Po dodaniu @types/react ten plik można usunąć. */
declare module 'react' {
  export type ReactNode = any;
  export type FC<P = {}> = (p: P & { children?: ReactNode }) => ReactNode;
  export const Fragment: any;
  export function createElement(t: any, p?: any, ...c: any[]): any;
  export function useState<T>(v: T | (() => T)): [T, (v: T | ((p: T) => T)) => void];
  export function useEffect(f: () => void | (() => void), d?: any[]): void;
  export function useLayoutEffect(f: () => void | (() => void), d?: any[]): void;
  export function useRef<T>(v: T): { current: T };
  export function useMemo<T>(f: () => T, d: any[]): T;
}
declare module 'react-dom' { export function flushSync<T>(f: () => T): T; }
declare module 'react-dom/client' {
  export interface Root { render(n: any): void; unmount(): void }
  export function createRoot(el: Element): Root;
}
declare module 'react/jsx-runtime' { export const jsx: any, jsxs: any, Fragment: any; }
declare namespace JSX {
  interface IntrinsicElements { [tag: string]: any }
  interface Element { [k: string]: any }
  interface ElementChildrenAttribute { children: {} }
  interface IntrinsicAttributes { key?: any }
}
