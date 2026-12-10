import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import GreekWarrior from "./GreekWarrior";
import StudioEnvironment from "./StudioEnvironment";
import { CAMERA } from "./sculptureConfig";

const COARSE = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches; // phones/tablets: lower pixel ratio

// Directional lights give the clear-coat its crisp highlights. The key light drifts a little with the pointer.
function LightRig({ reducedMotion }) {
  const key = useRef();
  const pointerX = useRef(0);
  const pointerY = useRef(0);
  const fill = useRef();
  useEffect(() => {
    if (reducedMotion) return undefined;
    const onMove = (e) => { if (e.pointerType !== "touch") { pointerX.current = (e.clientX / window.innerWidth) * 2 - 1; pointerY.current = (e.clientY / window.innerHeight) * 2 - 1; } };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  useFrame((_, delta) => {
    if (!key.current) return;
    const k = Math.min(1, delta * 2.5);
    key.current.position.x += (4 + pointerX.current * 1.8 - key.current.position.x) * k;
    key.current.position.y += (5 - pointerY.current * 1.2 - key.current.position.y) * k; // light follows the pointer: highlights slide over the metal
    if (fill.current) fill.current.position.x += (-5 - pointerX.current * 1.0 - fill.current.position.x) * k;
  });

  return (
    <>
      <directionalLight ref={key} position={[4, 5, 5]} intensity={1.6} color="#ffffff" />
      <directionalLight ref={fill} position={[-5, 1.5, 3]} intensity={0.6} color="#eef2f5" />
      <directionalLight position={[0, 3, -5]} intensity={1.4} color="#ffffff" />
    </>
  );
}

/** Default export so Hero can lazy-load the whole 3D bundle after first paint. */
export default function HeroScene({ reducedMotion, onReady }) {
  return (
    <Canvas
      camera={CAMERA}
      dpr={[1, COARSE ? 1.25 : 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <StudioEnvironment />
        <GreekWarrior reducedMotion={reducedMotion} onReady={onReady} />
      </Suspense>
      <LightRig reducedMotion={reducedMotion} />
    </Canvas>
  );
}
