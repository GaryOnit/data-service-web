export interface IServiceResultV2<T> {
  onSuccess(
    data: T | null | undefined,
    headers?: Record<string, any>,
    displayData?: any,
    msg?: string,
    extra?: any
  ): void;

  onFailed(
    httpCode: number,
    serverCode: number,
    error: Error,
    headers?: Record<string, any>,
    displayData?: any,
    msg?: string,
    extra?: any
  ): void;
}
