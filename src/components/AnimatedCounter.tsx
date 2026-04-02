'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface AnimatedCounterProps {
  value: number;
  formatter: (n: number) => string;
  className?: string;
}

export default function AnimatedCounter({ value, formatter, className = '' }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValue = useRef(value);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    const start = prevValue.current;
    const end = value;
    const duration = 1000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * eased;
      setDisplayValue(current);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        prevValue.current = end;
      }
    };

    if (animRef.current) cancelAnimationFrame(animRef.current);
    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [value]);

  return (
    <motion.span
      className={`tabular-nums ${className}`}
      animate={{ opacity: [0.85, 1] }}
      transition={{ duration: 0.3 }}
    >
      {formatter(Math.floor(displayValue))}
    </motion.span>
  );
}
