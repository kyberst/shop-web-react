export interface AccordionReviewsProps {
  isOpen: boolean;
  onToggle: () => void;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
}
