import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User } from 'lucide-react';
import type { NewsItem } from '@/types';

interface NewsCardProps {
  article: NewsItem;
}

export function NewsCard({ article }: NewsCardProps) {
  const formattedDate = new Date(article.created_at).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to={`/news/${article.id}`}
        className="group block bg-surface border border-border-subtle rounded-lg overflow-hidden hover:border-border transition-colors duration-300"
      >
        {/* Cover Image */}
        <div className="relative aspect-video overflow-hidden">
          {article.cover_image ? (
            <img
              src={article.cover_image}
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-surface-hover flex items-center justify-center">
              <svg
                className="w-16 h-16 text-muted"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14,2 14,8 20,8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10,9 9,9 8,9" />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          {/* Meta */}
          <div className="flex items-center gap-4 text-muted text-sm mb-3">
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

          {/* Title */}
          <h3 className="font-display font-semibold text-lg text-white mb-2 line-clamp-2 group-hover:text-accent transition-colors">
            {article.title}
          </h3>

          {/* Excerpt */}
          {article.excerpt && (
            <p className="text-muted text-sm line-clamp-2 mb-4">
              {article.excerpt}
            </p>
          )}

          {/* Read More */}
          <div className="flex items-center gap-2 text-sm text-muted group-hover:text-white transition-colors">
            <span>Читать статью</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
