import { type MutableRefObject, useEffect, useRef } from "react";

export type KeyboardState = {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  sprint: boolean;
  interactPressed: boolean;
};

const initialState: KeyboardState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  sprint: false,
  interactPressed: false
};

export const useKeyboardInput = (): MutableRefObject<KeyboardState> => {
  const stateRef = useRef<KeyboardState>({ ...initialState });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      switch (event.code) {
        case "KeyW":
        case "ArrowUp":
          stateRef.current.forward = true;
          break;
        case "KeyS":
        case "ArrowDown":
          stateRef.current.backward = true;
          break;
        case "KeyA":
        case "ArrowLeft":
          stateRef.current.left = true;
          break;
        case "KeyD":
        case "ArrowRight":
          stateRef.current.right = true;
          break;
        case "ShiftLeft":
        case "ShiftRight":
          stateRef.current.sprint = true;
          break;
        case "KeyE":
        case "Enter":
          stateRef.current.interactPressed = true;
          break;
        default:
          break;
      }
    };

    const onKeyUp = (event: KeyboardEvent): void => {
      switch (event.code) {
        case "KeyW":
        case "ArrowUp":
          stateRef.current.forward = false;
          break;
        case "KeyS":
        case "ArrowDown":
          stateRef.current.backward = false;
          break;
        case "KeyA":
        case "ArrowLeft":
          stateRef.current.left = false;
          break;
        case "KeyD":
        case "ArrowRight":
          stateRef.current.right = false;
          break;
        case "ShiftLeft":
        case "ShiftRight":
          stateRef.current.sprint = false;
          break;
        case "KeyE":
        case "Enter":
          stateRef.current.interactPressed = false;
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  return stateRef;
};