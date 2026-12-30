import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type WalletPassInstallUrl = {
    readonly "url": string;
};
export declare const WalletPassInstallUrl: Schema.Struct<{
    readonly url: Schema.String;
}>;
export type WalletPassRedeemRequest = {
    readonly "amountSpent"?: string;
    readonly "customData"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "eventTag"?: string;
    readonly "location"?: string;
};
export declare const WalletPassRedeemRequest: Schema.Struct<{
    readonly amountSpent: Schema.optionalKey<Schema.String>;
    readonly customData: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly eventTag: Schema.optionalKey<Schema.String>;
    readonly location: Schema.optionalKey<Schema.String>;
}>;
export type WalletPassRedeemResponse = {
    readonly "message": string;
    readonly "success": boolean;
};
export declare const WalletPassRedeemResponse: Schema.Struct<{
    readonly message: Schema.String;
    readonly success: Schema.Boolean;
}>;
export type WalletGetWalletPassInstallUrlPathParams = {
    readonly "passId": string;
    readonly "contactId": number;
};
export declare const WalletGetWalletPassInstallUrlPathParams: Schema.Struct<{
    readonly passId: Schema.String;
    readonly contactId: Schema.Number;
}>;
export type WalletGetWalletPassInstallUrl200 = WalletPassInstallUrl;
export declare const WalletGetWalletPassInstallUrl200: Schema.Struct<{
    readonly url: Schema.String;
}>;
export type WalletRedeemWalletPassPathParams = {
    readonly "installationId": string;
};
export declare const WalletRedeemWalletPassPathParams: Schema.Struct<{
    readonly installationId: Schema.String;
}>;
export type WalletRedeemWalletPassRequestJson = WalletPassRedeemRequest;
export declare const WalletRedeemWalletPassRequestJson: Schema.Struct<{
    readonly amountSpent: Schema.optionalKey<Schema.String>;
    readonly customData: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly eventTag: Schema.optionalKey<Schema.String>;
    readonly location: Schema.optionalKey<Schema.String>;
}>;
export type WalletRedeemWalletPass200 = WalletPassRedeemResponse;
export declare const WalletRedeemWalletPass200: Schema.Struct<{
    readonly message: Schema.String;
    readonly success: Schema.Boolean;
}>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const WalletGroup_base: HttpApiGroup.HttpApiGroup<"wallet", HttpApiEndpoint.HttpApiEndpoint<"getWalletPassInstallUrl", "GET", "/wallet/passes/:passId/installUrl/:contactId", Schema.toCodecStringTree<Schema.Struct<{
    readonly passId: Schema.String;
    readonly contactId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly url: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"redeemWalletPass", "POST", "/wallet/passes/:installationId/redeem", Schema.toCodecStringTree<Schema.Struct<{
    readonly installationId: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly amountSpent: Schema.optionalKey<Schema.String>;
    readonly customData: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly eventTag: Schema.optionalKey<Schema.String>;
    readonly location: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly message: Schema.String;
    readonly success: Schema.Boolean;
}>>, never, never, never>, false>;
declare class WalletGroup extends WalletGroup_base {
}
declare const Wallet_base: HttpApi.HttpApi<"Wallet", typeof WalletGroup>;
export declare class Wallet extends Wallet_base {
}
export {};
