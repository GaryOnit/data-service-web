import { IHttpClient } from '../common/IHttpClient';

export class DataServiceConfig {
  private static _httpClient: IHttpClient | null = null;

  static setHttpClient(client: IHttpClient): void {
    DataServiceConfig._httpClient = client;
  }

  static getHttpClient(): IHttpClient | null {
    return DataServiceConfig._httpClient;
  }

  static reset(): void {
    DataServiceConfig._httpClient = null;
  }
}
