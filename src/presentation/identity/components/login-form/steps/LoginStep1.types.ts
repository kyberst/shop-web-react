export interface LoginStep1Props {
  email: string;
  setEmail: (email: string) => void;
  onNext: () => void;
  errors?: Record<string, string>;
}
