import { useEffect, useRef, useState } from 'react';

/**
 * Observes whether a target element is currently near or inside the viewport
 * so off-screen 3D canvases can pause continuous rendering.
 */
export function useInViewport(rootMargin = '180px') {
  const ref = useRef(null);
  const [isInViewport, setIsInViewport] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting);
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, isInViewport];
}
