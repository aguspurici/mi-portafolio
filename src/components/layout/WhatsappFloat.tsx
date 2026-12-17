import React from 'react';
import { contactInfo } from '@/data/contact';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';
import { Dictionary } from '@/types/dictionary';

interface WhatsappFloatProps {
  dict: Dictionary['contact'];
}

export function WhatsappFloat({ dict }: WhatsappFloatProps) {
  const message = encodeURIComponent(dict.whatsappMessage);
  const href = `https://wa.me/${contactInfo.whatsapp}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.whatsappAria}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 size-12 sm:size-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg flex items-center justify-center transition-transform motion-safe:hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-500"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <WhatsappIcon className="w-7 h-7 fill-current" />
    </a>
  );
}
