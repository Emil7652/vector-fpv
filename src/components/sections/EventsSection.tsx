import { motion } from 'framer-motion';
import { SectionHeader, EventCard } from '@/components/shared';
import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Event } from '@/types';

interface EventsSectionProps {
  events: Event[];
}

export function EventsSection({ events }: EventsSectionProps) {
  return (
    <section className="section bg-background-secondary">
      <div className="container">
        <SectionHeader
          eyebrow="НАШИ СОБЫТИЯ"
          title="Важные даты в нашем календаре"
          subtitle="Соревнования, тренировки и мероприятия с участием команды."
        />

        {events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.slice(0, 3).map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <EventCard event={event} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center p-6 bg-surface rounded-full border border-border-subtle mb-6">
              <Calendar className="w-12 h-12 text-muted" />
            </div>
            <p className="font-mono text-sm text-muted mb-2">КАЛЕНДАРЬ — В РАЗРАБОТКЕ</p>
            <p className="text-muted text-sm max-w-md mx-auto">
              События будут добавлены по мере их планирования. Следите за обновлениями!
            </p>
          </div>
        )}

        {events.length > 3 && (
          <div className="text-center mt-8">
            <Link to="/racing" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-background font-display font-semibold text-sm rounded-md hover:bg-accent-hover transition-colors">
              ВСЕ СОБЫТИЯ
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}