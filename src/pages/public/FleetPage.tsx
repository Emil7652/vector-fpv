import { motion } from 'framer-motion';
import { Navbar, Footer } from '@/components/layout';
import { SectionHeader, FleetCard } from '@/components/shared';
import { Plane } from 'lucide-react';
import { useAircraft } from '@/hooks';
import { LoadingState } from '@/components/ui';

export function FleetPage() {
  const { aircraft, loading } = useAircraft();

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="section bg-background">
          <div className="container">
            <SectionHeader
              eyebrow="НАШ ФЛОТ"
              title="Наши машины. Наши сетапы. Наша эволюция."
              subtitle="Техника, которую мы строим, настраиваем и совершенствуем."
            />
          </div>
        </section>

        <section className="section bg-background-secondary">
          <div className="container">
            {loading ? (
              <LoadingState message="Загрузка..." />
            ) : aircraft.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {aircraft.map((craft, index) => (
                  <motion.div
                    key={craft.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <FleetCard aircraft={craft} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center p-6 bg-surface rounded-full border border-border-subtle mb-6">
                  <Plane className="w-12 h-12 text-muted" />
                </div>
                <p className="font-mono text-sm text-muted mb-2">ФЛОТ — В РАЗРАБОТКЕ</p>
                <p className="text-muted text-sm max-w-md mx-auto">
                  Информация о технике будет добавлена в ближайшее время.<br />Следите за обновлениями!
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
