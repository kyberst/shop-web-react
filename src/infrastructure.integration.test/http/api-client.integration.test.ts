import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { apiClient } from '@/shared/http/api-client';
import { emitToast } from '@/shared/utils/toast-emitter';

vi.mock('@/shared/utils/toast-emitter', () => ({
  emitToast: vi.fn(),
}));

describe('apiClient', () => {
  let originalFetch: typeof fetch;

  beforeEach(() => {
    originalFetch = global.fetch;
  });

  afterEach(() => {
    global.fetch = originalFetch;
    vi.clearAllMocks();
  });

  it('should make a GET request successfully', async () => {
    const mockResponse = {
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: vi.fn().mockResolvedValue({ success: true, data: { foo: 'bar' } }),
    };
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const result = await apiClient.get('/api/test');
    expect(result).toEqual({ foo: 'bar' });
    expect(global.fetch).toHaveBeenCalledWith('/api/v1/test', expect.objectContaining({ method: 'GET' }));
  });

  it('should make a POST request successfully', async () => {
    const mockResponse = {
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: vi.fn().mockResolvedValue({ success: true, data: { id: 1 } }),
    };
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const result = await apiClient.post('/api/test', { name: 'test' });
    expect(result).toEqual({ id: 1 });
    expect(global.fetch).toHaveBeenCalledWith('/api/v1/test', expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ name: 'test' }),
    }));
  });

  it('should throw an error and show toast on failure', async () => {
    const mockResponse = {
      ok: false,
      status: 400,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: vi.fn().mockResolvedValue({ success: false, message: 'Bad Request' }),
    };
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    await expect(apiClient.get('/api/fail')).rejects.toThrow('Bad Request');
    expect(emitToast).toHaveBeenCalledWith('Bad Request', 'error');
  });

  it('should not show toast on failure if silent is true', async () => {
    const mockResponse = {
      ok: false,
      status: 500,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: vi.fn().mockResolvedValue({ success: false, message: 'Server Error' }),
    };
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    await expect(apiClient.get('/api/fail', { silent: true })).rejects.toThrow('Server Error');
    expect(emitToast).not.toHaveBeenCalled();
  });
});
