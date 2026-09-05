import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar, Footer } from '@/components/layout';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { useNews } from '@/hooks';
import { LoadingState, Button } from '@/components/ui';

export function NewsArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { news, loading } = useNews();
  
  const article = news.find(n => n.slug === slug || n.id === slug);

  if (loading) return <LoadingState message="Загрузка..." />;
  
  if (!article) {
    return (
      <>
        <Navbar />
        <main className="pt-20 min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display font-bold text-4xl text-white mb-4">Статья не найдена</h1>
            <Link to="/news">
              <Button variant="secondary">Вернуться к новостям</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const formattedDate = new Date(article.created_at).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative bg-background">
          {article.cover_image && (
            <div className="absolute inset-0 h-64 md:h-80">
              <img
                src={article.cover_image}
                alt={article.title}
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background" />
            </div>
          )}
          <div className="container relative z-10 py-12 md:py-20">
            <Link 
              to="/news" 
              className="inline-flex items-center gap-2 text-muted hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Назад к новостям</span>
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
                {article.title}
              </h1>
              <div className="flex items-center gap-4 text-muted text-sm">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{formattedDate}</span>
                </div>
                {article.author && (
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="section bg-background-secondary">
          <div className="container">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-3xl mx-auto"
            >
              {article.cover_image && (
                <img
                  src={article.cover_image}
                  alt={article.title}
                  className="w-full rounded-lg mb-8"
                />
              )}
              <div className="prose prose-invert prose-lg max-w-none">
                {article.content.split('\n').map((paragraph, index) => (
                  <p key={index} className="text-muted leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}