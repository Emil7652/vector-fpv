import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Navbar, Footer } from '@/components/layout';
import { Button, LoadingState } from '@/components/ui';
import { ArrowLeft, Trophy, Clock, Users, Target } from 'lucide-react';
import { useTeam } from '@/hooks';

export function TeamMemberPage() {
  const { id } = useParams<{ id: string }>();
  const { members: teamMembers, loading } = useTeam();
  const member = teamMembers.find(m => m.id === id);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="pt-20">
          <LoadingState message="Загрузка..." />
        </main>
        <Footer />
      </>
    );
  }

  if (!member) {
    return (
      <>
        <Navbar />
        <main className="pt-20">
          <section className="section min-h-[60vh] flex items-center justify-center">
            <div className="text-center">
              <p className="font-mono text-sm text-muted mb-4">MEMBER NOT FOUND</p>
              <Link to="/team">
                <Button variant="outline" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                  BACK TO TEAM
                </Button>
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  const hasStats = member.stats && Object.values(member.stats).some(v => v !== undefined && v !== null);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="section bg-background">
          <div className="container">
            <Link to="/team" className="inline-flex items-center gap-2 text-muted hover:text-white text-sm mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              BACK TO TEAM
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="relative">
                <div className="aspect-[3/4] rounded-lg overflow-hidden border border-border-subtle">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-surface-hover flex items-center justify-center">
                      <span className="font-display text-6xl text-muted">{member.name.charAt(0)}</span>
                    </div>
                  )}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                {member.number && (
                  <p className="font-mono text-xs text-muted tracking-widest mb-2">№{String(member.number).padStart(2, '0')}</p>
                )}
                <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-2">{member.name.toUpperCase()}</h1>
                {member.nickname && <p className="text-muted text-lg mb-4">{member.nickname}</p>}
                <p className="font-mono text-accent tracking-widest mb-6">{member.role.toUpperCase()}</p>
                {member.short_description && <p className="text-muted text-lg mb-8">{member.short_description}</p>}

                {hasStats ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <StatCard icon={<Clock className="w-5 h-5" />} label="ПОЛЁТОВ" value={member.stats?.flights} />
                    <StatCard icon={<Target className="w-5 h-5" />} label="ЛУЧШИЙ КРУГ" value={member.stats?.best_lap ? `${member.stats.best_lap}s` : undefined} />
                    <StatCard icon={<Users className="w-5 h-5" />} label="ГОНОК" value={member.stats?.races} />
                    <StatCard icon={<Trophy className="w-5 h-5" />} label="ПОБЕД" value={member.stats?.wins} />
                  </div>
                ) : (
                  <div className="bg-surface border border-border-subtle rounded-lg p-6 mb-8">
                    <p className="font-mono text-xs text-muted tracking-widest">СЕЗОН 01 — СБОР ДАННЫХ</p>
                    <p className="text-muted text-sm mt-2">Статистика будет доступна после первых соревнований</p>
                  </div>
                )}

                {member.bio && <p className="text-muted whitespace-pre-line">{member.bio}</p>}
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value?: number | string;
}

function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div className="bg-surface border border-border-subtle rounded-lg p-4">
      <div className="flex items-center gap-2 text-muted mb-2">{icon}</div>
      <p className="font-mono text-2xl font-bold text-white">{value ?? '—'}</p>
      <p className="font-mono text-xs text-muted tracking-widest">{label}</p>
    </div>
  );
}