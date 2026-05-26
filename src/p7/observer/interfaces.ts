export interface Observable {
  onView(observer: Observer): void;
  notView(observer: Observer): void;
  notify(): void;
}

export interface Observer {
  update(observable: Observable): void;
}