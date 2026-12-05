declare global {
    namespace AsyncContext {
        class Variable<T> {
            constructor(options?: { name?: string; defaultValue?: T });
            get(): T | undefined;
            run<R>(value: T, fn: (...args: any[]) => R, ...args: any[]): R;
        }
        class Snapshot {
            constructor();
            run<R>(fn: (...args: any[]) => R, ...args: any[]): R;
            static wrap<T, R>(fn: (this: T, ...args: any[]) => R): (this: T, ...args: any[]) => R;
        }
    }
}
export const wrapWithAsyncContext = (
    typeof AsyncContext !== "undefined" && typeof AsyncContext.Snapshot === "function" ? <T extends (...args: any[]) => any>(e: T): T => e && (AsyncContext.Snapshot.wrap(e) as unknown as T) : <T extends (...args: any[]) => any>(e: T): T => e
);
  
