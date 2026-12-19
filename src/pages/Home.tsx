import React, { useRef } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { TrustMarquee } from '../components/sections/TrustMarquee';
import { CategoryShowcase } from '../components/sections/CategoryShowcase';
import { ProductsSection } from '../components/sections/ProductsSection';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { WhyBecomingSection } from '../components/sections/WhyBecomingSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { ComparisonSection } from '../components/sections/ComparisonSection';
import { FaqSection } from '../components/sections/FaqSection';
import { FinalCtaSection } from '../components/sections/FinalCtaSection';
import { useReveal } from '../hooks/useReveal';

interface HomeProps {
  ready: boolean;
}

export const Home: React.FC<HomeProps> = ({ ready }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useReveal(pageRef, [ready]);

  return (
    <div ref={pageRef}>
      <HeroSection ready={ready} />
      <TrustMarquee />
      <CategoryShowcase />
      <ProductsSection />
      <HowItWorksSection />
      <WhyBecomingSection />
      <TestimonialsSection />
      <ComparisonSection />
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
};
