import { DataServiceConfig } from './DataServiceConfig';
import { IServiceResultV2 } from '../common/IServiceResultV2';
import { ServiceConstants } from '../common/ServiceConstants';
import { BaseResult } from '../common/model/BaseResult';
import { DisplayData } from '../common/model/DisplayData';

export abstract class BaseService {
  protected buildUrl(path: string): string {
    return path;
  }

  protected post<T>(
    url: string,
    headers: Record<string, string> | null,
    body: Record<string, any> | null,
    callback: IServiceResultV2<T>
  ): void {
    const httpClient = DataServiceConfig.getHttpClient();

    if (!httpClient) {
      callback.onFailed(
        ServiceConstants.SERVER_STATUS_DEFAULT_FAILED,
        ServiceConstants.SERVER_STATUS_DEFAULT_FAILED,
        new Error('HttpClient is not injected'),
        undefined,
        undefined,
        '',
        undefined
      );
      return;
    }

    httpClient
      .post<T>(url, headers ?? undefined, body ?? undefined)
      .then((parsed: BaseResult<T>) => {
        if (parsed.status === ServiceConstants.SERVER_STATUS_OK) {
          callback.onSuccess(
            parsed.result,
            undefined,
            BaseService.getDisplayData(parsed),
            parsed.msg,
            undefined
          );
          return;
        }

        callback.onFailed(
          parsed.status,
          parsed.status,
          new Error(parsed.msg || String(parsed.status)),
          undefined,
          BaseService.getDisplayData(parsed),
          parsed.msg,
          undefined
        );
      })
      .catch((e: unknown) => {
        callback.onFailed(
          ServiceConstants.SERVER_STATUS_DEFAULT_FAILED,
          ServiceConstants.SERVER_STATUS_DEFAULT_FAILED,
          e instanceof Error ? e : new Error(String(e)),
          undefined,
          undefined,
          '',
          undefined
        );
      });
  }

  static getDisplayData<T>(baseResult: BaseResult<T> | null | undefined): DisplayData {
    const data = new DisplayData();
    if (!baseResult) {
      return data;
    }

    data.displayText = baseResult.copywriting ?? '';

    const isSuccess = baseResult.status === ServiceConstants.SERVER_STATUS_OK;

    if (isSuccess) {
      const result = baseResult.result as any;
      data.broadcastText = ServiceConstants.handleParam(result?.broadcast_text);
      data.toastText = ServiceConstants.handleParam(result?.toast_msg);
    } else {
      data.broadcastText = ServiceConstants.handleParam(baseResult.errormsg?.broadcast_text);
      data.toastText = ServiceConstants.handleParam(baseResult.errormsg?.toast);
      data.buttonTexts = baseResult.errormsg?.buttons ?? undefined;
    }

    return data;
  }
}
