import { Suspense } from "react";
import { World } from "../features/world/World";
import { Player } from "../features/player/Player";
import { CameraRig } from "../features/camera/CameraRig";
import { GameSystems } from "../core/logic/GameSystems";

export const GameScene = (): JSX.Element => {
  return (
    <>
      <Suspense fallback={null}>
        <World />
      </Suspense>
      <Player />
      <CameraRig />
      <GameSystems />
    </>
  );
};