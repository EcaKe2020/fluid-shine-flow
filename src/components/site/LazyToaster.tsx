import { lazy, Suspense, useEffect, useState } from "react";

const Toaster = lazy(() => import("../ui/sonner").then((m) => ({ default: m.Toaster })));

/**
 * The toast host, mounted once the browser is idle. No page needs it for its first paint, and
 * keeping it out of the shared bundle saves every page about 10 KB of compressed JavaScript.
 * Toasts only follow user actions, by which time it is loaded.
 */
export function LazyToaster() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number })
      .requestIdleCallback;
    if (idle) idle(() => setReady(true));
    else window.setTimeout(() => setReady(true), 1500);
  }, []);
  return ready ? (
    <Suspense fallback={null}>
      <Toaster />
    </Suspense>
  ) : null;
}
