import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { useFrame } from "@react-three/fiber";
import { useGameStore } from "../../core/state/gameStore";

const HORSE_MODEL_URL = "/models/horse.glb";

const getTargetClipName = (clipNames: string[], speed: number): string | null => {
  const absSpeed = Math.abs(speed);
  const lowercaseNames = clipNames.map((name) => name.toLowerCase());

  const findByKeywords = (keywords: string[]): string | null => {
    const index = lowercaseNames.findIndex((name) => keywords.some((keyword) => name.includes(keyword)));
    return index >= 0 ? clipNames[index] : null;
  };

  if (absSpeed < 0.5) return findByKeywords(["idle", "stand"]);
  if (absSpeed < 4) return findByKeywords(["walk"]);
  if (absSpeed < 9) return findByKeywords(["trot", "canter", "run"]);
  return findByKeywords(["gallop", "run", "sprint"]);
};

const HorseModel = ({ speed }: { speed: number }) => {
  const groupRef = useRef<Group>(null);
  const { scene, animations } = useGLTF(HORSE_MODEL_URL);
  const { actions } = useAnimations(animations, groupRef);

  useEffect(() => {
    scene.traverse((obj) => {
      const target = obj as { castShadow?: boolean; receiveShadow?: boolean };
      target.castShadow = true;
      target.receiveShadow = true;
    });
  }, [scene]);

  useEffect(() => {
    const names = Object.keys(actions);
    if (names.length === 0) return;

    const targetName = getTargetClipName(names, speed) ?? names[0];
    const action = actions[targetName];
    if (!action) return;

    for (const clipName of names) {
      const clipAction = actions[clipName];
      if (!clipAction) continue;
      if (clipName === targetName) {
        clipAction.reset();
        clipAction.fadeIn(0.15);
        clipAction.play();
        clipAction.timeScale = Math.max(0.7, Math.min(1.6, Math.abs(speed) / 5));
      } else {
        clipAction.fadeOut(0.15);
      }
    }

    return () => {
      action.fadeOut(0.15);
    };
  }, [actions, speed]);

  return (
    <group ref={groupRef} scale={1.35} rotation={[0, Math.PI, 0]}>
      <primitive object={scene} />
    </group>
  );
};

const FallbackHorse = ({ moving }: { moving: boolean }) => {
  const bodyRef = useRef<Group>(null);

  useFrame((state) => {
    if (!bodyRef.current) return;
    const t = state.clock.getElapsedTime();
    bodyRef.current.position.y = moving ? 1.02 + Math.sin(t * 9) * 0.035 : 1.01 + Math.sin(t * 3) * 0.015;
  });

  return (
    <group ref={bodyRef}>
      <mesh castShadow receiveShadow position={[0, 0.95, 0]}>
        <capsuleGeometry args={[0.52, 1.8, 12, 18]} />
        <meshStandardMaterial color="#8f6844" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0, 1.18, 1.05]}>
        <capsuleGeometry args={[0.3, 0.95, 8, 14]} />
        <meshStandardMaterial color="#9d754f" roughness={0.78} />
      </mesh>
      <mesh castShadow position={[0, 1.25, 1.72]}>
        <sphereGeometry args={[0.28, 16, 16]} />
        <meshStandardMaterial color="#9d754f" roughness={0.78} />
      </mesh>
      {[-0.42, 0.42].map((x) =>
        [-0.65, 0.55].map((z) => (
          <mesh key={`${x}_${z}`} castShadow position={[x, 0.4, z]}>
            <capsuleGeometry args={[0.12, 0.7, 6, 10]} />
            <meshStandardMaterial color="#3a281d" roughness={0.9} />
          </mesh>
        ))
      )}
    </group>
  );
};

export const Player = () => {
  const player = useGameStore((state) => state.player);
  const [hasModel, setHasModel] = useState(false);

  useEffect(() => {
    let active = true;

    const checkModel = async (): Promise<void> => {
      try {
        const response = await fetch(HORSE_MODEL_URL, { method: "HEAD" });
        if (active) {
          setHasModel(response.ok);
        }
      } catch {
        if (active) {
          setHasModel(false);
        }
      }
    };

    void checkModel();

    return () => {
      active = false;
    };
  }, []);

  const horseContent = useMemo(() => {
    if (hasModel) {
      return (
        <Suspense fallback={<FallbackHorse moving={player.moving} />}>
          <HorseModel speed={player.speed} />
        </Suspense>
      );
    }

    return <FallbackHorse moving={player.moving} />;
  }, [hasModel, player.moving, player.speed]);

  return (
    <group position={[player.x, player.y, player.z]} rotation={[0, player.heading, 0]}>
      {horseContent}
    </group>
  );
};