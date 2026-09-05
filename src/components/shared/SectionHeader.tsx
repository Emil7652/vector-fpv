import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  size?: 'sm' | 'md' | 'lg';
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  size = 'md',
}: SectionHeaderProps) {
  const alignStyles = {
    left: 'text-left',
    center: 'text-center',
  };

  const sizeStyles = {
    sm: {
      title: 'text-2xl md:text-3xl',
      subtitle: 'text-sm',
    },
    md: {
      title: 'text-3xl md:text-4xl lg:text-5xl',
      subtitle: 'text-base md:text-lg',
    },
    lg: {
      title: 'text-4xl md:text-5xl lg:text-6xl',
      subtitle: 'text-lg md:text-xl',
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`mb-12 md:mb-16 ${alignStyles[align]}`}
    >
      {eyebrow && (
        <p className="font-mono text-xs text-muted tracking-widest mb-3 uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className={`font-display font-bold text-white ${sizeStyles[size].title}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-muted mt-4 max-w-2xl ${align === 'center' ? 'mx-auto' : ''} ${sizeStyles[size].subtitle}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
