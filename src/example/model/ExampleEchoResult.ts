import { parseJson } from '../../util/parseJson';

export class ExampleEchoResult {
  private json: Record<string, any>;

  private constructor(json: Record<string, any>) {
    this.json = json;
  }

  static fromJson(json: any): ExampleEchoResult {
    return new ExampleEchoResult(parseJson(json));
  }

  getJson(): Record<string, any> {
    return this.json;
  }

  get message(): string {
    return this.json['message'] ?? '';
  }

  get requestId(): string {
    return this.json['requestId'] ?? '';
  }
}
