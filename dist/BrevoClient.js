import { Config, Context, Duration, Effect, Layer, Option, Redacted, Schedule } from 'effect';
import { HttpClient, HttpClientError, HttpClientRequest } from 'effect/http';
import { HttpApiClient } from 'effect/http-api';
import { BrevoError, failOnErrorStatus } from './BrevoError.js';
export class BrevoHttpClient extends Context.Service()('brevo-effect/BrevoClient/BrevoHttpClient') {
}
const idempotentMethods = new Set(['GET', 'HEAD', 'PUT', 'DELETE']);
const longestRetryDelay = Duration.seconds(30);
const retryAfter = (error) => error._tag === 'BrevoError' && error.reason._tag === 'RateLimited'
    ? error.reason.retryAfter
    : Option.none();
// A POST that timed out or got a 5xx may have sent the email already.
const isRetryable = (error, request) => {
    if (error._tag === 'BrevoError' && error.reason._tag === 'RateLimited') {
        return Option.match(error.reason.retryAfter, {
            onNone: () => true,
            onSome: Duration.isLessThanOrEqualTo(longestRetryDelay),
        });
    }
    if (!idempotentMethods.has(request.method))
        return false;
    return error._tag === 'BrevoError'
        ? error.reason._tag === 'Unavailable'
        : HttpClient.isTransientError(error);
};
const retrySchedule = Schedule.exponential('500 millis').pipe(Schedule.jittered, Schedule.setInputType(), Schedule.modifyDelay(({ input, duration }) => Effect.succeed(Duration.max(duration, Option.getOrElse(retryAfter(input), () => Duration.zero)))));
export const layer = ({ apiKey }) => Layer.effect(BrevoHttpClient, Effect.map(HttpClient.HttpClient, (httpClient) => httpClient.pipe(HttpClient.mapRequest(HttpClientRequest.setHeader('api-key', Redacted.value(apiKey))), HttpClient.transform((response, request) => response.pipe(Effect.flatMap(failOnErrorStatus), Effect.retry({
    times: 3,
    schedule: retrySchedule,
    while: (error) => isRetryable(error, request),
}))))));
export const layerConfig = Layer.unwrap(Effect.map(Config.Redacted('BREVO_API_KEY'), (apiKey) => layer({ apiKey })));
export const make = (api) => Effect.flatMap(BrevoHttpClient, (httpClient) => HttpApiClient.makeWith(api, { httpClient, baseUrl: 'https://api.brevo.com/v3' }));
