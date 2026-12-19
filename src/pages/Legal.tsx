import React from 'react';
import { useParams } from 'react-router-dom';
import { useBrand } from '../store/useTenant';

const COPY: Record<string, { title: string; body: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'This storefront collects the contact, shipping, and health details needed to start a clinical review.',
      'Information is used to coordinate intake, provider review, and pharmacy fulfillment. It is not sold.',
      'Questions about a specific clinic’s records can be sent to the support email published on this shop.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    body: [
      'Program prices on this storefront are the prices set for this clinic’s assigned catalog.',
      'Prescription products require a licensed provider review. Payment does not guarantee a prescription.',
      'If a clinician determines a program is not appropriate, the order is eligible for a refund under the clinic’s checkout terms.',
    ],
  },
  consent: {
    title: 'Telehealth Consent',
    body: [
      'By continuing, you agree that a licensed clinician may review your intake asynchronously or by message.',
      'Telehealth is not for emergencies. If you have an emergency, contact local emergency services.',
    ],
  },
  hipaa: {
    title: 'HIPAA Notice',
    body: [
      'Health information submitted through this storefront is handled as protected health information by the clinical network.',
      'You may request access to your records or ask questions through the support email on this shop.',
    ],
  },
};

export const Legal: React.FC = () => {
  const { slug } = useParams();
  const brandName = useBrand()?.brandName || 'Clinic';
  const page = COPY[slug || ''] || COPY.privacy;

  return (
    <div className="bg-[var(--brand-surface)] pt-28 pb-24 px-5 md:px-8">
      <article className="max-w-[760px] mx-auto">
        <p className="eyebrow">{brandName}</p>
        <h1 className="font-display text-4xl sm:text-5xl mt-3">{page.title}</h1>
        <div className="mt-8 space-y-4 text-[var(--brand-muted)] leading-relaxed">
          {page.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
};
