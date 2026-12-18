import { motion } from 'framer-motion';
import { SectionHeader, TeamCard } from '@/components/shared';
import { Button } from '@/components/ui';
import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';
import type { TeamMember } from '@/types';

interface TeamSectionProps {
  members: TeamMember[];
}

export function TeamSection({ members }: TeamSectionProps) {
  const displayMembers = members.slice(0, 4);

  return (
    <section className="section bg-background">
      <div className="container">
        <SectionHeader
          eyebrow="ПОЗНАКОМЬТЕСЬ С КОМАНДОЙ"
          title="Люди за стиками."
          subtitle="Наша команда — это пилоты, инженеры и творцы."
        />

        {displayMembers.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {displayMembers.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <TeamCard member={member} />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Link to="/team">
                <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  ПОСМОТРЕТЬ ВСЕХ УЧАСТНИКОВ
                </Button>
              </Link>
            </motion.div>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center p-4 bg-surface rounded-full border border-border-subtle mb-4">
              <Users className="w-8 h-8 text-muted" />
            </div>
            <p className="font-mono text-sm text-muted">
              ФОРМИРОВАНИЕ КОМАНДЫ — В ПРОЦЕССЕ
            </p>
            <p className="text-muted text-sm mt-2">
              Участники команды будут добавлены в ближайшее время
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
