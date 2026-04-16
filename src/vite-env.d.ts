/// <reference types="vite/client" />

/**
 * UNIFIED TYPE POLYFILL
 * This is a declaration script (no top-level imports/exports).
 * It provides definitions for both the 'react' module and global JSX.
 */

declare module 'react' {
    export type ReactNode = any;
    export type ReactElement<P = any, T = any> = any;
    export type FC<P = {}> = (props: P) => any;
    export type ChangeEvent<T = any> = any;
    export type SetStateAction<S> = any;
    export type Dispatch<A> = any;
    export type CSSProperties = any;
    export interface RefObject<T> { readonly current: T | null; }

    export function useState<S>(initialState: S | (() => S)): [S, Dispatch<SetStateAction<S>>];
    export function useEffect(effect: () => void | (() => void | undefined), deps?: ReadonlyArray<any>): void;
    export function useRef<T>(initialValue: T): { current: T };
    export function useCallback<T extends (...args: any[]) => any>(callback: T, deps: ReadonlyArray<any>): T;
    export function useMemo<T>(factory: () => T, deps: ReadonlyArray<any> | undefined): T;
    export function useReducer<R extends any, I>(reducer: R, initializerArg: I, initializer?: (arg: I) => any): [any, Dispatch<any>];

    export const memo: any;
    export const forwardRef: any;

    const React: any;
    export default React;
}

declare module 'react/jsx-runtime' {
    export const jsx: any;
    export const jsxs: any;
    export const Fragment: any;
}

declare module 'react-dom' {
    const ReactDOM: any;
    export default ReactDOM;
}

declare module 'react-dom/client' {
    export function createRoot(container: any): any;
}

declare module 'react-router';
declare module 'lucide-react';
declare module 'sonner';
declare module 'swiper';
declare module 'swiper/react';
declare module 'swiper/modules';
declare module 'qrcode.react';
declare module 'react-colorful';
declare module 'react-responsive-masonry';
declare module 'framer-motion';
declare module 'motion';
declare module 'clsx';
declare module 'tailwind-merge';
declare module 'class-variance-authority';
declare module 'react-konva';
declare module 'konva';

declare namespace JSX {
    interface IntrinsicElements {
        [elemName: string]: any;
    }
    interface Element extends any { }
    interface ElementClass extends any { }
    interface IntrinsicAttributes extends any { }
}

declare namespace React {
    type ReactNode = any;
    type FC<T = any> = any;
    type ChangeEvent<T = any> = any;
    type SetStateAction<S> = any;
    type Dispatch<A> = any;
    type CSSProperties = any;
}
