import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { Aircraft } from '@/types';

interface FleetCardProps {
  aircraft: Aircraft;
}

const categoryColors: Record<string, string> = {
  RACING: 'text-accent',
  TRAINING: 'text-blue-500',
  CINEMATIC: 'text-purple-500',
  WHOOP: 'text-cyan-500',
  EXPERIMENTAL: 'text-orange-500',
  OTHER: 'text-muted',
};

const statusColors: Record<string, string> = {
  ACTIVE: 'bg-green-500',
  MAINTENANCE: 'bg-yellow-500',
  RETIRED: 'bg-muted',
};

export function FleetCard({ aircraft }: FleetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to={`/fleet/${aircraft.id}`}
        className="group block bg-surface border border-border-subtle rounded-lg overflow-hidden hover:border-border transition-colors duration-300"
      >
        {/* Image */}
        <div className="relative aspect-video overflow-hidden">
          {aircraft.image ? (
            <img
              src={aircraft.image}
              alt={aircraft.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-surface-hover flex items-center justify-center">
              <svg
                className="w-16 h-16 text-muted"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
          )}

          {/* Status indicator */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 bg-background/80 backdrop-blur-sm rounded-full">
            <span className={`w-2 h-2 rounded-full ${statusColors[aircraft.status]}`} />
            <span className="font-mono text-xs text-muted">{aircraft.status}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          {/* Team Code */}
          {aircraft.team_code && (
            <span className="font-mono text-xs text-muted tracking-widest mb-1 block">
              {aircraft.team_code}
            </span>
          )}

          {/* Name */}
          <h3 className="font-display font-semibold text-lg text-white mb-2">
            {aircraft.name}
          </h3>

          {/* Category */}
          <p className={`font-mono text-xs tracking-widest ${categoryColors[aircraft.category]}`}>
            {aircraft.category}
          </p>

          {/* Manufacturer / Model */}
          {(aircraft.manufacturer || aircraft.model) && (
            <p className="text-muted text-sm mt-2">
              {[aircraft.manufacturer, aircraft.model].filter(Boolean).join(' ')}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
