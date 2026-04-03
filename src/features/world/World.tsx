import { lazy, Suspense, useMemo } from "react";
import { Text } from "@react-three/drei";
import { WORLD_ZONES } from "./worldData";

const AiLabZone = lazy(() => import("./zones/AiLabZone"));

const Ground = () => (
  <group>
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 30]}>
      <planeGeometry args={[180, 180, 1, 1]} />
      <meshStandardMaterial color="#6a8f4f" roughness={1} />
    </mesh>

    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 40]}>
      <ringGeometry args={[11.2, 17.4, 96]} />
      <meshStandardMaterial color="#8b6d4b" roughness={0.95} />
    </mesh>

    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 40]}>
      <ringGeometry args={[12.4, 16.2, 96]} />
      <meshStandardMaterial color="#5d4732" roughness={0.9} />
    </mesh>
  </group>
);

const ArenaFence = () => {
  const posts = useMemo(() => {
    const points: Array<[number, number, number, number]> = [];
    const count = 80;
    const radiusX = 30;
    const radiusZ = 22;

    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2;
      const x = Math.cos(angle) * radiusX;
      const z = 40 + Math.sin(angle) * radiusZ;
      points.push([x, 0.8, z, angle]);
    }

    return points;
  }, []);

  return (
    <group>
      {posts.map(([x, y, z], idx) => (
        <mesh key={`post_${idx}`} position={[x, y, z]} castShadow>
          <boxGeometry args={[0.25, 1.6, 0.25]} />
          <meshStandardMaterial color="#6f4e37" roughness={0.85} />
        </mesh>
      ))}

      {[0.45, 1].map((railY) =>
        posts.map(([x, _y, z, angle], idx) => (
          <mesh key={`rail_${railY}_${idx}`} position={[x, railY, z]} rotation={[0, -angle, 0]} castShadow>
            <boxGeometry args={[1.5, 0.12, 0.12]} />
            <meshStandardMaterial color="#7a5a40" roughness={0.8} />
          </mesh>
        ))
      )}
    </group>
  );
};

const LandmarkStructures = () => {
  return (
    <group>
      <mesh castShadow position={[0, 1.5, 0]}>
        <cylinderGeometry args={[5, 6, 3, 12]} />
        <meshStandardMaterial color="#c77f4f" roughness={0.78} />
      </mesh>
      <mesh castShadow position={[0, 4, 0]}>
        <coneGeometry args={[6.2, 2.2, 12]} />
        <meshStandardMaterial color="#6c4f3d" roughness={0.86} />
      </mesh>

      <mesh castShadow position={[-30, 2, -10]}>
        <boxGeometry args={[10, 4, 8]} />
        <meshStandardMaterial color="#d8e2dc" roughness={0.72} />
      </mesh>
      <mesh castShadow position={[-30, 4.3, -10]}>
        <coneGeometry args={[7.2, 2.4, 4]} />
        <meshStandardMaterial color="#8f6f52" roughness={0.84} />
      </mesh>

      <mesh castShadow position={[30, 2.4, -12]}>
        <boxGeometry args={[14, 4.8, 10]} />
        <meshStandardMaterial color="#d3d3d3" roughness={0.74} />
      </mesh>
      <mesh castShadow position={[30, 5.3, -12]}>
        <coneGeometry args={[9.5, 2.8, 4]} />
        <meshStandardMaterial color="#6c584c" roughness={0.88} />
      </mesh>

      <mesh castShadow position={[-36, 3.2, 26]}>
        <coneGeometry args={[7, 7.8, 5]} />
        <meshStandardMaterial color="#8d99ae" roughness={0.85} />
      </mesh>

      <mesh castShadow position={[38, 2.2, 20]}>
        <boxGeometry args={[7, 4.4, 2.2]} />
        <meshStandardMaterial color="#5a7d7c" roughness={0.78} />
      </mesh>
    </group>
  );
};

export const World = () => {
  return (
    <group>
      <Ground />
      <ArenaFence />
      <LandmarkStructures />

      {WORLD_ZONES.map((zone) => (
        <group key={zone.id} position={zone.position}>
          <mesh receiveShadow position={[0, 0.05, 0]}>
            <cylinderGeometry args={[zone.radius, zone.radius, 0.1, 48]} />
            <meshStandardMaterial color={zone.color} transparent opacity={0.22} />
          </mesh>
          <mesh position={[0, 1.7, 0]} castShadow>
            <cylinderGeometry args={[0.25, 0.38, 3.4, 16]} />
            <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={0.25} />
          </mesh>
          <Text
            fontSize={0.95}
            color="#0f172a"
            anchorX="center"
            anchorY="middle"
            position={[0, 3.7, 0]}
          >
            {zone.title}
          </Text>
        </group>
      ))}

      <Suspense fallback={null}>
        <AiLabZone />
      </Suspense>
    </group>
  );
};