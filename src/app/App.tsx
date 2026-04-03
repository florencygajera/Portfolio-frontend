import { ErrorBoundary } from "../shared/components/ErrorBoundary";
import { GameClient } from "./GameClient";

export const App = () => {
  return (
    <ErrorBoundary>
      <GameClient />
    </ErrorBoundary>
  );
};
