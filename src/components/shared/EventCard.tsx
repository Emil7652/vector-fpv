import { motion } from 'framer-motion';
import { Calendar, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Event } from '@/types';

interface EventCardProps {
  event: Event;
}

const statusColors: Record<string, string> = {
  UPCOMING: 'border-blue-500 text-blue-500',
  LIVE: 'border-red-500 text-red-500 animate-pulse',
  COMPLETED: 'border-muted text-muted',
};

const statusBackgrounds: Record<string, string> = {
  UPCOMING: 'bg-blue-500/10',
  LIVE: 'bg-red-500/10',
  COMPLETED: 'bg-surface-hover',
};

export function EventCard({ event }: EventCardProps) {
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to={`/racing/${event.id}`}
        className={`group block bg-surface border border-border-subtle rounded-lg overflow-hidden hover:border-border transition-colors duration-300 ${statusBackgrounds[event.status]}`}
      >
        {/* Cover Image */}
        <div className="relative aspect-video overflow-hidden">
          {event.cover_image ? (
            <img
              src={event.cover_image}
              alt={event.name}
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
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12,6 12,12 16,14" />
              </svg>
            </div>
          )}

          {/* Status Badge */}
          <div className="absolute top-3 right-3">
            <span className={`px-3 py-1 text-xs font-mono tracking-widest border rounded-full ${statusColors[event.status]}`}>
              {event.status}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          {/* Date */}
          <div className="flex items-center gap-2 text-muted mb-2">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{formattedDate}</span>
          </div>

          {/* Name */}
          <h3 className="font-display font-semibold text-lg text-white mb-3">
            {event.name}
          </h3>

          {/* Location */}
          {event.location && (
            <div className="flex items-center gap-2 text-muted mb-3">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{event.location}</span>
            </div>
          )}

          {/* Participants count */}
          {event.participants && event.participants.length > 0 && (
            <div className="flex items-center gap-2 text-muted">
              <Users className="w-4 h-4" />
              <span className="text-sm">{event.participants.length} пилотов</span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
