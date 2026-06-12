import { BaseService } from '../base/BaseService';
import { IServiceResultV2 } from '../common/IServiceResultV2';
import { ExampleEchoParam } from './params/ExampleEchoParam';
import { ExampleEchoResult } from './model/ExampleEchoResult';

export class ExampleService extends BaseService {
  requestEcho(
    param: ExampleEchoParam | null | undefined,
    callback: IServiceResultV2<ExampleEchoResult>
  ): void {
    const url = this.buildUrl('/example/echo');
    const body = (param ?? new ExampleEchoParam()).getJson();

    this.post(url, null, body, {
      onSuccess: (result, headers, displayData, msg, extra) => {
        callback.onSuccess(ExampleEchoResult.fromJson(result), headers, displayData, msg, extra);
      },
      onFailed: (httpCode, serverCode, error, headers, displayData, msg, extra) => {
        callback.onFailed(httpCode, serverCode, error, headers, displayData, msg, extra);
      },
    });
  }
}
