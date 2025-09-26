'use client';

import { useEffect, useState, useRef } from 'react';

interface AnimatedNumberProps {
  value: number;
  formatter?: (value: number) => string;
  duration?: number;
}

export const AnimatedNumber = ({
  value,
  formatter = val => val.toFixed(2),
  duration = 1000,
}: AnimatedNumberProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const animationFrameId = useRef<number>();
  const startTime = useRef<number>();

  useEffect(() => {
    const startAnimation = (timestamp: number) => {
      if (!startTime.current) {
        startTime.current = timestamp;
      }

      const elapsedTime = timestamp - startTime.current;
      const progress = Math.min(elapsedTime / duration, 1);
      const currentValue = progress * value;

      setDisplayValue(currentValue);

      if (progress < 1) {
        animationFrameId.current = requestAnimationFrame(startAnimation);
      } else {
        setDisplayValue(value);
      }
    };

    startTime.current = undefined;
    animationFrameId.current = requestAnimationFrame(startAnimation);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [value, duration]);

  return <span>{formatter(displayValue)}</span>;
};
