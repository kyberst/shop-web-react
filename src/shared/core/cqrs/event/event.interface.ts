export interface IEvent {
  readonly type: string;
  readonly payload?: any;
  readonly timestamp: number;
}
