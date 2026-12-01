import { useSyncExternalStore } from "react";

let currentSnapshot = typeof globalThis !== "undefined"
  ? { width: globalThis.innerWidth, height: globalThis.innerHeight } :
  { width: 0, height: 0 }

// subscribe resize event
const subscribe = (callback: () => void) => {
  const handleResize = () => {
    currentSnapshot = { width: globalThis.innerWidth, height: globalThis.innerHeight };
    callback();
  }
  globalThis.addEventListener("resize", handleResize);
  return () => globalThis.removeEventListener("resize", handleResize);
}

// get current window size
const getSnapshot = () => currentSnapshot;

// server snapshot (for defensive fallback build tools)
const getServerSnapshot = () => {
  return { width: 0, height: 0 };
};

const useWindowDimension = () => {
  const dimensions = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return {
    ...dimensions,
    isMobile: dimensions.width > 0 && dimensions.width <= 500,
    isTablet: dimensions.width >= 501 && dimensions.width <= 1023,
  }
}

export default useWindowDimension;