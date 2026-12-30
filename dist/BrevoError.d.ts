import { Duration, Effect, Option } from 'effect';
import type { HttpClientResponse } from 'effect/http';
type Failure = {
    readonly status: number;
    readonly code: string;
    readonly message: string;
    readonly body: unknown;
};
declare const InvalidRequest_base: new <A extends Record<string, any> = {}>(args: import("effect/Types").VoidIfEmpty<{ readonly [P in keyof A as P extends "_tag" ? never : P]: A[P]; }>) => import("effect/Cause").YieldableError & {
    readonly _tag: "InvalidRequest";
} & Readonly<A>;
export declare class InvalidRequest extends InvalidRequest_base<Failure> {
}
declare const Unauthorized_base: new <A extends Record<string, any> = {}>(args: import("effect/Types").VoidIfEmpty<{ readonly [P in keyof A as P extends "_tag" ? never : P]: A[P]; }>) => import("effect/Cause").YieldableError & {
    readonly _tag: "Unauthorized";
} & Readonly<A>;
export declare class Unauthorized extends Unauthorized_base<Failure> {
}
declare const InsufficientCredits_base: new <A extends Record<string, any> = {}>(args: import("effect/Types").VoidIfEmpty<{ readonly [P in keyof A as P extends "_tag" ? never : P]: A[P]; }>) => import("effect/Cause").YieldableError & {
    readonly _tag: "InsufficientCredits";
} & Readonly<A>;
export declare class InsufficientCredits extends InsufficientCredits_base<Failure> {
}
declare const PermissionDenied_base: new <A extends Record<string, any> = {}>(args: import("effect/Types").VoidIfEmpty<{ readonly [P in keyof A as P extends "_tag" ? never : P]: A[P]; }>) => import("effect/Cause").YieldableError & {
    readonly _tag: "PermissionDenied";
} & Readonly<A>;
export declare class PermissionDenied extends PermissionDenied_base<Failure> {
}
declare const NotFound_base: new <A extends Record<string, any> = {}>(args: import("effect/Types").VoidIfEmpty<{ readonly [P in keyof A as P extends "_tag" ? never : P]: A[P]; }>) => import("effect/Cause").YieldableError & {
    readonly _tag: "NotFound";
} & Readonly<A>;
export declare class NotFound extends NotFound_base<Failure> {
}
declare const Conflict_base: new <A extends Record<string, any> = {}>(args: import("effect/Types").VoidIfEmpty<{ readonly [P in keyof A as P extends "_tag" ? never : P]: A[P]; }>) => import("effect/Cause").YieldableError & {
    readonly _tag: "Conflict";
} & Readonly<A>;
export declare class Conflict extends Conflict_base<Failure> {
}
declare const RateLimited_base: new <A extends Record<string, any> = {}>(args: import("effect/Types").VoidIfEmpty<{ readonly [P in keyof A as P extends "_tag" ? never : P]: A[P]; }>) => import("effect/Cause").YieldableError & {
    readonly _tag: "RateLimited";
} & Readonly<A>;
export declare class RateLimited extends RateLimited_base<Failure & {
    readonly retryAfter: Option.Option<Duration.Duration>;
}> {
}
declare const Unavailable_base: new <A extends Record<string, any> = {}>(args: import("effect/Types").VoidIfEmpty<{ readonly [P in keyof A as P extends "_tag" ? never : P]: A[P]; }>) => import("effect/Cause").YieldableError & {
    readonly _tag: "Unavailable";
} & Readonly<A>;
export declare class Unavailable extends Unavailable_base<Failure> {
}
export type BrevoErrorReason = InvalidRequest | Unauthorized | InsufficientCredits | PermissionDenied | NotFound | Conflict | RateLimited | Unavailable;
declare const BrevoError_base: new <A extends Record<string, any> = {}>(args: import("effect/Types").VoidIfEmpty<{ readonly [P in keyof A as P extends "_tag" ? never : P]: A[P]; }>) => import("effect/Cause").YieldableError & {
    readonly _tag: "BrevoError";
} & Readonly<A>;
export declare class BrevoError extends BrevoError_base<{
    readonly reason: BrevoErrorReason;
}> {
    get message(): string;
}
export declare const failOnErrorStatus: (response: HttpClientResponse.HttpClientResponse) => Effect.Effect<HttpClientResponse.HttpClientResponse, BrevoError, never>;
export {};
