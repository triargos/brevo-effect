import { Data, Duration, Effect, Option, Schema } from 'effect'
import type { HttpClientResponse } from 'effect/http'

type Failure = {
  readonly status: number
  readonly code: string
  readonly message: string
  readonly body: unknown
}

export class InvalidRequest extends Data.TaggedError('InvalidRequest')<Failure> {}
export class Unauthorized extends Data.TaggedError('Unauthorized')<Failure> {}
export class InsufficientCredits extends Data.TaggedError('InsufficientCredits')<Failure> {}
export class PermissionDenied extends Data.TaggedError('PermissionDenied')<Failure> {}
export class NotFound extends Data.TaggedError('NotFound')<Failure> {}
export class Conflict extends Data.TaggedError('Conflict')<Failure> {}
export class RateLimited extends Data.TaggedError('RateLimited')<
  Failure & { readonly retryAfter: Option.Option<Duration.Duration> }
> {}
export class Unavailable extends Data.TaggedError('Unavailable')<Failure> {}

export type BrevoErrorReason =
  | InvalidRequest
  | Unauthorized
  | InsufficientCredits
  | PermissionDenied
  | NotFound
  | Conflict
  | RateLimited
  | Unavailable

export class BrevoError extends Data.TaggedError('BrevoError')<{
  readonly reason: BrevoErrorReason
}> {
  override get message() {
    return `${this.reason._tag} (${this.reason.status} ${this.reason.code}): ${this.reason.message}`
  }
}

const decodeBody = Schema.decodeUnknownOption(
  Schema.Struct({
    code: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Schema.String),
  }),
)

const parseRetryAfter = (response: HttpClientResponse.HttpClientResponse) =>
  Option.fromUndefinedOr(response.headers['x-sib-ratelimit-reset']).pipe(
    Option.map(Number),
    Option.filter((seconds) => Number.isFinite(seconds) && seconds >= 0),
    Option.map(Duration.seconds),
  )

const createReason = (
  failure: Failure,
  response: HttpClientResponse.HttpClientResponse,
): BrevoErrorReason => {
  if (failure.status >= 500) return new Unavailable(failure)
  if (failure.code === 'not_enough_credits') return new InsufficientCredits(failure)
  switch (failure.status) {
    case 401:
      return new Unauthorized(failure)
    case 402:
      return new InsufficientCredits(failure)
    case 403:
      return new PermissionDenied(failure)
    case 404:
      return new NotFound(failure)
    case 409:
    case 425:
      return new Conflict(failure)
    case 429:
      return new RateLimited({ ...failure, retryAfter: parseRetryAfter(response) })
    default:
      return new InvalidRequest(failure)
  }
}

export const failOnErrorStatus = Effect.fnUntraced(function* (
  response: HttpClientResponse.HttpClientResponse,
) {
  if (response.status < 400) return response

  const body = yield* response.json.pipe(Effect.orElseSucceed(() => undefined))
  const { code = 'unknown', message = 'Brevo returned no message' } = Option.getOrElse(
    decodeBody(body),
    () => ({}) as { code?: string; message?: string },
  )
  return yield* new BrevoError({
    reason: createReason({ status: response.status, code, message, body }, response),
  })
})
