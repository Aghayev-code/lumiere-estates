import { useSyncExternalStore } from "react";

const never = () => () => {};

/** False while pre-rendered HTML is being taken over, true from then on. */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false);
