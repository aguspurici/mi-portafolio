'use client';

import { useState, useEffect } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  label: string;
  copiedLabel: string;
  errorLabel: string;
}

export function CopyEmailButton({
  email,
  label,
  copiedLabel,
  errorLabel,
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  useEffect(() => {
    if (status === 'copied' || status === 'error') {
      const timer = setTimeout(() => {
        setStatus('idle');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="relative inline-flex flex-col items-center w-full max-w-md">
      {status === 'copied' && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-accent text-accent-foreground rounded-md text-xs font-medium shadow-md whitespace-nowrap z-10 animate-fade-in">
          {copiedLabel}
        </div>
      )}
      {status === 'error' && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-red-600 text-white rounded-md text-xs font-medium shadow-md whitespace-nowrap z-10">
          {errorLabel}
        </div>
      )}
      <button
        type="button"
        onClick={handleCopy}
        className="relative flex items-center justify-between gap-2 px-3 sm:px-5 py-4 rounded-xl bg-surface-deep border-2 border-accent hover:bg-accent/10 text-foreground transition-all duration-200 text-base font-medium shadow-sm w-full group cursor-pointer"
        title={label}
        aria-label={label + ": " + email}
      >
        <span className="min-w-0 text-sm md:text-base [overflow-wrap:anywhere] font-mono tracking-tight text-foreground/90">{email}</span>
        <span className="text-lg text-accent shrink-0">
          {status === 'copied' ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5 text-accent" />}
        </span>
      </button>

      <div className="sr-only" aria-live="polite">
        {status === 'copied' ? copiedLabel : status === 'error' ? errorLabel : ''}
      </div>
    </div>
  );
}
