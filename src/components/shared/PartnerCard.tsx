import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { Partner } from '@/types';

interface PartnerCardProps {
  partner: Partner;
}

const partnerTypeLabels: Record<string, string> = {
  MAIN_PARTNER: 'Главный партнёр',
  TECH_PARTNER: 'Технический партнёр',
  MEDIA_PARTNER: 'Медиа-партнёр',
  EVENT_PARTNER: 'Партнёр мероприятий',
};

const partnerTypeColors: Record<string, string> = {
  MAIN_PARTNER: 'text-accent border-accent',
  TECH_PARTNER: 'text-blue-500 border-blue-500',
  MEDIA_PARTNER: 'text-purple-500 border-purple-500',
  EVENT_PARTNER: 'text-cyan-500 border-cyan-500',
};

export function PartnerCard({ partner }: PartnerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <div className="group bg-surface border border-border-subtle rounded-lg p-6 hover:border-border transition-colors duration-300 h-full">
        {/* Logo */}
        <div className="flex items-center justify-center h-24 mb-4">
          {partner.logo ? (
            <img
              src={partner.logo}
              alt={partner.name}
              className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
            />
          ) : (
            <div className="w-16 h-16 bg-surface-hover rounded-lg flex items-center justify-center">
              <span className="font-display text-2xl text-muted">
                {partner.name.charAt(0)}
              </span>
            </div>
          )}
        </div>

        {/* Partner Type */}
        <p className={`font-mono text-xs tracking-widest mb-2 ${partnerTypeColors[partner.type]}`}>
          {partnerTypeLabels[partner.type]}
        </p>

        {/* Name */}
        <h3 className="font-display font-semibold text-lg text-white mb-3">
          {partner.name}
        </h3>

        {/* Description */}
        {partner.description && (
          <p className="text-muted text-sm mb-4 line-clamp-2">
            {partner.description}
          </p>
        )}

        {/* Website Link */}
        {partner.website && (
          <a
            href={partner.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-white transition-colors"
          >
            <span>Сайт партнёра</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </motion.div>
  );
}
