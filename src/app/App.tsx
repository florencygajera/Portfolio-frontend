import { ErrorBoundary } from "../shared/components/ErrorBoundary";
import { GameClient } from "./GameClient";

export const App = (): JSX.Element => {
  return (
    <ErrorBoundary>
      <GameClient />
    </ErrorBoundary>
  );
};