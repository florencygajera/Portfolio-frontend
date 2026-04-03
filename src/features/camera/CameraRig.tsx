import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { clamp } from "../../shared/utils/math";
import { useGameStore } from "../../core/state/gameStore";

const desiredPos = new Vector3();
const lookAtPos = new Vector3();
const smoothPos = new Vector3();

export const CameraRig = (): null => {
  const { camera, gl } = useThree();
  const setCamera = useGameStore((state) => state.setCamera);
  const pointerLockedRef = useRef(false);

  useEffect(() => {
    const onClick = (): void => {
      if (!pointerLockedRef.current) {
        void gl.domElement.requestPointerLock();
      }
    };

    const onPointerLockChange = (): void => {
      pointerLockedRef.current = document.pointerLockElement === gl.domElement;
    };

    const onMouseMove = (event: MouseEvent): void => {
      if (!pointerLockedRef.current) return;
      const state = useGameStore.getState();
      const yaw = state.camera.yaw - event.movementX * 0.0028;
      const pitch = clamp(state.camera.pitch - event.movementY * 0.002, 0.15, 0.8);
      setCamera({ yaw, pitch });
    };

    gl.domElement.addEventListener("click", onClick);
    document.addEventListener("pointerlockchange", onPointerLockChange);
    document.addEventListener("mousemove", onMouseMove);

    return () => {
      gl.domElement.removeEventListener("click", onClick);
      document.removeEventListener("pointerlockchange", onPointerLockChange);
      document.removeEventListener("mousemove", onMouseMove);
    };
  }, [gl, setCamera]);

  useFrame((_, dt) => {
    const state = useGameStore.getState();
    const { player, camera: cameraState } = state;

    const distance = cameraState.distance;
    const verticalOffset = 3.4;

    const px = player.x;
    const py = player.y + verticalOffset;
    const pz = player.z;

    desiredPos.set(
      px - Math.sin(cameraState.yaw) * Math.cos(cameraState.pitch) * distance,
      py + Math.sin(cameraState.pitch) * distance,
      pz - Math.cos(cameraState.yaw) * Math.cos(cameraState.pitch) * distance
    );

    lookAtPos.set(px, player.y + 1.5, pz);

    smoothPos.lerpVectors(camera.position, desiredPos, 1 - Math.exp(-8 * dt));
    smoothPos.y = Math.max(2.2, smoothPos.y);

    camera.position.copy(smoothPos);
    camera.lookAt(lookAtPos);
    camera.updateMatrixWorld();
  });

  return null;
};
