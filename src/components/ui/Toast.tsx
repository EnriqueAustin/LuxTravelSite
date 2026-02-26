'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

interface ToastProps {
    message: string;
    show: boolean;
    onClose: () => void;
}

export default function Toast({ message, show, onClose }: ToastProps) {
    useEffect(() => {
        if (show) {
            const timer = setTimeout(onClose, 4000);
            return () => clearTimeout(timer);
        }
    }, [show, onClose]);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: 60, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] glass px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3"
                    role="alert"
                    aria-live="assertive"
                >
                    <span className="text-accent-cyan text-xl">✓</span>
                    <span className="text-ivory text-sm font-medium">{message}</span>
                    <button
                        onClick={onClose}
                        className="ml-2 text-ivory-muted hover:text-ivory transition-colors"
                        aria-label="Dismiss notification"
                    >
                        ✕
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
