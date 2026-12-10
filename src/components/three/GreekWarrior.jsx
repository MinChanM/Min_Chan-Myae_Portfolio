import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, useGLTF } from "@react-three/drei";
import { Box3, MathUtils, MeshPhysicalMaterial, Vector3 } from "three";
import { CHROME, MODEL_URL, MOTION } from "./sculptureConfig";
import { POSES, POSES_NARROW, SECTION_IDS } from "./scenePoses";

const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

/** Greek Warrior — now choreographed by page scroll (see scenePoses.js). */
export default function GreekWarrior({ reducedMotion, onReady }) {
  const { scene: source } = useGLTF(MODEL_URL);
  const { gl, camera, scene, size } = useThree();
  const setFrameloop = useThree((st) => st.setFrameloop);
  const asleep = useRef(false);
  const hiddenFrames = useRef(0);

  const framed = useRef(null);
  const turner = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const cur = useRef({ x: 0, feet: 0.9, s: 0.6, yaw: 0, o: 1, py: 0, pp: 0, env: 0, px: 0, pq: 0 });
  const tops = useRef([]);

  const material = useMemo(() => new MeshPhysicalMaterial(CHROME), []);
  useEffect(() => () => material.dispose(), [material]);

  const { model, normalise, offset } = useMemo(() => {
    const clone = source.clone(true);
    clone.traverse((item) => { if (item.isMesh) item.material = material; });
    const box = new Box3().setFromObject(clone);
    const dims = box.getSize(new Vector3());
    const centre = box.getCenter(new Vector3());
    const k = 1 / dims.y;
    return { model: clone, normalise: k, offset: [-centre.x * k, -box.min.y * k, -centre.z * k] };
  }, [source, material]);

  // Remember where each section starts; re-measure when the page height changes (images loading, resize).
  useEffect(() => {
    const measure = () => {
      tops.current = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : null;
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  // Performance: while the statue is fully hidden (Work / Certificates) stop rendering; wake on scroll.
  useEffect(() => {
    const wake = () => { if (asleep.current) { asleep.current = false; hiddenFrames.current = 0; setFrameloop("always"); } };
    window.addEventListener("scroll", wake, { passive: true });
    return () => window.removeEventListener("scroll", wake);
  }, [setFrameloop]);

  useEffect(() => { onReady?.(); }, [onReady]);

  useFrame((state, delta) => {
    const vh = window.innerHeight;
    const y = window.scrollY;
    const poses = size.width < 900 ? POSES_NARROW : POSES;

    // 1. Work out the target pose from scroll position.
    // Moving from section i-1 to i happens while section i scrolls up from the bottom of the screen to the top.
    let idx = 0, t = 0;
    for (let i = 1; i < tops.current.length; i++) {
      const top = tops.current[i];
      if (top == null) continue;
      if (y + vh * 0.0 >= top) { idx = i; t = 0; continue; }
      const start = top - vh;
      if (y > start) { idx = i - 1; t = smooth(MathUtils.clamp((y - start) / vh, 0, 1)); }
      break;
    }
    const a = poses[idx], b = poses[Math.min(idx + 1, poses.length - 1)];
    if (t === 0 && idx > 0 && y >= (tops.current[idx] ?? 0)) { /* settled on pose idx */ }
    const target = {
      x: lerp(a.x, b.x, t), feet: lerp(a.feet, b.feet, t), s: lerp(a.s, b.s, t),
      yaw: lerp(a.yaw, b.yaw, t), o: lerp(a.o, b.o, t)
    };

    // 2. Ease toward it so the motion feels weighty, not mechanical.
    const c = cur.current;
    const d = reducedMotion ? 60 : MOTION.scrollDamping;
    c.x = MathUtils.damp(c.x, target.x, d, delta);
    c.feet = MathUtils.damp(c.feet, target.feet, d, delta);
    c.s = MathUtils.damp(c.s, target.s, d, delta);
    c.yaw = MathUtils.damp(c.yaw, target.yaw, d, delta);
    c.o = MathUtils.damp(c.o, target.o, d, delta);

    const px = reducedMotion ? 0 : pointer.current.x;
    const py = reducedMotion ? 0 : pointer.current.y;
    const sway = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * MOTION.swaySpeed) * MOTION.swayAmount;
    c.py = MathUtils.damp(c.py, px * MOTION.pointerYaw + sway, MOTION.damping, delta);
    c.pp = MathUtils.damp(c.pp, py * MOTION.pointerPitch, MOTION.damping, delta);
    c.px = MathUtils.damp(c.px, px, MOTION.damping * 0.8, delta);
    c.pq = MathUtils.damp(c.pq, py, MOTION.damping * 0.8, delta);
    c.env = MathUtils.damp(c.env, px * 0.45 + c.yaw * 0.4, MOTION.damping * 0.7, delta);

    // 3. Convert screen fractions to world units at the camera distance.
    const worldH = 2 * camera.position.z * Math.tan(MathUtils.degToRad(camera.fov / 2));
    const worldW = worldH * (size.width / size.height);
    if (framed.current) {
      framed.current.scale.setScalar(c.s * worldH);
      framed.current.position.x = c.x * worldW + c.px * 0.012 * worldW;
      const bob = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * MOTION.floatSpeed) * MOTION.floatAmount * c.s * worldH;
      framed.current.position.y = (0.5 - c.feet) * worldH + bob - c.pq * 0.01 * worldH;
      framed.current.visible = c.o > 0.01;
    }
    if (turner.current) { turner.current.rotation.y = c.yaw + c.py; turner.current.rotation.x = c.pp; }
    scene.environmentRotation.y = c.env;
    gl.domElement.style.opacity = c.o.toFixed(3);

    if (target.o === 0 && c.o < 0.01) {
      if (++hiddenFrames.current > 20) { asleep.current = true; setFrameloop("never"); }
    } else hiddenFrames.current = 0;
  });

  return (
    <group ref={framed}>
      <group ref={turner} position={[0, 0.5, 0]}>
        <group position={[0, -0.5, 0]}>
          <primitive object={model} scale={normalise} position={offset} />
        </group>
      </group>
      <ContactShadows position={[0, 0.002, 0]} scale={2} far={1.2} blur={3.6} opacity={0.5} resolution={512} frames={1} color="#171717" />
    </group>
  );
}

useGLTF.preload(MODEL_URL);
