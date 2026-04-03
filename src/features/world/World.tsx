import { lazy, Suspense } from "react";
import { Text } from "@react-three/drei";
import { WORLD_ZONES } from "./worldData";

const AiLabZone = lazy(() => import("./zones/AiLabZone"));

const Ground = (): JSX.Element => (
  <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 30]}>
    <planeGeometry args={[180, 180, 40, 40]} />
    <meshStandardMaterial color="#8ccf7e" roughness={1} />
  </mesh>
);

export const World = (): JSX.Element => {
  return (
    <group>
      <Ground />

      {WORLD_ZONES.map((zone) => (
        <group key={zone.id} position={zone.position}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[zone.radius, zone.radius, 0.1, 32]} />
            <meshStandardMaterial color={zone.color} transparent opacity={0.22} />
          </mesh>
          <mesh position={[0, 1.6, 0]} castShadow>
            <cylinderGeometry args={[0.35, 0.45, 3.2, 8]} />
            <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={0.2} />
          </mesh>
          <Text
            fontSize={1.1}
            color="#102a43"
            anchorX="center"
            anchorY="middle"
            position={[0, 3.5, 0]}
          >
            {zone.title}
          </Text>
        </group>
      ))}

      <mesh castShadow position={[-30, 2, -10]}>
        <boxGeometry args={[10, 4, 8]} />
        <meshStandardMaterial color="#dae1e7" />
      </mesh>

      <mesh castShadow position={[30, 2.5, -12]}>
        <boxGeometry args={[14, 5, 10]} />
        <meshStandardMaterial color="#cbd2d9" />
      </mesh>

      <mesh castShadow position={[-36, 3.2, 26]}>
        <coneGeometry args={[6, 7, 4]} />
        <meshStandardMaterial color="#7f8c8d" roughness={0.85} />
      </mesh>

      <mesh castShadow position={[0, 0.02, 40]}>
        <ringGeometry args={[11, 17, 64]} />
        <meshStandardMaterial color="#2f3542" side={2} />
      </mesh>

      <Suspense fallback={null}>
        <AiLabZone />
      </Suspense>
    </group>
  );
};