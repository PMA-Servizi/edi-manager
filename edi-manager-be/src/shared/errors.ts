import type { CustomError } from './types.js';

export class BaseError {
  constructor(readonly error: CustomError) {}
}

export class EntityNotFoundError extends BaseError {
  constructor({ context, resource, message }: Omit<CustomError, 'slug'>) {
    super({
      slug: 'NOT_FOUND',
      context,
      resource,
      message,
    });
  }
}

export class FailedExecutionError extends BaseError {
  constructor({ context, resource, message }: Omit<CustomError, 'slug'>) {
    super({
      slug: 'FAILED_EXECUTION',
      context,
      resource,
      message,
    });
  }
}

export class DuplicatedEntityError extends BaseError {
  constructor({ context, resource, message }: Omit<CustomError, 'slug'>) {
    super({
      slug: 'DUPLICATED',
      context,
      resource,
      message,
    });
  }
}

export class DbUniqueConflictError {
  constructor(readonly fields: string[]) {}
}

export class FlowExecutionError extends Error {
  constructor(
    readonly message: string,
    readonly errors?: RunExecutionError[],
  ) {
    super(message);
  }
}

export class RunExecutionError extends Error {
  constructor(
    readonly message: string,
    readonly errors?: FileParsingError[],
  ) {
    super(message);
  }
}

export class FileParsingError extends Error {
  constructor(
    readonly message: string,
    readonly errors?: MessageParsingError[],
  ) {
    super(message);
  }
}

export class MessageParsingError extends Error {
  constructor(
    readonly message: string,
    readonly errors?: LineParsingError[],
  ) {
    super(message);
  }
}

export class LineParsingError extends Error {
  constructor(
    readonly message: string,
    readonly lineId: string,
    readonly errors?: LineParsingError[],
  ) {
    super(message);
  }
}

export class RunRetryError extends Error {
  constructor(
    readonly message: string,
    readonly errors?: RunExecutionError[],
  ) {
    super(message);
  }
}

export class MessageSkipError extends Error {
  constructor(readonly message: string) {
    super(message);
  }
}
