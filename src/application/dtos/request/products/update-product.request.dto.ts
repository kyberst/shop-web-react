import { CreateProductRequestDto } from './create-product.request.dto';

export interface UpdateProductRequestDto extends Partial<CreateProductRequestDto> {
  id: string;
  isActive?: boolean;
}
