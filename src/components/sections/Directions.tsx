import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/shared';
import { Plane, Wrench, Gamepad2, Video } from 'lucide-react';

const directions = [
  {
    number: '01',
    title: 'FPV ГОНОКИ',
    description: 'Тренировки, трассы, тайм-триалы и соревнования.',
    icon: Plane,
  },
  {
    number: '02',
    title: 'ИНЖИНИРИНГ',
    description: 'Сборка, настройка, ремонт и изучение беспилотных систем.',
    icon: Wrench,
  },
  {
    number: '03',
    title: 'СИМУЛЯТОРЫ',
    description: 'Симуляторы и подготовка пилотов.',
    icon: Gamepad2,
  },
  {
    number: '04',
    title: 'МЕДИА',
    description: 'Видео, фотографии, истории команды и развитие собственного медиа.',
    icon: Video,
  },
];

export function Directions() {
  return (
    <section className="section bg-background-secondary">
      <div className="container">
        <SectionHeader
          eyebrow="НАПРАВЛЕНИЯ"
          title="Четыре направления. Одна команда."
          subtitle="FPV — это не просто полёты. Это инженерия, медиа и соревнования."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {directions.map((direction, index) => (
            <motion.div
              key={direction.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-surface border border-border-subtle rounded-lg p-6 md:p-8 hover:border-border transition-colors duration-300"
            >
              <div className="flex items-start gap-6">
                {/* Number */}
                <span className="font-mono text-4xl md:text-5xl font-bold text-border group-hover:text-accent/30 transition-colors">
                  {direction.number}
                </span>

                <div className="flex-1">
                  {/* Icon */}
                  <div className="mb-4">
                    <div className="p-3 bg-surface-hover rounded-lg inline-block">
                      <direction.icon className="w-6 h-6 text-accent" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-semibold text-xl text-white mb-2">
                    {direction.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted text-sm md:text-base">
                    {direction.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
