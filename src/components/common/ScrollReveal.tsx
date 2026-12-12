import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

type AnimationType = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale-up' | 'fade-in';

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
  staggerChildren?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 0.6,
  className = '',
  threshold = 0.15,
  staggerChildren,
}) => {
  const { ref, isVisible } = useScrollReveal(threshold);

  const baseStyle: React.CSSProperties = {
    transitionDuration: `${duration}s`,
    transitionDelay: `${delay}s`,
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
  };

  if (staggerChildren !== undefined) {
    return (
      <div
        ref={ref}
        className={`scroll-reveal-parent ${className}`}
      >
        {React.Children.map(children, (child, index) => (
          <div
            className={`scroll-reveal scroll-reveal--${animation} ${isVisible ? 'scroll-reveal--visible' : ''}`}
            style={{
              ...baseStyle,
              transitionDelay: `${delay + index * staggerChildren}s`,
            }}
          >
            {child}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`scroll-reveal scroll-reveal--${animation} ${isVisible ? 'scroll-reveal--visible' : ''} ${className}`}
      style={baseStyle}
    >
      {children}
    </div>
  );
};
