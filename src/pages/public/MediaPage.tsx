import { motion } from 'framer-motion';
import { Navbar, Footer } from '@/components/layout';
import { SectionHeader, MediaCard } from '@/components/shared';
import { Camera, Filter } from 'lucide-react';
import { useState } from 'react';
import { useMedia } from '@/hooks';
import { LoadingState } from '@/components/ui';

const categories = [
  { value: 'ALL', label: 'ALL' },
  { value: 'TRAINING', label: 'TRAINING' },
  { value: 'RACING', label: 'RACING' },
  { value: 'TEAM', label: 'TEAM' },
  { value: 'ENGINEERING', label: 'ENGINEERING' },
  { value: 'EVENTS', label: 'EVENTS' },
  { value: 'BEHIND_THE_SCENES', label: 'BEHIND THE SCENES' },
] as const;

export function MediaPage() {
  const { media, loading } = useMedia();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const publishedMedia = media.filter(m => m.published);
  const filteredMedia = activeCategory === 'ALL'
    ? publishedMedia
    : publishedMedia.filter(item => item.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="section bg-background">
          <div className="container">
            <SectionHeader
              eyebrow="FROM THE FLIGHT LOG"
              title="Наш путь — это тоже часть соревнования."
              subtitle="Фото и видео из жизни команды."
            />
          </div>
        </section>

        <section className="section bg-background-secondary">
          <div className="container">
            <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-4">
              <Filter className="w-4 h-4 text-muted flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-4 py-2 rounded-md text-sm font-mono tracking-widest whitespace-nowrap transition-colors ${
                    activeCategory === cat.value
                      ? 'bg-accent text-background'
                      : 'bg-surface text-muted hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {loading ? (
              <LoadingState message="Загрузка..." />
            ) : filteredMedia.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMedia.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <MediaCard item={item} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center p-6 bg-surface rounded-full border border-border-subtle mb-6">
                  <Camera className="w-12 h-12 text-muted" />
                </div>
                <p className="font-mono text-sm text-muted mb-2">MEDIA LIBRARY — BUILDING</p>
                <p className="text-muted text-sm max-w-md mx-auto">
                  Фото и видео материалы будут добавлены в ближайшее время.<br />Следите за обновлениями!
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
