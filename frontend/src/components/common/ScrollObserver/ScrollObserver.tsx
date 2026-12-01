/**
 * A reusable component that triggers a callback when it scrolls into the viewport
 * Uses native IntersectionObserver
 */

import { useEffect, useRef } from "react";

interface ScrollObserverProps {
  onIntersect: () => void;
  isFetchingNextPage: boolean;
  hasNextPage: boolean
}

export const ScrollObserver = ({ onIntersect, isFetchingNextPage, hasNextPage }: ScrollObserverProps) => {
  const observerRef = useRef<HTMLDivElement>(null);

  const onIntersectRef = useRef(onIntersect);
  const isFetchingRef = useRef(isFetchingNextPage);
  const hasNextRef = useRef(hasNextPage);

  // update refs
  useEffect(() => {
    onIntersectRef.current = onIntersect;
    isFetchingRef.current = isFetchingNextPage;
    hasNextRef.current = hasNextPage;
  }, [onIntersect, isFetchingNextPage, hasNextPage]);

  useEffect(() => {
    const element = observerRef.current;
    if (!element) return;

    // native intersection observer setup
    const observer = new IntersectionObserver(
      ([entry]) => {
        // only trigger when visible, not already fetching, and more pages exist
        if (entry.isIntersecting && !isFetchingRef.current && hasNextRef.current) {
          onIntersectRef.current();
        }
      },
      { threshold: 0.1 } // trigger when 10% of the element is visible
    );

    observer.observe(element);

    // cleanup function to prevent memory leaks
    return () => observer.disconnect();

  }, []);

  return <div ref={observerRef} style={{ height: "1px", width: "100%" }} />
};