/**
 * Checks password strength and OWASP compliance rules.
 * Keeps password checking modular and separate from AJV schemas.
 */
export interface PasswordStrengthResult {
  score: number;
  status: 'weak' | 'medium' | 'strong' | 'very-strong';
  isValid: boolean;
  errors: string[];
}

export function checkPasswordStrength(password: string, email?: string): PasswordStrengthResult {
  const errors: string[] = [];
  let score = 0;

  if (!password || password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  } else {
    score += 1;
  }

  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  if (hasLower) score += 1;
  if (hasUpper) score += 1;
  if (hasDigit) score += 1;
  if (hasSpecial) score += 1;

  if (password && password.length >= 12) {
    score += 1;
  }

  const commonPasswords = ['password', '12345678', 'qwertyuiop', 'admin123', 'password123', 'welcome1'];
  const lowerPassword = (password || '').toLowerCase();
  
  if (commonPasswords.some(common => lowerPassword.includes(common))) {
    errors.push('Password is too common or easy to guess');
    score = Math.max(1, score - 2);
  }

  if (email) {
    const emailPart = email.split('@')[0].toLowerCase();
    if (emailPart.length >= 4 && lowerPassword.includes(emailPart)) {
      errors.push('Password cannot contain your email username');
      score = Math.max(1, score - 2);
    }
  }

  let status: 'weak' | 'medium' | 'strong' | 'very-strong' = 'weak';
  if (errors.length === 0) {
    if (score >= 5) status = 'very-strong';
    else if (score >= 4) status = 'strong';
    else if (score >= 3) status = 'medium';
  }

  return {
    score,
    status,
    isValid: errors.length === 0,
    errors
  };
}
