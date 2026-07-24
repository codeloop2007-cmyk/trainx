export class UnImplementedError extends Error {
  message: string = "not implemented";
}

export class OutsideProviderError extends Error {
  constructor(context: string) {
    super(`use ${context} must be used within ${context} Provider`);
    this.name = "OutsideProviderError";
  }
}
