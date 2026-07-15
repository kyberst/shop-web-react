export interface RegisterStep1Props {
  name: string;
  setName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  onNext: () => void;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
  errors?: Record<string, string>;
}
