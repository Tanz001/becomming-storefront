import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { useBrand } from '../store/useTenant';
import { useStore } from '../store/useStore';

export const Contact: React.FC = () => {
  const brand = useBrand();
  const pushToast = useStore((s) => s.pushToast);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const supportEmail = brand?.supportEmail || '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 8) {
      pushToast('Please complete the form', 'Name, email, and a short message are required.', 'danger');
      return;
    }
    if (supportEmail) {
      const subject = encodeURIComponent(`${brand?.brandName || 'Storefront'} inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
      window.location.href = `mailto:${supportEmail}?subject=${subject}&body=${body}`;
    }
    pushToast('Message ready', supportEmail ? `Opening email to ${supportEmail}` : 'Support email is not set yet.', 'success');
  };

  return (
    <div className="bg-[var(--brand-surface)] pt-28 pb-24 px-5 md:px-8">
      <div className="max-w-[980px] mx-auto grid lg:grid-cols-2 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Contact</p>
          <h1 className="font-display text-4xl sm:text-5xl mt-3 leading-tight">
            Talk with {brand?.brandName || 'the clinic'}
          </h1>
          <p className="mt-4 text-[var(--brand-muted)] leading-relaxed">
            Questions about programs, shipping, or an existing review can go to the support address
            this storefront publishes.
          </p>
          {supportEmail ? (
            <a
              href={`mailto:${supportEmail}`}
              className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-[var(--brand-border)] bg-white px-5 py-4"
            >
              <Mail className="w-4 h-4 text-[var(--brand-accent)]" />
              <span className="text-sm">{supportEmail}</span>
            </a>
          ) : (
            <p className="mt-8 text-sm text-[var(--brand-muted)]">
              This clinic has not published a support email yet.
            </p>
          )}
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[28px] bg-white border border-[var(--brand-border)] p-6 sm:p-8 space-y-4"
        >
          <label className="block text-xs text-[var(--brand-muted)]">
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full h-12 rounded-[14px] border border-[var(--brand-border)] px-4 text-sm text-[var(--brand-ink)]"
            />
          </label>
          <label className="block text-xs text-[var(--brand-muted)]">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full h-12 rounded-[14px] border border-[var(--brand-border)] px-4 text-sm text-[var(--brand-ink)]"
            />
          </label>
          <label className="block text-xs text-[var(--brand-muted)]">
            Message
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="mt-1.5 w-full rounded-[14px] border border-[var(--brand-border)] px-4 py-3 text-sm text-[var(--brand-ink)]"
            />
          </label>
          <button type="submit" className="btn-primary-gold w-full h-12 text-sm">
            Send message
          </button>
        </motion.form>
      </div>
    </div>
  );
};
