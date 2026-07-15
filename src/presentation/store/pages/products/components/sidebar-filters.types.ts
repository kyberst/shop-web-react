export interface SidebarFiltersProps {
  categories: string[];
  category: string;
  setCategory: (category: string) => void;
  tradeAssurance: boolean;
  setTradeAssurance: (val: boolean) => void;
  verifiedOnly: boolean;
  setVerifiedOnly: (val: boolean) => void;
  tempMin: string;
  setTempMin: (val: string) => void;
  tempMax: string;
  setTempMax: (val: string) => void;
  handleApplyPrice: () => void;
  handleClearPrice: () => void;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
}
