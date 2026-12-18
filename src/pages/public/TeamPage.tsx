import { motion } from 'framer-motion';
import { Navbar, Footer } from '@/components/layout';
import { SectionHeader, TeamCard } from '@/components/shared';
import { LoadingState } from '@/components/ui';
import { useTeam } from '@/hooks';
import { Users } from 'lucide-react';

export function TeamPage() {
  const { members: teamMembers, loading } = useTeam();

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="pt-20">
          <LoadingState message="Загрузка команды..." />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="section bg-background">
          <div className="container">
            <SectionHeader
              eyebrow="AtlantFPV"
              title="ПОЗНАКОМЬТЕСЬ С КОМАНДОЙ"
              subtitle="Люди за стиками."
            />
          </div>
        </section>

        {/* Team Grid */}
        <section className="section bg-background-secondary">
          <div className="container">
            {teamMembers.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <TeamCard member={member} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center p-6 bg-surface rounded-full border border-border-subtle mb-6">
                  <Users className="w-12 h-12 text-muted" />
                </div>
                <p className="font-mono text-sm text-muted mb-2">
                  ФОРМИРОВАНИЕ КОМАНДЫ — В ПРОЦЕССЕ
                </p>
                <p className="text-muted text-sm max-w-md mx-auto">
                  Участники команды будут добавлены в ближайшее время. Следите за обновлениями!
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
