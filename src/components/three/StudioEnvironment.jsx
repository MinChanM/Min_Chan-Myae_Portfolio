import { Environment, Lightformer } from "@react-three/drei";
import { ENV_INTENSITY } from "./sculptureConfig";

// A procedural photo-studio built from light panels, so reflections on the chrome are
// designed rather than downloaded (no network request, fully tunable).
// Dark-grey "room" + bright softboxes gives the contrast silver needs
// without black holes or blown-out white.
export default function StudioEnvironment() {
  return (
    <Environment resolution={512} frames={1} environmentIntensity={ENV_INTENSITY}>
      <color attach="background" args={["#2f3236"]} />
      {/* soft key: large overhead box, slightly in front */}
      <Lightformer form="rect" intensity={5} position={[0, 5, 3]} rotation-x={Math.PI / 2.6} scale={[12, 5, 1]} />
      {/* key side: tall strip front-left */}
      <Lightformer form="rect" intensity={4} position={[-6, 1, 3]} rotation-y={Math.PI / 2.4} scale={[3, 8, 1]} />
      {/* fill: broad, dim, front-right */}
      <Lightformer form="rect" intensity={1.6} position={[6, 0.5, 3.5]} rotation-y={-Math.PI / 2.4} scale={[5, 8, 1]} />
      {/* rim / separation: strips behind and to both sides */}
      <Lightformer form="rect" intensity={5} position={[-5, 2, -5]} rotation-y={Math.PI / 4} scale={[2, 9, 1]} />
      <Lightformer form="rect" intensity={5} position={[5, 2, -5]} rotation-y={-Math.PI / 4} scale={[2, 9, 1]} />
      {/* floor bounce so the underside is not dead */}
      <Lightformer form="rect" intensity={0.5} position={[0, -4, 1]} rotation-x={-Math.PI / 2} scale={[14, 10, 1]} />
    </Environment>
  );
}
