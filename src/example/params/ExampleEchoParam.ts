export class ExampleEchoParam {
  private json: Record<string, any> = {};

  getJson(): Record<string, any> {
    return this.json;
  }

  get message(): string {
    return this.json['message'] ?? '';
  }

  setMessage(message: string): this {
    this.json['message'] = message;
    return this;
  }
}
