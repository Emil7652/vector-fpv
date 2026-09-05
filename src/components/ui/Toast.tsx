import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { useEffect, useCallback } from 'react';

type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastProps {
  toast: Toast;
  onDismiss: (id: string) => void;
}

const toastConfig: Record<ToastType, { icon: typeof CheckCircle; color: string }> = {
  success: { icon: CheckCircle, color: 'text-green-500' },
  error: { icon: AlertCircle, color: 'text-red-500' },
  info: { icon: Info, color: 'text-blue-500' },
  warning: { icon: AlertTriangle, color: 'text-yellow-500' },
};

function ToastItem({ toast, onDismiss }: ToastProps) {
  const config = toastConfig[toast.type];
  const Icon = config.icon;

  useEffect(() => {
    if (toast.duration !== 0) {
      const timer = setTimeout(() => {
        onDismiss(toast.id);
      }, toast.duration || 5000);
      return () => clearTimeout(timer);
    }
  }, [toast.id, toast.duration, onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      className={`
        flex items-center gap-3 p-4
        bg-surface border border-border rounded-lg
        shadow-lg min-w-[300px] max-w-[400px]
      `}
    >
      <Icon className={`w-5 h-5 flex-shrink-0 ${config.color}`} />
      <p className="flex-1 text-sm text-white">{toast.message}</p>
      <button
        onClick={() => onDismiss(toast.id)}
        className="text-muted hover:text-white transition-colors"
        aria-label="Dismiss"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

interface ToastContainerProps {
  toasts: Toast[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

// Toast Hook
type ToastDispatch = (toast: Omit<Toast, 'id'>) => void;

let toastId = 0;
let globalDispatch: ToastDispatch | null = null;

export function useToast() {
  const dispatch = useCallback((toast: Omit<Toast, 'id'>) => {
    if (globalDispatch) {
      globalDispatch(toast);
    }
  }, []);

  return {
    success: (message: string, duration?: number) =>
      dispatch({ type: 'success', message, duration }),
    error: (message: string, duration?: number) =>
      dispatch({ type: 'error', message, duration }),
    info: (message: string, duration?: number) =>
      dispatch({ type: 'info', message, duration }),
    warning: (message: string, duration?: number) =>
      dispatch({ type: 'warning', message, duration }),
  };
}

export function setToastDispatch(dispatch: ToastDispatch) {
  globalDispatch = dispatch;
}

export function generateToastId(): string {
  return `toast-${++toastId}`;
}
