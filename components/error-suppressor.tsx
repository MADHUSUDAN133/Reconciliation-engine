'use client';

import { useEffect } from 'react';

export function ErrorSuppressor() {
    useEffect(() => {
        // Suppress MetaMask connection errors which are external to the app
        // These specific errors come from the browser extension and not the app code
        const handleError = (event: ErrorEvent) => {
            if (
                event.message?.includes('Failed to connect to MetaMask') ||
                event.filename?.includes('chrome-extension://')
            ) {
                // Prevent the error from hitting the console and error boundary
                event.stopImmediatePropagation();
                // Prevent default browser error handling
                event.preventDefault();
            }
        };

        const handleRejection = (event: PromiseRejectionEvent) => {
            if (
                event.reason?.message?.includes('Failed to connect to MetaMask') ||
                event.reason?.stack?.includes('chrome-extension://')
            ) {
                event.stopImmediatePropagation();
                event.preventDefault();
            }
        };

        window.addEventListener('error', handleError);
        window.addEventListener('unhandledrejection', handleRejection);

        return () => {
            window.removeEventListener('error', handleError);
            window.removeEventListener('unhandledrejection', handleRejection);
        };
    }, []);

    return null;
}
