import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

interface LeaderboardProps {
  entries: Array<{
    position: number;
    pilot_id: string;
    pilot_name: string;
    best_lap?: number | null;
    races?: number;
    points?: number;
  }>;
}

export function Leaderboard({ entries }: LeaderboardProps) {
  if (entries.length === 0) {
    return (
      <div className="bg-surface border border-border-subtle rounded-lg p-8 text-center">
        <p className="font-mono text-sm text-muted">
          DATA COLLECTION — IN PROGRESS
        </p>
        <p className="text-muted text-sm mt-2">
          Season 01 statistics will appear here
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="overflow-x-auto"
    >
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="px-4 py-3 text-left font-mono text-xs text-muted tracking-widest">
              POS
            </th>
            <th className="px-4 py-3 text-left font-mono text-xs text-muted tracking-widest">
              PILOT
            </th>
            <th className="px-4 py-3 text-left font-mono text-xs text-muted tracking-widest">
              BEST LAP
            </th>
            <th className="px-4 py-3 text-left font-mono text-xs text-muted tracking-widest">
              RACES
            </th>
            <th className="px-4 py-3 text-left font-mono text-xs text-muted tracking-widest">
              POINTS
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => (
            <motion.tr
              key={entry.pilot_id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="border-b border-border-subtle hover:bg-surface-hover transition-colors"
            >
              <td className="px-4 py-4">
                {entry.position <= 3 ? (
                  <div className="flex items-center gap-2">
                    <Trophy
                      className={`w-4 h-4 ${
                        entry.position === 1
                          ? 'text-yellow-500'
                          : entry.position === 2
                          ? 'text-gray-400'
                          : 'text-orange-600'
                      }`}
                    />
                    <span className="font-mono text-sm text-white">
                      {entry.position}
                    </span>
                  </div>
                ) : (
                  <span className="font-mono text-sm text-muted">
                    {entry.position}
                  </span>
                )}
              </td>
              <td className="px-4 py-4">
                <span className="font-display text-sm text-white">
                  {entry.pilot_name}
                </span>
              </td>
              <td className="px-4 py-4">
                <span className="font-mono text-sm text-muted">
                  {entry.best_lap ? `${entry.best_lap.toFixed(3)}s` : '—'}
                </span>
              </td>
              <td className="px-4 py-4">
                <span className="font-mono text-sm text-muted">
                  {entry.races ?? '—'}
                </span>
              </td>
              <td className="px-4 py-4">
                <span className="font-mono text-sm text-accent">
                  {entry.points ?? '—'}
                </span>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
