import { BaseResult } from './model/BaseResult';

export interface IHttpClient {
  post<T = any>(
    url: string,
    headers?: Record<string, string>,
    body?: Record<string, any>
  ): Promise<BaseResult<T>>;
}
