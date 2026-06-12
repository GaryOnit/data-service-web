export function parseJson(json: any): Record<string, any> {
  if (json == null) {
    return {};
  }
  if (typeof json !== 'string') {
    return json as Record<string, any>;
  }
  try {
    return JSON.parse(json) as Record<string, any>;
  } catch (_e) {
    return {};
  }
}
