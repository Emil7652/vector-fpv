import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/shared';
import { useSettings } from '@/hooks';

export function Intro() {
  const { siteSettings } = useSettings();
  
  return (
    <section className="section bg-background">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
                        <SectionHeader
              title="МЫ НЕ ПРОСТО ЛЕТАЕМ."
              subtitle="Мы строим команду."
              align="left"
              size="lg"
            />
            <div className="space-y-6 text-muted">
              <p className="text-base md:text-lg leading-relaxed">
                VECTOR FPV — это молодёжная команда, созданная вокруг FPV Racing, инженерии и технологий.
              </p>
              <p className="text-base md:text-lg leading-relaxed">
                Мы начинаем с малого: тренируемся, изучаем симуляторы, собираем и настраиваем технику и постепенно готовимся выйти на соревновательный уровень.
              </p>
              <p className="text-base md:text-lg leading-relaxed">
                Наша задача — создать команду, которая развивается вместе со своими пилотами.
              </p>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-border-subtle bg-surface-hover">
              {siteSettings?.hero_image ? (
                <img
                  src={siteSettings.hero_image}
                  alt="VECTOR FPV Team"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted">
                  <span className="text-sm">Загрузите фото в настройках</span>
                </div>
              )}
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-accent/20 rounded-lg" />
            <div className="absolute -top-4 -left-4 w-20 h-20 border border-accent/20 rounded-lg" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
