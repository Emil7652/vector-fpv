import { motion } from 'framer-motion';
import { SectionHeader, PartnerCard } from '@/components/shared';
import { Button } from '@/components/ui';
import { Link } from 'react-router-dom';
import { Handshake, ArrowRight, Eye, Video, Calendar, Users } from 'lucide-react';
import type { Partner } from '@/types';

interface PartnersSectionProps {
  partners: Partner[];
}

const partnerBenefits = [
  {
    icon: Eye,
    title: 'BRAND VISIBILITY',
    description: 'Логотип партнёра на сайте, форме, мероприятиях и медиаматериалах.',
  },
  {
    icon: Video,
    title: 'CONTENT',
    description: 'Интеграции, обзоры, фотографии и видеоматериалы.',
  },
  {
    icon: Calendar,
    title: 'EVENTS',
    description: 'Присутствие бренда на школьных и FPV-мероприятиях.',
  },
  {
    icon: Users,
    title: 'COMMUNITY',
    description: 'Поддержка молодёжного технического сообщества.',
  },
];

export function PartnersSection({ partners }: PartnersSectionProps) {
  return (
    <section className="section bg-background-secondary">
      <div className="container">
        <SectionHeader
          eyebrow="BUILT WITH PARTNERS"
          title="Большие команды начинаются с маленьких шагов."
          subtitle="Мы ищем компании и организации, которые хотят поддержать развитие молодёжного FPV Racing, инженерного образования и технического творчества."
        />

        {/* Partners Grid */}
        {partners.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {partners.slice(0, 3).map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <PartnerCard partner={partner} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 mb-16">
            <div className="inline-flex items-center justify-center p-4 bg-surface rounded-full border border-border-subtle mb-4">
              <Handshake className="w-8 h-8 text-muted" />
            </div>
            <p className="font-mono text-sm text-muted">
              PARTNERS — OPEN FOR COLLABORATION
            </p>
            <p className="text-muted text-sm mt-2">
              Мы открыты к сотрудничеству с партнёрами
            </p>
          </div>
        )}

        {/* Partner CTA */}
        <div className="border-t border-border-subtle pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display font-bold text-2xl md:text-3xl text-white text-center mb-4">
              СТАНЬТЕ ПАРТНЁРОМ ATLANTFPV
            </h3>
            <p className="text-muted text-center mb-12 max-w-2xl mx-auto">
              Помогите нам построить команду следующего уровня.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {partnerBenefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-surface border border-border-subtle rounded-lg p-6 hover:border-border transition-colors"
                >
                  <div className="p-3 bg-surface-hover rounded-lg inline-block mb-4">
                    <benefit.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="font-display font-semibold text-sm text-white mb-2">
                    {benefit.title}
                  </h4>
                  <p className="text-muted text-sm">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="text-center">
              <Link to="/contact">
                <Button rightIcon={<ArrowRight className="w-4 h-4" />}>
                  BECOME A PARTNER
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
