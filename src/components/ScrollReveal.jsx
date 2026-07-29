import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({
  children,
  className = 'reveal',
  threshold = 0.15,
  delay = 0,
  rootMargin = '0px 0px -50px 0px',
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => setIsVisible(true), delay);
          } else {
            setIsVisible(true);
          }
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, delay, rootMargin]);

  return (
    <div
      ref={ref}
      className={`${className} ${isVisible ? 'visible' : ''}`}
    >
      {children}
    </div>
  );
}
