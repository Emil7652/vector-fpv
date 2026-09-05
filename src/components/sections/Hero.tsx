import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background - gradient only, no image */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-background-secondary to-background" />

      {/* Grid Lines */}
      <div className="absolute inset-0 z-10 opacity-10">
        <div className="w-full h-full grid-lines" />
      </div>

            {/* Content */}
      <div className="relative z-20 container text-center pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-xs text-muted tracking-widest mb-6"
          >
            TATARSTAN • RUSSIA • EST. 2026
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-white mb-4 tracking-tight"
          >
            VECTOR FPV
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-mono text-accent text-lg md:text-xl tracking-widest mb-8"
          >
            BUILD. FLY. RACE.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-muted text-base md:text-lg max-w-2xl mx-auto mb-12"
          >
            Молодёжная FPV Racing Team из Татарстана.
            <br className="hidden md:block" />
            Пилотируем. Собираем. Настраиваем. Соревнуемся.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
                        <Link
              to="/team"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-background font-display font-bold text-sm tracking-wide rounded-md hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20"
            >
              КОМАНДА
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/racing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-display font-bold text-sm tracking-wide rounded-md hover:bg-white/20 transition-colors"
            >
              НАШ ПУТЬ
            </Link>
          </motion.div>
        </motion.div>
      </div>

            {/* Telemetry Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-border-subtle bg-background/50 backdrop-blur-sm">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 md:py-6">
            <TelemetryItem label="TEAM" value="01" icon={<Users className="w-4 h-4" />} />
            <TelemetryItem label="ESTABLISHED" value="2026" />
            <TelemetryItem label="DISCIPLINE" value="FPV RACING" />
            <TelemetryItem label="BASE" value="TATARSTAN" />
          </div>
        </div>
      </div>

          </section>
  );
}

interface TelemetryItemProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

function TelemetryItem({ label, value, icon }: TelemetryItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="flex items-center gap-3"
    >
      {icon && <span className="text-accent">{icon}</span>}
      <div>
        <p className="font-mono text-xs text-muted tracking-widest">{label}</p>
        <p className="font-mono text-lg md:text-xl text-white font-medium">{value}</p>
      </div>
    </motion.div>
  );
}