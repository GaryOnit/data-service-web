import { DataServiceConfig } from '../src/base/DataServiceConfig';
import { ServiceConstants } from '../src/common/ServiceConstants';
import { BaseResult } from '../src/common/model/BaseResult';
import { ExampleService } from '../src/example/ExampleService';
import { ExampleEchoParam } from '../src/example/params/ExampleEchoParam';

describe('ExampleService', () => {
  const service = new ExampleService();

  beforeEach(() => {
    DataServiceConfig.reset();
  });

  afterEach(() => {
    DataServiceConfig.reset();
  });

  it('requestEcho success with injected http client', (done) => {
    let capturedUrl = '';
    let capturedBody: Record<string, any> | undefined;

    DataServiceConfig.setHttpClient({
      async post(url, _headers, body): Promise<BaseResult<any>> {
        capturedUrl = url;
        capturedBody = body;
        return {
          status: 200,
          msg: 'ok',
          copywriting: '',
          result: {
            message: body?.message ?? '',
            requestId: 'req-001',
          },
        };
      },
    });

    const param = new ExampleEchoParam().setMessage('hello');

    service.requestEcho(param, {
      onSuccess: (data) => {
        expect(capturedUrl).toBe('/example/echo');
        expect(capturedBody?.message).toBe('hello');
        expect(data?.message).toBe('hello');
        expect(data?.requestId).toBe('req-001');
        done();
      },
      onFailed: () => done.fail('should not fail'),
    });
  });

  it('requestEcho fails when http client is not injected', (done) => {
    service.requestEcho(null, {
      onSuccess: () => done.fail('should not success'),
      onFailed: (httpCode, serverCode, error) => {
        expect(httpCode).toBe(ServiceConstants.SERVER_STATUS_DEFAULT_FAILED);
        expect(serverCode).toBe(ServiceConstants.SERVER_STATUS_DEFAULT_FAILED);
        expect(error.message).toContain('HttpClient is not injected');
        done();
      },
    });
  });

  it('requestEcho forwards server status as failure', (done) => {
    DataServiceConfig.setHttpClient({
      async post(): Promise<BaseResult<any>> {
        return {
          status: 500,
          msg: 'server error',
          copywriting: '',
          result: null,
        };
      },
    });

    service.requestEcho(null, {
      onSuccess: () => done.fail('should not success'),
      onFailed: (httpCode, serverCode, error, _headers, displayData, msg) => {
        expect(httpCode).toBe(500);
        expect(serverCode).toBe(500);
        expect(error.message).toContain('server error');
        expect(msg).toBe('server error');
        expect(displayData?.displayText).toBe('');
        done();
      },
    });
  });
});
