import React, { useState } from 'react';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { AccordionDetails } from './accordion-details.component';
import { AccordionSpecs } from './accordion-specs.component';
import { AccordionReviews } from './accordion-reviews.component';

import { ProductAccordionProps } from './product-accordion.types';

export const ProductAccordion: React.FC<ProductAccordionProps> = ({ t, product }) => {
  const [activeSection, setActiveSection] = useState<'details' | 'specifications' | 'reviews' | null>('details');

  const toggleSection = (section: 'details' | 'specifications' | 'reviews') => {
    setActiveSection(prev => (prev === section ? null : section));
  };

  return (
    <div id="product-detail-accordion-section" className="mt-8 space-y-4 font-sans">
      <AccordionDetails
        isOpen={activeSection === 'details'}
        onToggle={() => toggleSection('details')}
        t={t}
        product={product}
      />

      <AccordionSpecs
        isOpen={activeSection === 'specifications'}
        onToggle={() => toggleSection('specifications')}
        t={t}
        product={product}
      />

      <AccordionReviews
        isOpen={activeSection === 'reviews'}
        onToggle={() => toggleSection('reviews')}
        t={t}
      />
    </div>
  );
};
