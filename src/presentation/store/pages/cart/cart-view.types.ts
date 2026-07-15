export interface CartViewProps {
  t: (key: string, options?: any) => string;
  items: any[];
  removeItem: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  getTotal: () => number;
}
