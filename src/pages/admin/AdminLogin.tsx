import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import { Input, Button } from '@/components/ui';
import { useNavigate } from 'react-router-dom';

// Защита от брутфорса: ограничение попыток входа
const MAX_ATTEMPTS = 5;
const LOCKOUT_TIME = 15 * 60 * 1000; // 15 минут

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutEndTime, setLockoutEndTime] = useState<number | null>(null);
  const navigate = useNavigate();

  // Проверка блокировки при загрузке
  useEffect(() => {
    const storedAttempts = localStorage.getItem('loginAttempts');
    const storedLockout = localStorage.getItem('lockoutEndTime');
    
    if (storedAttempts) {
      const parsedAttempts = parseInt(storedAttempts, 10);
      setAttempts(parsedAttempts);
      
      if (storedLockout) {
        const lockoutEnd = parseInt(storedLockout, 10);
        if (Date.now() < lockoutEnd) {
          setIsLocked(true);
          setLockoutEndTime(lockoutEnd);
        } else {
          // Блокировка истекла
          localStorage.removeItem('loginAttempts');
          localStorage.removeItem('lockoutEndTime');
          setAttempts(0);
        }
      }
    }
  }, []);

  // Таймер обратного отсчёта
  useEffect(() => {
    if (isLocked && lockoutEndTime) {
      const interval = setInterval(() => {
        if (Date.now() >= lockoutEndTime) {
          setIsLocked(false);
          setLockoutEndTime(null);
          setAttempts(0);
          localStorage.removeItem('loginAttempts');
          localStorage.removeItem('lockoutEndTime');
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isLocked, lockoutEndTime]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLocked) return;
    
    setError('');
    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      
      // Успешный вход - сбрасываем счётчик
      localStorage.removeItem('loginAttempts');
      localStorage.removeItem('lockoutEndTime');
      navigate('/admin');
    } catch (err) {
      // Увеличиваем счётчик попыток
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      localStorage.setItem('loginAttempts', newAttempts.toString());
      
      if (newAttempts >= MAX_ATTEMPTS) {
        // Блокируем на 15 минут
        const lockoutEnd = Date.now() + LOCKOUT_TIME;
        setIsLocked(true);
        setLockoutEndTime(lockoutEnd);
        localStorage.setItem('lockoutEndTime', lockoutEnd.toString());
        setError('Слишком много попыток. Попробуйте через 15 минут.');
      } else {
        const remaining = MAX_ATTEMPTS - newAttempts;
        setError(`Неверный email или пароль. Осталось попыток: ${remaining}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Форматирование оставшегося времени
  const getRemainingTime = () => {
    if (!lockoutEndTime) return '';
    const remaining = Math.max(0, Math.ceil((lockoutEndTime - Date.now()) / 1000 / 60));
    return `Подождите ${remaining} мин.`;
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="font-display font-bold text-2xl text-white mb-2">
            AtlantFPV
          </h1>
          <p className="font-mono text-sm text-accent tracking-widest">
            ПАНЕЛЬ УПРАВЛЕНИЯ
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-surface border border-border-subtle rounded-lg p-6 md:p-8">
          <h2 className="font-display font-semibold text-lg text-white mb-6">
            Вход
          </h2>

          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-md">
              <p className="text-red-500 text-sm">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <Input
              type="email"
              label="Электронная почта"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@atlantfpv.ru"
              required
            />
            <Input
              type="password"
              label="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

                    <Button
            type="submit"
            isLoading={isLoading}
            disabled={isLocked}
            className="w-full mt-6"
          >
            {isLocked ? getRemainingTime() : 'ВОЙТИ'}
          </Button>
        </form>
      </motion.div>
    </div>
  );
}