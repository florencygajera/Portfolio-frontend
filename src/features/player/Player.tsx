import { Float } from "@react-three/drei";
import { useMemo } from "react";
import { Color } from "three";
import { useGameStore } from "../../core/state/gameStore";

export const Player = (): JSX.Element => {
  const player = useGameStore((state) => state.player);

  const bodyColor = useMemo(() => new Color("#7f5539"), []);

  return (
    <group position={[player.x, player.y, player.z]} rotation={[0, player.heading, 0]}>
      <Float speed={player.moving ? 4 : 1.4} floatIntensity={player.moving ? 0.12 : 0.05}>
        <mesh castShadow receiveShadow position={[0, 1.2, 0]}>
          <boxGeometry args={[1.6, 0.9, 2.4]} />
          <meshStandardMaterial color={bodyColor} roughness={0.8} />
        </mesh>
        <mesh castShadow position={[0, 1.65, 1.1]}>
          <boxGeometry args={[0.9, 0.7, 1.1]} />
          <meshStandardMaterial color="#8d6748" roughness={0.7} />
        </mesh>
        <mesh castShadow position={[0, 1.6, 1.9]}>
          <boxGeometry args={[0.5, 0.45, 0.8]} />
          <meshStandardMaterial color="#8d6748" roughness={0.7} />
        </mesh>
        {[-0.55, 0.55].map((x) =>
          [-0.85, 0.65].map((z) => (
            <mesh key={`${x}_${z}`} castShadow position={[x, 0.45, z]}>
              <boxGeometry args={[0.25, 0.9, 0.25]} />
              <meshStandardMaterial color="#3d2c21" roughness={0.9} />
            </mesh>
          ))
        )}
      </Float>
    </group>
  );
};