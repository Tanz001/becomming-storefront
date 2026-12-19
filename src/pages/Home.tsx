import React, { useRef } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { ProductsSection } from '../components/sections/ProductsSection';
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
      <ProductsSection />
    </div>
  );
};
