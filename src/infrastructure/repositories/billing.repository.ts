/**
 * Interface for the Billing Repository (Domain Layer)
 */
export interface IBillingRepository {
  checkout(orderData: any): Promise<{ orderId: string }>;
}
