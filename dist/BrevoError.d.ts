import { Duration, Effect, Option, Schema } from 'effect';
import type { HttpClientResponse } from 'effect/http';
declare const InvalidRequest_base: Schema.Class<InvalidRequest, Schema.TaggedStruct<"InvalidRequest", {
    status: Schema.Number;
    code: Schema.String;
    message: Schema.String;
    body: Schema.Unknown;
}>, import("effect/Cause").YieldableError & {
    readonly brand: unique symbol;
}>;
export declare class InvalidRequest extends InvalidRequest_base {
}
declare const Unauthorized_base: Schema.Class<Unauthorized, Schema.TaggedStruct<"Unauthorized", {
    status: Schema.Number;
    code: Schema.String;
    message: Schema.String;
    body: Schema.Unknown;
}>, import("effect/Cause").YieldableError & {
    readonly brand: unique symbol;
}>;
export declare class Unauthorized extends Unauthorized_base {
}
declare const InsufficientCredits_base: Schema.Class<InsufficientCredits, Schema.TaggedStruct<"InsufficientCredits", {
    status: Schema.Number;
    code: Schema.String;
    message: Schema.String;
    body: Schema.Unknown;
}>, import("effect/Cause").YieldableError & {
    readonly brand: unique symbol;
}>;
export declare class InsufficientCredits extends InsufficientCredits_base {
}
declare const PermissionDenied_base: Schema.Class<PermissionDenied, Schema.TaggedStruct<"PermissionDenied", {
    status: Schema.Number;
    code: Schema.String;
    message: Schema.String;
    body: Schema.Unknown;
}>, import("effect/Cause").YieldableError & {
    readonly brand: unique symbol;
}>;
export declare class PermissionDenied extends PermissionDenied_base {
}
declare const NotFound_base: Schema.Class<NotFound, Schema.TaggedStruct<"NotFound", {
    status: Schema.Number;
    code: Schema.String;
    message: Schema.String;
    body: Schema.Unknown;
}>, import("effect/Cause").YieldableError & {
    readonly brand: unique symbol;
}>;
export declare class NotFound extends NotFound_base {
}
declare const Conflict_base: Schema.Class<Conflict, Schema.TaggedStruct<"Conflict", {
    status: Schema.Number;
    code: Schema.String;
    message: Schema.String;
    body: Schema.Unknown;
}>, import("effect/Cause").YieldableError & {
    readonly brand: unique symbol;
}>;
export declare class Conflict extends Conflict_base {
}
declare const Unavailable_base: Schema.Class<Unavailable, Schema.TaggedStruct<"Unavailable", {
    status: Schema.Number;
    code: Schema.String;
    message: Schema.String;
    body: Schema.Unknown;
}>, import("effect/Cause").YieldableError & {
    readonly brand: unique symbol;
}>;
export declare class Unavailable extends Unavailable_base {
}
declare const RateLimited_base: Schema.Class<RateLimited, Schema.TaggedStruct<"RateLimited", {
    readonly status: Schema.Number;
    readonly code: Schema.String;
    readonly message: Schema.String;
    readonly body: Schema.Unknown;
    readonly retryAfter: Schema.Option<Schema.Duration>;
}>, import("effect/Cause").YieldableError & {
    readonly brand: unique symbol;
}>;
export declare class RateLimited extends RateLimited_base {
}
export declare const BrevoErrorReason: Schema.Union<readonly [typeof InvalidRequest, typeof Unauthorized, typeof InsufficientCredits, typeof PermissionDenied, typeof NotFound, typeof Conflict, typeof Unavailable, typeof RateLimited]>;
export type BrevoErrorReason = typeof BrevoErrorReason.Type;
declare const BrevoError_base: Schema.Class<BrevoError, Schema.TaggedStruct<"BrevoError", {
    readonly reason: Schema.Union<readonly [typeof InvalidRequest, typeof Unauthorized, typeof InsufficientCredits, typeof PermissionDenied, typeof NotFound, typeof Conflict, typeof Unavailable, typeof RateLimited]>;
}>, import("effect/Cause").YieldableError & {
    readonly brand: unique symbol;
}>;
export declare class BrevoError extends BrevoError_base {
    get message(): string;
}
export declare const parseRetryAfter: (response: HttpClientResponse.HttpClientResponse) => Option.Option<Duration.Duration>;
export declare const failOnErrorStatus: (response: HttpClientResponse.HttpClientResponse) => Effect.Effect<HttpClientResponse.HttpClientResponse, BrevoError, never>;
export {};
