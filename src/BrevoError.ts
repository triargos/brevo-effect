import { Duration, Effect, Option, Schema } from 'effect'
import type { HttpClientResponse } from 'effect/http'

const failureFields = {
  status: Schema.Number,
  code: Schema.String,
  message: Schema.String,
  body: Schema.Unknown,
}

export class InvalidRequest extends Schema.TaggedError<
  InvalidRequest,
  { readonly brand: unique symbol }
>()('InvalidRequest', failureFields) {}

export class Unauthorized extends Schema.TaggedError<
  Unauthorized,
  { readonly brand: unique symbol }
>()('Unauthorized', failureFields) {}

export class InsufficientCredits extends Schema.TaggedError<
  InsufficientCredits,
  { readonly brand: unique symbol }
>()('InsufficientCredits', failureFields) {}

export class PermissionDenied extends Schema.TaggedError<
  PermissionDenied,
  { readonly brand: unique symbol }
>()('PermissionDenied', failureFields) {}

export class NotFound extends Schema.TaggedError<
  NotFound,
  { readonly brand: unique symbol }
>()('NotFound', failureFields) {}

export class Conflict extends Schema.TaggedError<
  Conflict,
  { readonly brand: unique symbol }
>()('Conflict', failureFields) {}

export class Unavailable extends Schema.TaggedError<
  Unavailable,
  { readonly brand: unique symbol }
>()('Unavailable', failureFields) {}

export class RateLimited extends Schema.TaggedError<
  RateLimited,
  { readonly brand: unique symbol }
>()('RateLimited', { ...failureFields, retryAfter: Schema.Option(Schema.Duration) }) {}

export const BrevoErrorReason = Schema.Union([
  InvalidRequest,
  Unauthorized,
  InsufficientCredits,
  PermissionDenied,
  NotFound,
  Conflict,
  Unavailable,
  RateLimited,
])
export type BrevoErrorReason = typeof BrevoErrorReason.Type

export class BrevoError extends Schema.TaggedError<
  BrevoError,
  { readonly brand: unique symbol }
>()('BrevoError', { reason: BrevoErrorReason }) {
  override get message() {
    return `${this.reason.name} (${this.reason.status} ${this.reason.code}): ${this.reason.message}`
  }
}

const RateLimitHeaders = Schema.Struct({
  'x-sib-ratelimit-reset': Schema.FiniteFromString.check(Schema.isGreaterThanOrEqualTo(0)),
})

export const parseRetryAfter = (response: HttpClientResponse.HttpClientResponse) =>
  Schema.decodeUnknownOption(RateLimitHeaders)(response.headers).pipe(
    Option.map((headers) => Duration.seconds(headers['x-sib-ratelimit-reset'])),
  )

const unknownErrorBody = { code: 'unknown', message: 'Brevo returned no message' }

const decodeErrorBody = Schema.decodeUnknownOption(
  Schema.Struct({
    code: Schema.String.pipe(
      Schema.withDecodingDefaultKey(Effect.succeed(unknownErrorBody.code)),
    ),
    message: Schema.String.pipe(
      Schema.withDecodingDefaultKey(Effect.succeed(unknownErrorBody.message)),
    ),
  }),
)

const createReason = (
  response: HttpClientResponse.HttpClientResponse,
  { code, message, body }: { readonly code: string; readonly message: string; readonly body: unknown },
): BrevoErrorReason => {
  const failure = { status: response.status, code, message, body }
  if (code === 'not_enough_credits') return new InsufficientCredits(failure)
  if (response.status >= 500) return new Unavailable(failure)
  switch (response.status) {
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

  const body = yield* response.json.pipe(Effect.orElseSucceed(() => ({})))
  const { code, message } = Option.getOrElse(decodeErrorBody(body), () => unknownErrorBody)
  return yield* new BrevoError({ reason: createReason(response, { code, message, body }) })
})
