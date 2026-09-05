import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { TeamMember } from '@/types';

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to={`/team/${member.id}`}
        className="group block bg-surface border border-border-subtle rounded-lg overflow-hidden hover:border-border transition-colors duration-300"
      >
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden">
          {member.photo ? (
            <img
              src={member.photo}
              alt={member.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-surface-hover flex items-center justify-center">
              <span className="font-display text-4xl text-muted">
                {member.name.charAt(0)}
              </span>
            </div>
          )}
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          {/* Number */}
          {member.number && (
            <span className="font-mono text-xs text-muted tracking-widest mb-1 block">
              №{String(member.number).padStart(2, '0')}
            </span>
          )}
          
          {/* Name */}
          <h3 className="font-display font-semibold text-lg text-white mb-1">
            {member.name}
          </h3>
          
          {/* Nickname */}
          {member.nickname && (
            <p className="text-muted text-sm mb-2">
              {member.nickname}
            </p>
          )}
          
          {/* Role */}
          <p className="font-mono text-xs text-accent tracking-widest">
            {member.role.toUpperCase()}
          </p>

                    {/* View Profile Link */}
          <div className="flex items-center gap-2 mt-4 text-sm text-muted group-hover:text-white transition-colors">
            <span>ПРОФИЛЬ</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
