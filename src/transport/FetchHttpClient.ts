import { IHttpClient } from '../common/IHttpClient';
import { BaseResult } from '../common/model/BaseResult';
import { ServiceConstants } from '../common/ServiceConstants';

export interface FetchHttpClientOptions {
  baseURL?: string;
  defaultHeaders?: Record<string, string>;
  fetchFn?: typeof fetch;
  credentials?: RequestCredentials;
}

export class FetchHttpClient implements IHttpClient {
  private readonly options: FetchHttpClientOptions;

  constructor(options: FetchHttpClientOptions = {}) {
    this.options = options;
  }

  async post<T = any>(
    url: string,
    headers?: Record<string, string>,
    body?: Record<string, any>
  ): Promise<BaseResult<T>> {
    const fetchFn = this.getFetch();
    const requestUrl = this.buildRequestUrl(url);

    const mergedHeaders: Record<string, string> = {
      ...(this.options.defaultHeaders ?? {}),
      ...(headers ?? {}),
    };

    if (body != null && !this.hasHeader(mergedHeaders, 'content-type')) {
      mergedHeaders['Content-Type'] = 'application/json';
    }

    const response = await fetchFn(requestUrl, {
      method: 'POST',
      headers: mergedHeaders,
      body: body == null ? undefined : JSON.stringify(body),
      credentials: this.options.credentials,
    });

    const text = await response.text();
    const payload = this.parseText(text);
    return this.normalizeResponse<T>(response, payload);
  }

  private getFetch(): typeof fetch {
    const fetchFn = this.options.fetchFn ?? (globalThis as any).fetch;
    if (!fetchFn) {
      throw new Error('fetch is not available in current runtime');
    }
    return fetchFn;
  }

  private buildRequestUrl(url: string): string {
    if (/^https?:\/\//.test(url) || !this.options.baseURL) {
      return url;
    }

    const base = this.options.baseURL.endsWith('/')
      ? this.options.baseURL.slice(0, -1)
      : this.options.baseURL;
    const path = url.startsWith('/') ? url : `/${url}`;
    return `${base}${path}`;
  }

  private parseText(text: string): any {
    if (!text) {
      return {};
    }

    try {
      return JSON.parse(text);
    } catch (_e) {
      return { rawText: text };
    }
  }

  private normalizeResponse<T>(response: Response, payload: any): BaseResult<T> {
    const data = payload?.data ?? payload;

    if (data && typeof data.status === 'number') {
      return {
        status: data.status,
        msg: data.msg ?? '',
        copywriting: data.copywriting ?? '',
        result: data.result,
        errormsg: data.errormsg,
      };
    }

    if (response.ok) {
      return {
        status: ServiceConstants.SERVER_STATUS_OK,
        msg: '',
        copywriting: '',
        result: data,
      };
    }

    return {
      status: response.status,
      msg: data?.msg ?? response.statusText ?? '',
      copywriting: data?.copywriting ?? '',
      result: data?.result ?? null,
      errormsg: data?.errormsg ?? data,
    };
  }

  private hasHeader(headers: Record<string, string>, name: string): boolean {
    const target = name.toLowerCase();
    return Object.keys(headers).some((key) => key.toLowerCase() === target);
  }
}
