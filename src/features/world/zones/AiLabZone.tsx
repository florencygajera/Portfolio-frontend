import { Instances, Instance, Text } from "@react-three/drei";

const AiLabZone = (): JSX.Element => {
  return (
    <group position={[18, 0, 28]}>
      <mesh castShadow position={[0, 2.5, 0]}>
        <cylinderGeometry args={[5.2, 5.8, 5, 12]} />
        <meshStandardMaterial color="#2f4858" roughness={0.6} metalness={0.2} />
      </mesh>

      <mesh castShadow position={[0, 5.3, 0]}>
        <coneGeometry args={[5.8, 2.8, 12]} />
        <meshStandardMaterial color="#3b6978" roughness={0.5} />
      </mesh>

      <Instances limit={48} position={[0, 6.1, 0]}>
        <sphereGeometry args={[0.22, 10, 10]} />
        <meshStandardMaterial color="#9be7ff" emissive="#4dd0e1" emissiveIntensity={0.35} />
        {Array.from({ length: 28 }).map((_, idx) => {
          const angle = (idx / 28) * Math.PI * 2;
          const radius = 4 + (idx % 3) * 0.8;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = (idx % 5) * 0.25;
          return <Instance key={idx} position={[x, y, z]} />;
        })}
      </Instances>

      <Text fontSize={1.1} color="#f1f5f9" position={[0, 8, 0]}>
        AI Projects Core
      </Text>
    </group>
  );
};

export default AiLabZone;