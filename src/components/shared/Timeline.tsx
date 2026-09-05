import { motion } from 'framer-motion';

interface TimelineProps {
  items: Array<{
    id: string;
    title: string;
    date?: string;
    description?: string;
    status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED';
  }>;
}

const statusColors = {
  PLANNED: {
    dot: 'bg-muted',
    line: 'bg-border',
    text: 'text-muted',
  },
  IN_PROGRESS: {
    dot: 'bg-yellow-500 animate-pulse',
    line: 'bg-yellow-500/50',
    text: 'text-yellow-500',
  },
  COMPLETED: {
    dot: 'bg-accent',
    line: 'bg-accent/50',
    text: 'text-accent',
  },
};

export function Timeline({ items }: TimelineProps) {
  const sortedItems = [...items].sort((a, b) => {
    const statusOrder = { COMPLETED: 0, IN_PROGRESS: 1, PLANNED: 2 };
    return statusOrder[a.status] - statusOrder[b.status];
  });

  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />

      {/* Timeline items */}
      <div className="space-y-8 md:space-y-12">
        {sortedItems.map((item, index) => {
          const colors = statusColors[item.status];
          const isLeft = index % 2 === 0;
          const formattedDate = item.date
            ? new Date(item.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
              })
            : null;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex items-start gap-4 md:gap-0 ${
                isLeft ? 'md:flex-row-reverse' : 'md:flex-row'
              }`}
            >
              {/* Dot */}
              <div
                className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full ${colors.dot} ring-4 ring-background`}
              />

              {/* Content */}
              <div
                className={`w-full md:w-[calc(50%-3rem)] pl-12 md:pl-0 ${
                  isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'
                }`}
              >
                <div className="bg-surface border border-border-subtle rounded-lg p-4 md:p-6">
                  {/* Status */}
                  <span className={`font-mono text-xs tracking-widest ${colors.text}`}>
                    {item.status.replace('_', ' ')}
                  </span>

                  {/* Title */}
                  <h3 className="font-display font-semibold text-white mt-2 mb-2">
                    {item.title}
                  </h3>

                  {/* Date */}
                  {formattedDate && (
                    <p className="font-mono text-xs text-muted mb-2">{formattedDate}</p>
                  )}

                  {/* Description */}
                  {item.description && (
                    <p className="text-sm text-muted">{item.description}</p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
