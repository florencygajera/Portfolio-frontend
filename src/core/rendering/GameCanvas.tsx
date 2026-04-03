import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, Sky } from "@react-three/drei";
import { GameScene } from "../../app/GameScene";

export const GameCanvas = (): JSX.Element => {
  return (
    <Canvas
      className="game-canvas"
      shadows
      camera={{ fov: 55, position: [0, 7, 12], near: 0.1, far: 500 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#a9d6ff"]} />
      <fog attach="fog" args={["#a9d6ff", 70, 160]} />
      <ambientLight intensity={0.5} />
      <directionalLight
        castShadow
        intensity={1.2}
        position={[20, 30, 10]}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <Sky sunPosition={[10, 8, -5]} />
      <GameScene />
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
    </Canvas>
  );
};