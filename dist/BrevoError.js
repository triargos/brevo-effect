import { Data, Duration, Effect, Option, Schema } from 'effect';
export class InvalidRequest extends Data.TaggedError('InvalidRequest') {
}
export class Unauthorized extends Data.TaggedError('Unauthorized') {
}
export class InsufficientCredits extends Data.TaggedError('InsufficientCredits') {
}
export class PermissionDenied extends Data.TaggedError('PermissionDenied') {
}
export class NotFound extends Data.TaggedError('NotFound') {
}
export class Conflict extends Data.TaggedError('Conflict') {
}
export class RateLimited extends Data.TaggedError('RateLimited') {
}
export class Unavailable extends Data.TaggedError('Unavailable') {
}
export class BrevoError extends Data.TaggedError('BrevoError') {
    get message() {
        return `${this.reason._tag} (${this.reason.status} ${this.reason.code}): ${this.reason.message}`;
    }
}
const decodeBody = Schema.decodeUnknownOption(Schema.Struct({
    code: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Schema.String),
}));
const parseRetryAfter = (response) => Option.fromUndefinedOr(response.headers['x-sib-ratelimit-reset']).pipe(Option.map(Number), Option.filter((seconds) => Number.isFinite(seconds) && seconds >= 0), Option.map(Duration.seconds));
const createReason = (failure, response) => {
    if (failure.status >= 500)
        return new Unavailable(failure);
    if (failure.code === 'not_enough_credits')
        return new InsufficientCredits(failure);
    switch (failure.status) {
        case 401:
            return new Unauthorized(failure);
        case 402:
            return new InsufficientCredits(failure);
        case 403:
            return new PermissionDenied(failure);
        case 404:
            return new NotFound(failure);
        case 409:
        case 425:
            return new Conflict(failure);
        case 429:
            return new RateLimited({ ...failure, retryAfter: parseRetryAfter(response) });
        default:
            return new InvalidRequest(failure);
    }
};
export const failOnErrorStatus = Effect.fnUntraced(function* (response) {
    if (response.status < 400)
        return response;
    const body = yield* response.json.pipe(Effect.orElseSucceed(() => undefined));
    const { code = 'unknown', message = 'Brevo returned no message' } = Option.getOrElse(decodeBody(body), () => ({}));
    return yield* new BrevoError({
        reason: createReason({ status: response.status, code, message, body }, response),
    });
});
