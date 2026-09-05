import { motion } from 'framer-motion';
import { Navbar, Footer } from '@/components/layout';
import { SectionHeader, EventCard, Leaderboard } from '@/components/shared';
import { Trophy } from 'lucide-react';
import { useEvents, useSettings } from '@/hooks';

export function RacingPage() {
  const { events } = useEvents();
  const { teamStats } = useSettings();

  // Build leaderboard from team stats
  const leaderboardEntries = teamStats?.best_lap ? [
    {
      position: 1,
      pilot_id: 'team-best',
      pilot_name: 'TEAM BEST',
      best_lap: teamStats.best_lap,
    }
  ] : [];

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="section bg-background">
          <div className="container">
            <SectionHeader
              eyebrow="RACING"
              title="Скорость измеряется временем."
              subtitle="Трассы, тайм-триалы и соревнования."
            />
          </div>
        </section>

        {/* Leaderboard */}
        <section className="section bg-background-secondary">
          <div className="container">
            <h2 className="font-display font-bold text-2xl text-white mb-8">
              TEAM RECORDS
            </h2>
            <div className="bg-surface border border-border-subtle rounded-lg p-6">
              <Leaderboard entries={leaderboardEntries} />
            </div>
          </div>
        </section>

        {/* Events */}
        <section className="section bg-background">
          <div className="container">
            <h2 className="font-display font-bold text-2xl text-white mb-8">
              EVENTS
            </h2>
            
            {events.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <EventCard event={event} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center p-6 bg-surface rounded-full border border-border-subtle mb-6">
                  <Trophy className="w-12 h-12 text-muted" />
                </div>
                <p className="font-mono text-sm text-muted mb-2">
                  RACING SEASON — COMING SOON
                </p>
                <p className="text-muted text-sm max-w-md mx-auto">
                  Соревнования будут добавлены по мере участия команды.
                  <br />
                  Следите за обновлениями!
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
