import { motion } from 'framer-motion';
import { SectionHeader, FleetCard } from '@/components/shared';
import { Button } from '@/components/ui';
import { Link } from 'react-router-dom';
import { ArrowRight, Plane } from 'lucide-react';
import type { Aircraft } from '@/types';

interface FleetSectionProps {
  aircraft: Aircraft[];
}

export function FleetSection({ aircraft }: FleetSectionProps) {
  const displayAircraft = aircraft.slice(0, 3);

  return (
    <section className="section bg-background-secondary">
      <div className="container">
                <SectionHeader
          eyebrow="НАШ ФЛОТ"
          title="Наши машины. Наши сетапы. Наша эволюция."
          subtitle="Техника, которую мы строим, настраиваем и совершенствуем."
        />

        {displayAircraft.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {displayAircraft.map((craft, index) => (
                <motion.div
                  key={craft.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <FleetCard aircraft={craft} />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Link to="/fleet">
                <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  ПОСМОТРЕТЬ ПОЛНЫЙ ФЛОТ
                </Button>
              </Link>
            </motion.div>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center p-4 bg-surface rounded-full border border-border-subtle mb-4">
              <Plane className="w-8 h-8 text-muted" />
            </div>
            <p className="font-mono text-sm text-muted">
              FLEET BUILDING — IN PROGRESS
            </p>
            <p className="text-muted text-sm mt-2">
              Информация о технике будет добавлена в ближайшее время
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
