
export interface Greeting {
  message: string;
  language: string;
  context: string;
  pronunciation?: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
