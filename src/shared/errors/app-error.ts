export class AppError extends Error {
  constructor(
    public message: string,
    public code: string,
    public resultType?: string,
    public errorDetails?: unknown
  ) {
    super(message);
    this.name = 'AppError';
  }
}
