import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity, OpenApi } from "effect/http-api"

export type WalletPassInstallUrl = { readonly "url": string }

export const WalletPassInstallUrl = Schema.Struct({ "url": Schema.String.annotate({ "format": "uri" }) }).annotate({ "identifier": "walletPassInstallUrl" })

export type WalletPassRedeemRequest = { readonly "amountSpent"?: string, readonly "customData"?: { readonly [x: string]: Schema.Json }, readonly "eventTag"?: string, readonly "location"?: string }

export const WalletPassRedeemRequest = Schema.Struct({ "amountSpent": Schema.optionalKey(Schema.String), "customData": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "eventTag": Schema.optionalKey(Schema.String), "location": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "walletPassRedeemRequest" })

export type WalletPassRedeemResponse = { readonly "message": string, readonly "success": boolean }

export const WalletPassRedeemResponse = Schema.Struct({ "message": Schema.String, "success": Schema.Boolean }).annotate({ "identifier": "walletPassRedeemResponse" })

export type WalletGetWalletPassInstallUrlPathParams = { readonly "passId": string, readonly "contactId": number }

export const WalletGetWalletPassInstallUrlPathParams = Schema.Struct({ "passId": Schema.String.annotate({ "format": "uuid" }), "contactId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type WalletGetWalletPassInstallUrl200 = WalletPassInstallUrl

export const WalletGetWalletPassInstallUrl200 = WalletPassInstallUrl

export type WalletRedeemWalletPassPathParams = { readonly "installationId": string }

export const WalletRedeemWalletPassPathParams = Schema.Struct({ "installationId": Schema.String.annotate({ "format": "uuid" }) })

export type WalletRedeemWalletPassRequestJson = WalletPassRedeemRequest

export const WalletRedeemWalletPassRequestJson = WalletPassRedeemRequest

export type WalletRedeemWalletPass200 = WalletPassRedeemResponse

export const WalletRedeemWalletPass200 = WalletPassRedeemResponse

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class WalletGroup extends HttpApiGroup.make("wallet")
  .add(HttpApiEndpoint.get("getWalletPassInstallUrl", "/wallet/passes/:passId/installUrl/:contactId", { params: WalletGetWalletPassInstallUrlPathParams, success: WalletGetWalletPassInstallUrl200 })
      .annotate(OpenApi.Identifier, "wallet.getWalletPassInstallUrl")
      .annotate(OpenApi.Summary, "Get a pass installation URL for a contact"), 
    HttpApiEndpoint.post("redeemWalletPass", "/wallet/passes/:installationId/redeem", { params: WalletRedeemWalletPassPathParams, payload: WalletRedeemWalletPassRequestJson, success: WalletRedeemWalletPass200 })
      .annotate(OpenApi.Identifier, "wallet.redeemWalletPass")
      .annotate(OpenApi.Summary, "Redeem a wallet pass")) {}

export class Wallet extends HttpApi.make("Wallet")
  .annotate(OpenApi.Title, "Wallet")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(WalletGroup) {}
