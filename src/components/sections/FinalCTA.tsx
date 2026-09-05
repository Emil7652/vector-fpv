import { motion } from 'framer-motion';

export function FinalCTA() {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-accent rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-accent rounded-full" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
                    <p className="font-mono text-xs text-muted tracking-widest mb-4">
            УВИДИМСЯ В ВОЗДУХЕ.
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            VECTOR FPV
          </h2>
          <p className="font-mono text-accent text-lg tracking-widest mb-6">
            СТРОИМ. ЛЕТАЕМ. СОРЕВНУЕМСЯ.
          </p>
          <p className="text-muted text-sm max-w-md mx-auto">
            Молодая команда.
            <br />
            Серьёзные амбиции.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
