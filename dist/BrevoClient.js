import { Config, Context, Duration, Effect, Layer, Option, Schedule } from 'effect';
import { HttpClient, HttpClientError } from 'effect/http';
import { HttpApi, HttpApiClient, HttpApiSecurity } from 'effect/http-api';
import { failOnErrorStatus, parseRetryAfter } from './BrevoError.js';
export class BrevoHttpClient extends Context.Service()('brevo-effect/BrevoClient/BrevoHttpClient') {
}
const apiKeySecurity = HttpApiSecurity.apiKey({ key: 'api-key' });
const idempotentMethods = new Set(['GET', 'HEAD', 'PUT', 'DELETE']);
const longestRetryDelay = Duration.seconds(30);
const retryAfter = (outcome) => HttpClientError.isHttpClientError(outcome)
    ? Duration.zero
    : Option.getOrElse(parseRetryAfter(outcome), () => Duration.zero);
const retrySchedule = Schedule.exponential('500 millis').pipe(Schedule.jittered, Schedule.setInputType(), 
// A POST that timed out or got a 5xx may have sent the email already.
Schedule.while(({ input }) => idempotentMethods.has(input.request.method) ||
    (!HttpClientError.isHttpClientError(input) && input.status === 429)), Schedule.while(({ input }) => Duration.isLessThanOrEqualTo(retryAfter(input), longestRetryDelay)), Schedule.modifyDelay(({ input, duration }) => Effect.succeed(Duration.max(duration, retryAfter(input)))));
export const layer = ({ apiKey }) => Layer.effect(BrevoHttpClient, Effect.map(HttpClient.HttpClient, (httpClient) => httpClient.pipe(HttpClient.mapRequest((request) => HttpApiClient.securityEncode(request, apiKeySecurity, apiKey)), HttpClient.retryTransient({ times: 3, schedule: retrySchedule }), HttpClient.transformResponse(Effect.flatMap(failOnErrorStatus)))));
export const layerConfig = Layer.unwrap(Effect.map(Config.Redacted('BREVO_API_KEY'), (apiKey) => layer({ apiKey })));
export const make = (api) => Effect.flatMap(BrevoHttpClient, (httpClient) => HttpApiClient.makeWith(api.annotate(HttpApi.RedactedNames, { headers: [apiKeySecurity.key] }), { httpClient, baseUrl: 'https://api.brevo.com/v3' }));
