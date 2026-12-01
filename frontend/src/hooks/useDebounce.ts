import { useEffect, useState } from "react";

// Custom debounce hook
export const useDebounce = <T>(value: T, delay: number = 400): T => {
  const [debounceValue, setDebounceValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounceValue;
};