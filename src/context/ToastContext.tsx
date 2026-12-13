import {
    createContext,
    useCallback,
    useContext,
    useRef,
    useState,
    type ReactNode,
} from 'react';
import type { Toast, ToastOptions, ToastContextValue, ToastPosition, ToastType } from '../types/toast.types';




const ToastContext = createContext<ToastContextValue | null>(null);

export const MAX_TOASTS = 5;

interface TimerState {
    timeoutId: ReturnType<typeof setTimeout>;
    startTime: number;
    remaining: number;
}

interface ToastProviderProps {
    children: ReactNode;
    position?: ToastPosition;
}

export function ToastProvider({ children, position = 'top-end' }: ToastProviderProps) {
    const [toasts, setToasts] = useState<Toast[]>([]);
    const timersRef = useRef<Map<string, TimerState>>(new Map());

    const clearTimer = useCallback((id: string) => {
        const timer = timersRef.current.get(id);
        if (timer) {
            clearTimeout(timer.timeoutId);
            timersRef.current.delete(id);
        }
    }, []);

    const removeToast = useCallback(
        (id: string) => {
            clearTimer(id);
            setToasts((prev) => prev.filter((t) => t.id !== id));
        },
        [clearTimer],
    );

    const scheduleRemoval = useCallback(
        (id: string, duration: number) => {
            const timeoutId = setTimeout(() => removeToast(id), duration);
            timersRef.current.set(id, {
                timeoutId,
                startTime: Date.now(),
                remaining: duration,
            });
        },
        [removeToast],
    );

    const showToast = useCallback(
        (options: ToastOptions | string): string => {
            const opts: ToastOptions = typeof options === 'string' ? { message: options } : options;
            const id = crypto.randomUUID();
            const duration = opts.persistent ? 0 : (opts.duration ?? 4000);

            const newToast: Toast = {
                id,
                message: opts.message,
                type: opts.type ?? 'info',
                duration,
                action: opts.action,
            };

            setToasts((prev) => {
                if (prev.length >= MAX_TOASTS) {
                    const [oldest, ...rest] = prev;
                    clearTimer(oldest.id);
                    return [...rest, newToast];
                }
                return [...prev, newToast];
            });

            if (duration > 0) {
                scheduleRemoval(id, duration);
            }

            return id;
        },
        [clearTimer, scheduleRemoval],
    );

    const pauseToast = useCallback((id: string) => {
        const timer = timersRef.current.get(id);
        if (!timer) return;
        clearTimeout(timer.timeoutId);
        const elapsed = Date.now() - timer.startTime;
        timer.remaining = Math.max(0, timer.remaining - elapsed);
    }, []);

    const resumeToast = useCallback(
        (id: string) => {
            const timer = timersRef.current.get(id);
            if (!timer || timer.remaining <= 0) return;
            timer.startTime = Date.now();
            timer.timeoutId = setTimeout(() => removeToast(id), timer.remaining);
        },
        [removeToast],
    );

    const createTypedToast = useCallback(
        (type: ToastType, options: string | Omit<ToastOptions, 'type'>) => {
            const opts = typeof options === 'string' ? { message: options } : options;
            return showToast({ ...opts, type });
        },
        [showToast]
    );

    const success = useCallback((opts: string | Omit<ToastOptions, 'type'>) => createTypedToast('success', opts), [createTypedToast]);
    const error = useCallback((opts: string | Omit<ToastOptions, 'type'>) => createTypedToast('error', opts), [createTypedToast]);
    const warning = useCallback((opts: string | Omit<ToastOptions, 'type'>) => createTypedToast('warning', opts), [createTypedToast]);
    const info = useCallback((opts: string | Omit<ToastOptions, 'type'>) => createTypedToast('info', opts), [createTypedToast]);

    return (
        <ToastContext.Provider
            value={{
                toasts,
                showToast,
                removeToast,
                pauseToast,
                resumeToast,
                position,
                success,
                error,
                warning,
                info
            }}
        >
            {children}
        </ToastContext.Provider>
    );
}

export function useToast(): ToastContextValue {
    const ctx = useContext(ToastContext);
    if (!ctx) {
        throw new Error('useToast doit être utilisé à l\'intérieur d\'un ToastProvider.');
    }
    return ctx;
}