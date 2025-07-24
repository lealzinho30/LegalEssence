import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useScrollEffect';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
  type?: 'typewriter' | 'fadeInWords' | 'slideInWords';
}

export const AnimatedText = ({ 
  text, 
  className = "", 
  delay = 0, 
  speed = 50,
  type = 'typewriter'
}: AnimatedTextProps) => {
  const [setRef, isInView] = useInView(0.3);
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (type === 'typewriter') {
      const timer = setTimeout(() => {
        if (currentIndex < text.length) {
          setDisplayText(text.slice(0, currentIndex + 1));
          setCurrentIndex(prev => prev + 1);
        }
      }, delay + currentIndex * speed);

      return () => clearTimeout(timer);
    }

    if (type === 'fadeInWords') {
      setTimeout(() => {
        setDisplayText(text);
      }, delay);
    }

    if (type === 'slideInWords') {
      setTimeout(() => {
        setDisplayText(text);
      }, delay);
    }
  }, [isInView, currentIndex, text, delay, speed, type]);

  if (type === 'fadeInWords') {
    return (
      <span ref={setRef} className={className}>
        {text.split(' ').map((word, index) => (
          <span
            key={index}
            className={`inline-block transition-all duration-700 ${
              isInView 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}
            style={{ 
              transitionDelay: `${delay + index * 100}ms` 
            }}
          >
            {word}&nbsp;
          </span>
        ))}
      </span>
    );
  }

  if (type === 'slideInWords') {
    return (
      <span ref={setRef} className={className}>
        {text.split(' ').map((word, index) => (
          <span
            key={index}
            className={`inline-block transition-all duration-500 ${
              isInView 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-4'
            }`}
            style={{ 
              transitionDelay: `${delay + index * 80}ms` 
            }}
          >
            {word}&nbsp;
          </span>
        ))}
      </span>
    );
  }

  return (
    <span ref={setRef} className={className}>
      {displayText}
      {isInView && currentIndex < text.length && (
        <span className="animate-pulse">|</span>
      )}
    </span>
  );
};

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

export const AnimatedCounter = ({ 
  end, 
  duration = 2000, 
  suffix = '', 
  className = "" 
}: CounterProps) => {
  const [setRef, isInView] = useInView(0.5);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return (
    <span ref={setRef} className={className}>
      {count}{suffix}
    </span>
  );
};