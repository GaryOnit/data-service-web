export interface BaseResult<T = any> {
  status: number;
  msg: string;
  copywriting: string;
  result?: T | null;
  errormsg?: any;
}
