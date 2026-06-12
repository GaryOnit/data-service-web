export class ServiceConstants {
  static readonly SERVER_STATUS_OK = 200;

  static readonly SERVER_STATUS_DEFAULT_FAILED = -2147483648;

  static handleParam(obj: any): string {
    if (obj == null) {
      return '';
    }
    return String(obj);
  }
}
