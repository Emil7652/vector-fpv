import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  as?: 'div' | 'article' | 'section';
}

export function Card({
  children,
  className = '',
  hover = false,
  onClick,
  as: Component = 'div',
}: CardProps) {
  const baseStyles = `
    bg-surface border border-border-subtle
    rounded-lg overflow-hidden
    transition-colors duration-200
  `;

  const hoverStyles = hover
    ? 'cursor-pointer hover:border-border hover:bg-surface-hover group'
    : '';

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className={`${baseStyles} ${hoverStyles} ${className}`}
        onClick={onClick}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <Component className={`${baseStyles} ${className}`} onClick={onClick}>
      {children}
    </Component>
  );
}

// Card Sub-components
interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className = '' }: CardHeaderProps) {
  return (
    <div className={`p-4 md:p-6 border-b border-border-subtle ${className}`}>
      {children}
    </div>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className = '' }: CardContentProps) {
  return <div className={`p-4 md:p-6 ${className}`}>{children}</div>;
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export function CardFooter({ children, className = '' }: CardFooterProps) {
  return (
    <div className={`p-4 md:p-6 border-t border-border-subtle ${className}`}>
      {children}
    </div>
  );
}
