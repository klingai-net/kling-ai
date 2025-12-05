import { useEffect } from 'react';

export default function ChatBot() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Avoid injecting the script multiple times
    if (document.getElementById('ytawk-script')) return;

    const script = document.createElement('script');
    script.id = 'ytawk-script';
    // NOTE: Replace the src below with your exact ytawk.io widget script URL or embedding snippet if different.
    script.src = 'https://cdn.ytawk.io/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // keep the script persistent; do not remove on unmount to avoid reloading during navigation
    };
  }, []);

  // This component intentionally renders nothing — the ytawk.io widget handles its own UI.
  return null;
}
