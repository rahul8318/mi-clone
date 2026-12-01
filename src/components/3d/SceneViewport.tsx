import React, { useEffect, useRef, useState } from 'react';

interface SceneViewportProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  className?: string;
  rootMargin?: string;
}

/**
 * Mounts heavy WebGL scenes only when near the viewport and disposes them
 * when scrolled far away so mobile devices never hit WebGL context limits.
 */
export const SceneViewport: React.FC<SceneViewportProps> = ({
  children,
  fallback,
  className = '',
  rootMargin = '350px 0px',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState<boolean>(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setShouldMount(entry.isIntersecting);
        });
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={containerRef} className={className}>
      {shouldMount ? children : fallback}
    </div>
  );
};
