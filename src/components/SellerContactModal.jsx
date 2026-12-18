import React from 'react';
import { X, Mail, Phone, UserRound } from 'lucide-react';

export default function SellerContactModal({ item, onClose }) {
  const contact = item.seller.contact;
  const isEmail = contact.includes('@');
  const isPhone = /^[+\d][\d\s().-]*$/.test(contact) && /\d/.test(contact);
  const href = isEmail ? `mailto:${contact}` : isPhone ? `tel:${contact}` : null;
  const ContactIcon = isEmail ? Mail : Phone;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/40 backdrop-blur-xs">
      <div className="relative w-full max-w-lg bg-surface rounded-3xl border border-subtle-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between p-6 border-b border-subtle-border bg-canvas/50">
          <div>
            <h3 className="text-lg font-bold text-navy">Contact Seller</h3>
            <p className="text-xs text-navy-secondary mt-0.5">Contact them directly about this listing</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact details"
            className="p-2 rounded-xl text-navy-muted hover:text-navy hover:bg-inset transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-brand-light text-brand flex items-center justify-center">
              <UserRound className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-navy text-sm truncate">{item.seller.name}</p>
              <p className="text-xs text-navy-secondary truncate mt-0.5">{item.title}</p>
            </div>
          </div>

          {href ? (
            <a
              href={href}
              className="w-full py-3 px-4 rounded-full bg-brand hover:bg-brand-hover text-white text-sm font-bold shadow-glow transition-all flex items-center justify-center gap-2"
            >
              <ContactIcon className="w-4 h-4" />
              <span>{contact}</span>
            </a>
          ) : (
            <p className="p-3 rounded-2xl bg-canvas text-sm text-navy break-all">{contact}</p>
          )}
        </div>
      </div>
    </div>
  );
}
