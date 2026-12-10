import { Suspense, lazy, useCallback, useState } from "react";
import ErrorBoundary from "./ErrorBoundary";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

// One persistent, fixed WebGL canvas behind the whole page; the statue travels between sections as you scroll.
const HeroScene = lazy(() => import("./three/HeroScene"));

export default function StatueLayer() {
  const reducedMotion = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  return (
    <div className={ready ? "statue-layer is-ready" : "statue-layer"} aria-hidden="true">
      <ErrorBoundary>
        <Suspense fallback={null}>
          <HeroScene reducedMotion={reducedMotion} onReady={onReady} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
