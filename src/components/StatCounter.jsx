import { useState, useEffect, useRef } from 'react';

export default function StatCounter({ value, suffix = '', label = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const isDecimal = value % 1 !== 0;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      /* easeOutQuart for smooth deceleration */
      const progress = 1 - Math.pow(1 - step / steps, 4);
      current = value * progress;

      if (step >= steps) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [started, value, duration]);

  return (
    <div className="stat-counter" ref={ref}>
      <span className="stat-counter__value">
        {typeof count === 'number' && count % 1 !== 0
          ? count.toLocaleString('id-ID', { minimumFractionDigits: 1 })
          : count.toLocaleString('id-ID')}
      </span>
      {suffix && <span className="stat-counter__suffix">{suffix}</span>}
      {label && <span className="stat-counter__label">{label}</span>}
    </div>
  );
}
