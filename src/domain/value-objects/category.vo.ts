import { DomainError } from '@/domain/errors/domain.error';

/**
 * Value Object for Product Category
 */
export class CategoryValueObject {
  private static validCategories: string[] = [];

  private constructor(public readonly value: string) {
    this.validate();
  }

  private validate() {
    if (!this.value || this.value.trim() === '') {
      throw new DomainError('Category cannot be empty', 'INVALID_CATEGORY');
    }
    const valid = CategoryValueObject.validCategories;
    if (valid.length > 0 && !valid.includes(this.value)) {
      throw new DomainError(
        `Invalid category: "${this.value}". Must be one of: ${valid.join(', ')}`,
        'INVALID_CATEGORY'
      );
    }
  }

  public static create(value: string): CategoryValueObject {
    return new CategoryValueObject(value);
  }

  public static setValidCategories(categories: string[]): void {
    CategoryValueObject.validCategories = categories;
  }

  public static getValidCategories(): string[] {
    return CategoryValueObject.validCategories;
  }
}
