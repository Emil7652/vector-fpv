import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useState, useEffect } from 'react';
import { LoadingState } from '@/components/ui';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export function AdminLayout() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    checkAuth();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
      setIsLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function checkAuth() {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      setIsAuthenticated(!!session);
    } catch {
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  }

  // Безопасность: логируем попытки доступа (можно подключить аналитику)
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Попытка неавторизованного доступа
      console.warn('Unauthorized access attempt to:', location.pathname);
    }
  }, [isLoading, isAuthenticated, location.pathname]);

  if (isLoading) return <LoadingState message="Проверка авторизации..." />;
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar />
      <main className="flex-1 ml-0 md:ml-64 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}