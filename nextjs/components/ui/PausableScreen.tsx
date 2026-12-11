'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The first opening screen: marked data-paused while it is off screen, so its CSS pauses the looping animations. */
export default function PausableScreen(props: ComponentProps<'div'>) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setPaused(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} {...props} data-paused={paused ? '' : undefined} />;
}
