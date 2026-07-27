import { CheckoutUseCase } from '@/application/use-cases/billing/checkout.use-case';
import { AuthUserResponseDto as User } from '@/application/dtos/response/auth/auth-user.response.dto';
import { CartItem } from '@/domain/entities/cart-item.entity';
import { Order } from '@/domain/entities/order.entity';
import { OrderStatus } from '@/shared/enums/orders/order-status.enum';
import { CheckoutRequestDto } from '@/application/dtos/request/billing/checkout.request.dto';

interface ProcessOrderParams {
  name: string;
  email: string;
  address: string;
  city: string;
  zip: string;
  country: string;
  user: User | null;
  items: CartItem[];
  getTotal: () => number;
  addOrder: (order: Order) => void;
  checkoutUseCase: CheckoutUseCase;
}

export const processOrderCreation = async ({
  name,
  email,
  address,
  city,
  zip,
  country,
  user,
  items,
  getTotal,
  addOrder,
  checkoutUseCase,
}: ProcessOrderParams): Promise<string> => {
  const fullAddress = [address, city, zip, country].filter(Boolean).join(', ');
  const shippingAddress = fullAddress.length >= 5 ? fullAddress : 'Default Shipping Address';
  const orderId = crypto.randomUUID();
  const userId = user?.id || '00000000-0000-0000-0000-000000000000';

  const orderPayload: CheckoutRequestDto = {
    id: orderId,
    userId,
    customer: name || user?.name || 'Guest',
    customerEmail: email || user?.email || 'guest@example.com',
    items: items.map((item: CartItem) => ({
      productId: item.id,
      quantity: Number(item.quantity),
      price: Number(item.price),
      name: item.name,
      imageUrl: item.imageUrl || '',
      moq: item.moq || 1
    })),
    total: getTotal(),
    shippingAddress
  };

  try {
    // VIOLACIÓN CORREGIDA: Ahora usamos el Caso de Uso de la capa de Aplicación
    await checkoutUseCase.execute(orderPayload);
  } catch (err: unknown) {
    console.error('Failed to process checkout via use case:', err);
    throw err;
  }

  addOrder({
    id: orderId,
    date: new Date().toISOString(),
    status: OrderStatus.Pending,
    customer: orderPayload.customer,
    customerEmail: orderPayload.customerEmail,
    userId: orderPayload.userId,
    total: orderPayload.total,
    items: items.map((item: CartItem) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      imageUrl: item.imageUrl
    }))
  });

  return orderId;
};
