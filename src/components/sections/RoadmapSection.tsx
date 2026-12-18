import { SectionHeader, Timeline } from '@/components/shared';
import type { RoadmapItem } from '@/types';

interface RoadmapSectionProps {
  items: RoadmapItem[];
}

export function RoadmapSection({ items }: RoadmapSectionProps) {
  return (
    <section className="section bg-background">
      <div className="container">
        <SectionHeader
          eyebrow="ROAD TO RACING"
          title="Мы только начинаем."
          subtitle="Путь от идеи до первых соревнований."
        />

        {items.length > 0 ? (
          <Timeline items={items} />
        ) : (
          <div className="text-center py-12">
            <p className="font-mono text-sm text-muted">
              ДОРОЖНАЯ КАРТА — СКОРО
            </p>
            <p className="text-muted text-sm mt-2">
              Этапы развития команды будут опубликованы в ближайшее время
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
