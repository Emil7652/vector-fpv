import { motion } from 'framer-motion';
import { Navbar, Footer } from '@/components/layout';
import { SectionHeader, NewsCard } from '@/components/shared';
import { FileText } from 'lucide-react';
import { useNews } from '@/hooks';
import { LoadingState } from '@/components/ui';

export function NewsPage() {
  const { news, loading } = useNews();
  const publishedNews = news.filter(n => n.published);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="section bg-background">
          <div className="container">
            <SectionHeader
              eyebrow="NEWS"
              title="Последние новости"
              subtitle="Обновления команды, события и достижения."
            />
          </div>
        </section>

        <section className="section bg-background-secondary">
          <div className="container">
            {loading ? (
              <LoadingState message="Загрузка..." />
            ) : publishedNews.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {publishedNews.map((article, index) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <NewsCard article={article} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center p-6 bg-surface rounded-full border border-border-subtle mb-6">
                  <FileText className="w-12 h-12 text-muted" />
                </div>
                <p className="font-mono text-sm text-muted mb-2">NEWS — COMING SOON</p>
                <p className="text-muted text-sm max-w-md mx-auto">
                  Новости команды будут публиковаться здесь.<br />Следите за обновлениями!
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
