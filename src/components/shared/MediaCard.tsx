import { motion } from 'framer-motion';
import type { MediaItem } from '@/types';

interface MediaCardProps {
  item: MediaItem;
}

const categoryColors: Record<string, string> = {
  TRAINING: 'text-blue-500',
  RACING: 'text-accent',
  TEAM: 'text-purple-500',
  ENGINEERING: 'text-orange-500',
  EVENTS: 'text-cyan-500',
  BEHIND_THE_SCENES: 'text-pink-500',
};

const typeIcons = {
  PHOTO: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21,15 16,10 5,21" />
    </svg>
  ),
  VIDEO: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="5,3 19,12 5,21" />
    </svg>
  ),
  SHORT: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <line x1="6" y1="2" x2="6" y2="6" />
      <line x1="18" y1="2" x2="18" y2="6" />
    </svg>
  ),
};

export function MediaCard({ item }: MediaCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <div className="bg-surface border border-border-subtle rounded-lg overflow-hidden hover:border-border transition-colors duration-300">
        {/* Image */}
        <div className="relative aspect-square md:aspect-video overflow-hidden">
          {item.image ? (
            <img
              src={item.image}
              alt={item.title || 'Media'}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-surface-hover flex items-center justify-center">
              {typeIcons[item.type]}
            </div>
          )}

          {/* Type indicator */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1 bg-background/80 backdrop-blur-sm rounded-full">
            <span className="text-muted">{typeIcons[item.type]}</span>
            <span className="font-mono text-xs text-muted">{item.type}</span>
          </div>

          {/* Play button for videos */}
          {item.type === 'VIDEO' && (
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="p-4 bg-accent/90 rounded-full">
                <svg className="w-8 h-8 text-background" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category */}
          <p className={`font-mono text-xs tracking-widest mb-2 ${categoryColors[item.category]}`}>
            {item.category.replace(/_/g, ' ')}
          </p>

          {/* Title */}
          {item.title && (
            <h3 className="font-display font-medium text-white mb-2 line-clamp-1">
              {item.title}
            </h3>
          )}

          {/* Date */}
          {item.date && (
            <p className="font-mono text-xs text-muted">
              {new Date(item.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
