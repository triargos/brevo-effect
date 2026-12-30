import { Config, Context, Effect, Layer, Redacted } from 'effect';
import { HttpClient, HttpClientError } from 'effect/http';
import { type HttpApi, HttpApiClient, type HttpApiGroup } from 'effect/http-api';
import { BrevoError } from './BrevoError.ts';
type RequestError = BrevoError | HttpClientError.HttpClientError;
declare const BrevoHttpClient_base: Context.ServiceClass<BrevoHttpClient, "brevo-effect/BrevoClient/BrevoHttpClient", HttpClient.HttpClient.With<RequestError, never>>;
export declare class BrevoHttpClient extends BrevoHttpClient_base {
}
export declare const layer: ({ apiKey }: {
    readonly apiKey: Redacted.Redacted;
}) => Layer.Layer<BrevoHttpClient, never, HttpClient.HttpClient>;
export declare const layerConfig: Layer.Layer<BrevoHttpClient, Config.ConfigError, HttpClient.HttpClient>;
export declare const make: <Id extends string, Groups extends HttpApiGroup.Constraint>(api: HttpApi.HttpApi<Id, Groups>) => Effect.Effect<import("effect/Types").Simplify<{ readonly [Group in Extract<Groups, {
    readonly topLevel: false;
}> as HttpApiGroup.Identifier<Group>]: HttpApiClient.Client.GroupByEndpoint<Group, BrevoError, never>; } & HttpApiClient.Client.TopLevelMethods<Groups, BrevoError, never>>, never, BrevoHttpClient | import("effect/http-api/HttpApiMiddleware").MiddlewareClient<import("effect/http-api/HttpApiEndpoint").Middleware<HttpApiGroup.Endpoints<Groups>>>>;
export {};
