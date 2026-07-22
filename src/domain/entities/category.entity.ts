export interface Category {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  image?: string;
  isActive?: boolean;
}

export class CategoryEntity implements Category {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly slug?: string,
    public readonly description?: string,
    public readonly image?: string,
    public readonly isActive: boolean = true
  ) {
    this.validate();
  }

  private validate() {
    if (!this.name || this.name.trim() === '') {
      throw new Error('Category name cannot be empty');
    }
  }
}
