import type { ReactNode } from 'react';

// ── EmptyState ──
type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="text-4xl mb-4">📭</div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      {description && <p className="text-sm text-gray-500 mb-4 max-w-sm">{description}</p>}
      {action}
    </div>
  );
}

// ── LoadingSkeleton ──
type LoadingSkeletonProps = {
  lines?: number;
  className?: string;
};

export function LoadingSkeleton({ lines = 3, className = '' }: LoadingSkeletonProps) {
  return (
    <div className={`animate-pulse space-y-3 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 bg-gray-200 rounded"
          style={{ width: `${100 - i * 15}%` }}
        />
      ))}
    </div>
  );
}

// ── ErrorBlock ──
type ErrorBlockProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
};

export function ErrorBlock({ title = '發生錯誤', message, onRetry }: ErrorBlockProps) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
      <div className="text-2xl mb-2">⚠️</div>
      <h3 className="text-lg font-medium text-red-800 mb-1">{title}</h3>
      <p className="text-sm text-red-600 mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 text-sm font-medium text-red-700 bg-red-100 rounded-lg hover:bg-red-200 transition-colors"
        >
          重新整理
        </button>
      )}
    </div>
  );
}

// ── Toast ──
type ToastProps = {
  message: string;
  type?: 'success' | 'error' | 'info';
  visible: boolean;
};

export function Toast({ message, type = 'info', visible }: ToastProps) {
  if (!visible) return null;
  const colors = {
    success: 'bg-green-600',
    error: 'bg-red-600',
    info: 'bg-gray-800',
  };

  return (
    <div className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg text-white text-sm font-medium shadow-lg ${colors[type]} transition-opacity`}>
      {message}
    </div>
  );
}
