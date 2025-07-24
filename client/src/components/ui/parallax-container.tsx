import { useScrollY } from '@/hooks/useScrollEffect';
import { ReactNode } from 'react';

interface ParallaxContainerProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export const ParallaxContainer = ({ 
  children, 
  speed = 0.5, 
  className = "" 
}: ParallaxContainerProps) => {
  const scrollY = useScrollY();
  
  return (
    <div 
      className={className}
      style={{
        transform: `translateY(${scrollY * speed}px)`,
        transition: 'transform 0.1s ease-out'
      }}
    >
      {children}
    </div>
  );
};

interface ParallaxBackgroundProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export const ParallaxBackground = ({ 
  children, 
  speed = 0.3, 
  className = "" 
}: ParallaxBackgroundProps) => {
  const scrollY = useScrollY();
  
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div 
        className="absolute inset-0"
        style={{
          transform: `translateY(${scrollY * speed}px)`,
          willChange: 'transform'
        }}
      >
        <div className="absolute inset-0 scale-110">
          {children}
        </div>
      </div>
    </div>
  );
};

interface FloatingElementProps {
  children: ReactNode;
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}

export const FloatingElement = ({ 
  children, 
  speed = 0.2, 
  direction = 'up',
  className = "" 
}: FloatingElementProps) => {
  const scrollY = useScrollY();
  
  const getTransform = () => {
    const offset = scrollY * speed;
    switch (direction) {
      case 'up': return `translateY(${-offset}px)`;
      case 'down': return `translateY(${offset}px)`;
      case 'left': return `translateX(${-offset}px)`;
      case 'right': return `translateX(${offset}px)`;
      default: return `translateY(${-offset}px)`;
    }
  };
  
  return (
    <div 
      className={className}
      style={{
        transform: getTransform(),
        willChange: 'transform'
      }}
    >
      {children}
    </div>
  );
};