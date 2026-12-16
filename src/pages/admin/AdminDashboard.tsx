import { motion } from 'framer-motion';
import { Users, Plane, Calendar, Handshake, Clock, Trophy, Flag, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTeam, useAircraft, useEvents, usePartners, useMedia } from '@/hooks';

export function AdminDashboard() {
  const { members } = useTeam();
  const { aircraft } = useAircraft();
  const { events } = useEvents();
  const { partners } = usePartners();
  const { media } = useMedia();

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display font-bold text-2xl md:text-3xl text-white mb-2">
          ATLANT CONTROL
        </h1>
        <p className="text-muted">Обзор панели управления</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
        <StatCard icon={<Users className="w-5 h-5" />} label="УЧАСТНИКОВ" value={members.length} />
        <StatCard icon={<Plane className="w-5 h-5" />} label="ДРОНОВ" value={aircraft.length} />
        <StatCard icon={<Calendar className="w-5 h-5" />} label="СОБЫТИЙ" value={events.length} />
        <StatCard icon={<Handshake className="w-5 h-5" />} label="ПАРТНЁРОВ" value={partners.length} />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
        <StatCard icon={<Clock className="w-5 h-5" />} label="ПОЛЁТОВ В МЕСЯЦ" value={0} />
        <StatCard icon={<Flag className="w-5 h-5" />} label="КРУГОВ" value={0} />
        <StatCard icon={<Trophy className="w-5 h-5" />} label="ГОНОК" value={0} />
        <StatCard icon={<Camera className="w-5 h-5" />} label="МЕДИА" value={media.length} />
      </div>

            {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="font-display font-semibold text-lg text-white mb-4">
          Быстрые действия
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickActionCard title="Добавить участника" description="Добавить нового пилота или члена команды" href="/admin/team" />
          <QuickActionCard title="Добавить дрон" description="Зарегистрировать новый дрон во флоте" href="/admin/fleet" />
          <QuickActionCard title="Добавить событие" description="Создать новое событие или соревнование" href="/admin/events" />
          <QuickActionCard title="Добавить медиа" description="Загрузить фото или видео" href="/admin/media" />
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="font-display font-semibold text-lg text-white mb-4">
          Последняя активность
        </h2>
        <div className="bg-surface border border-border-subtle rounded-lg p-6">
          <p className="text-muted text-sm text-center py-8">
            Нет недавней активности. Начните с добавления контента в базу данных.
          </p>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
}

function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface border border-border-subtle rounded-lg p-4 md:p-6"
    >
      <div className="flex items-center gap-2 text-muted mb-2">{icon}</div>
      <p className="font-mono text-3xl font-bold text-white mb-1">{value}</p>
      <p className="font-mono text-xs text-muted tracking-widest">{label}</p>
    </motion.div>
  );
}

interface QuickActionCardProps {
  title: string;
  description: string;
  href: string;
}

function QuickActionCard({ title, description, href }: QuickActionCardProps) {
  return (
    <Link
      to={href}
      className="bg-surface border border-border-subtle rounded-lg p-4 hover:border-border transition-colors group"
    >
      <h3 className="font-display font-semibold text-white mb-1 group-hover:text-accent transition-colors">
        {title}
      </h3>
      <p className="text-muted text-sm">{description}</p>
    </Link>
  );
}