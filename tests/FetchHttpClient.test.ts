import { FetchHttpClient } from '../src/transport/FetchHttpClient';

describe('FetchHttpClient', () => {
  it('builds request url by baseURL and parses BaseResult payload', async () => {
    const calls: Array<{ url: string; init: any }> = [];

    const fetchFn = (async (url: string, init: any) => {
      calls.push({ url, init });
      return {
        ok: true,
        status: 200,
        statusText: 'OK',
        async text() {
          return JSON.stringify({
            status: 200,
            msg: 'ok',
            copywriting: '',
            result: { foo: 'bar' },
          });
        },
      } as unknown as Response;
    }) as typeof fetch;

    const client = new FetchHttpClient({
      baseURL: 'https://example.com',
      fetchFn,
      defaultHeaders: { 'x-token': 'abc' },
    });

    const result = await client.post('/mapchannel/vehicle_note_list', undefined, { pageNum: 1 });

    expect(calls[0].url).toBe('https://example.com/mapchannel/vehicle_note_list');
    expect(calls[0].init.headers['x-token']).toBe('abc');
    expect(calls[0].init.headers['Content-Type']).toBe('application/json');
    expect(calls[0].init.body).toBe(JSON.stringify({ pageNum: 1 }));
    expect(result.status).toBe(200);
    expect((result.result as any).foo).toBe('bar');
  });

  it('normalizes plain response payload when status field is missing', async () => {
    const fetchFn = (async () => {
      return {
        ok: true,
        status: 200,
        statusText: 'OK',
        async text() {
          return JSON.stringify({ hello: 'world' });
        },
      } as unknown as Response;
    }) as typeof fetch;

    const client = new FetchHttpClient({ fetchFn });
    const result = await client.post('/foo');

    expect(result.status).toBe(200);
    expect((result.result as any).hello).toBe('world');
  });
});
