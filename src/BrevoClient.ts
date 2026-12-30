import { Config, Context, Duration, Effect, Layer, Option, type Redacted, Schedule } from 'effect'
import { HttpClient, HttpClientError, type HttpClientResponse } from 'effect/http'
import { HttpApi, HttpApiClient, type HttpApiGroup, HttpApiSecurity } from 'effect/http-api'
import { type BrevoError, failOnErrorStatus, parseRetryAfter } from './BrevoError.ts'

export class BrevoHttpClient extends Context.Service<
  BrevoHttpClient,
  HttpClient.HttpClient.With<BrevoError | HttpClientError.HttpClientError>
>()('brevo-effect/BrevoClient/BrevoHttpClient') {}

const apiKeySecurity = HttpApiSecurity.apiKey({ key: 'api-key' })

const idempotentMethods = new Set(['GET', 'HEAD', 'PUT', 'DELETE'])
const longestRetryDelay = Duration.seconds(30)

const retryAfter = (outcome: HttpClientResponse.HttpClientResponse | HttpClientError.HttpClientError) =>
  HttpClientError.isHttpClientError(outcome)
    ? Duration.zero
    : Option.getOrElse(parseRetryAfter(outcome), () => Duration.zero)

const retrySchedule = Schedule.exponential('500 millis').pipe(
  Schedule.jittered,
  Schedule.setInputType<HttpClientResponse.HttpClientResponse | HttpClientError.HttpClientError>(),
  // A POST that timed out or got a 5xx may have sent the email already.
  Schedule.while(
    ({ input }) =>
      idempotentMethods.has(input.request.method) ||
      (!HttpClientError.isHttpClientError(input) && input.status === 429),
  ),
  Schedule.while(({ input }) => Duration.isLessThanOrEqualTo(retryAfter(input), longestRetryDelay)),
  Schedule.modifyDelay(({ input, duration }) =>
    Effect.succeed(Duration.max(duration, retryAfter(input))),
  ),
)

export const layer = ({ apiKey }: { readonly apiKey: Redacted.Redacted }) =>
  Layer.effect(
    BrevoHttpClient,
    Effect.map(HttpClient.HttpClient, (httpClient) =>
      httpClient.pipe(
        HttpClient.mapRequest((request) =>
          HttpApiClient.securityEncode(request, apiKeySecurity, apiKey),
        ),
        HttpClient.retryTransient({ times: 3, schedule: retrySchedule }),
        HttpClient.transformResponse(Effect.flatMap(failOnErrorStatus)),
      ),
    ),
  )

export const layerConfig = Layer.unwrap(
  Effect.map(Config.Redacted('BREVO_API_KEY'), (apiKey) => layer({ apiKey })),
)

export const make = <Id extends string, Groups extends HttpApiGroup.Constraint>(
  api: HttpApi.HttpApi<Id, Groups>,
) =>
  Effect.flatMap(BrevoHttpClient, (httpClient) =>
    HttpApiClient.makeWith(
      api.annotate(HttpApi.RedactedNames, { headers: [apiKeySecurity.key] }),
      { httpClient, baseUrl: 'https://api.brevo.com/v3' },
    ),
  )
