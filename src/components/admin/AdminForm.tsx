interface AdminFormProps {
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent) => void;
  isLoading?: boolean;
  submitLabel?: string;
  cancelLabel?: string;
  onCancel?: () => void;
}

export function AdminForm({
  children,
  onSubmit,
  isLoading = false,
  submitLabel = 'Save',
  cancelLabel = 'Cancel',
  onCancel,
}: AdminFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {children}
      
      <div className="flex items-center gap-4 pt-6 border-t border-border-subtle">
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-2.5 bg-accent text-background font-display font-semibold text-sm rounded-md hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Saving...' : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="px-6 py-2.5 bg-surface text-white font-display text-sm rounded-md hover:bg-surface-hover border border-border-subtle disabled:opacity-50 transition-colors"
          >
            {cancelLabel}
          </button>
        )}
      </div>
    </form>
  );
}