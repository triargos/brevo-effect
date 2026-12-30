import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type SendTransacSmsTag = string | globalThis.ReadonlyArray<string>

export const SendTransacSmsTag = Schema.Union([Schema.String, Schema.Array(Schema.String)], { mode: "oneOf" }).annotate({ "identifier": "SendTransacSmsTag" })

export type SendTransacSmsType = "transactional" | "marketing"

export const SendTransacSmsType = Schema.Literals(["transactional", "marketing"]).annotate({ "default": "transactional", "identifier": "SendTransacSmsType" })

export type SendTransacSms = { readonly "organisationPrefix"?: string, readonly "recipient": string, readonly "sender": string, readonly "tag"?: SendTransacSmsTag, readonly "type"?: SendTransacSmsType, readonly "unicodeEnabled"?: boolean, readonly "webUrl"?: string, readonly "params"?: { readonly [x: string]: Schema.Json }, readonly "templateId"?: number, readonly "content"?: string }

export const SendTransacSms = Schema.Struct({ "organisationPrefix": Schema.optionalKey(Schema.String), "recipient": Schema.String, "sender": Schema.String.check(Schema.isMaxCodePoints(15).annotate({ "expected": "a string with at most 15 code points" })), "tag": Schema.optionalKey(SendTransacSmsTag), "type": Schema.optionalKey(Schema.suspend((): Schema.Codec<SendTransacSmsType> => SendTransacSmsType).annotate({ "default": "transactional" })), "unicodeEnabled": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "webUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "params": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "templateId": Schema.optionalKey(Schema.Int), "content": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "sendTransacSms" })

export type Transactional_SMS_sendAsyncTransactionalSms_Response_201 = { readonly "messageId": number }

export const Transactional_SMS_sendAsyncTransactionalSms_Response_201 = Schema.Struct({ "messageId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Transactional_SMS_sendAsyncTransactionalSms_Response_201" })

export type Transactional_SMS_getTransacAggregatedSmsReport_Response_200 = { readonly "accepted"?: number, readonly "blocked"?: number, readonly "delivered"?: number, readonly "hardBounces"?: number, readonly "range"?: string, readonly "rejected"?: number, readonly "replied"?: number, readonly "requests"?: number, readonly "skipped"?: number, readonly "softBounces"?: number, readonly "unsubscribed"?: number }

export const Transactional_SMS_getTransacAggregatedSmsReport_Response_200 = Schema.Struct({ "accepted": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "blocked": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "delivered": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "hardBounces": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "range": Schema.optionalKey(Schema.String), "rejected": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "replied": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "requests": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "skipped": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "softBounces": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "unsubscribed": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "Transactional_SMS_getTransacAggregatedSmsReport_Response_200" })

export type TransactionalSmsStatisticsReportsGetParametersSort = "asc" | "desc"

export const TransactionalSmsStatisticsReportsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "TransactionalSmsStatisticsReportsGetParametersSort" })

export type TransactionalSmsStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems = { readonly "accepted"?: number, readonly "blocked"?: number, readonly "date"?: string, readonly "delivered"?: number, readonly "hardBounces"?: number, readonly "rejected"?: number, readonly "replied"?: number, readonly "requests"?: number, readonly "skipped"?: number, readonly "softBounces"?: number, readonly "unsubscribed"?: number }

export const TransactionalSmsStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems = Schema.Struct({ "accepted": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "blocked": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "date": Schema.optionalKey(Schema.String.annotate({ "format": "date" })), "delivered": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "hardBounces": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "rejected": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "replied": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "requests": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "skipped": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "softBounces": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "unsubscribed": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "TransactionalSmsStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems" })

export type Transactional_SMS_getTransacSmsReport_Response_200 = { readonly "reports"?: globalThis.ReadonlyArray<TransactionalSmsStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems> }

export const Transactional_SMS_getTransacSmsReport_Response_200 = Schema.Struct({ "reports": Schema.optionalKey(Schema.Array(TransactionalSmsStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems)) }).annotate({ "identifier": "Transactional_SMS_getTransacSmsReport_Response_200" })

export type TransactionalSmsStatisticsEventsGetParametersEvent = "bounces" | "hardBounces" | "softBounces" | "delivered" | "sent" | "accepted" | "unsubscription" | "replies" | "blocked" | "rejected" | "skipped"

export const TransactionalSmsStatisticsEventsGetParametersEvent = Schema.Literals(["bounces", "hardBounces", "softBounces", "delivered", "sent", "accepted", "unsubscription", "replies", "blocked", "rejected", "skipped"]).annotate({ "identifier": "TransactionalSmsStatisticsEventsGetParametersEvent" })

export type TransactionalSmsStatisticsEventsGetParametersSort = "asc" | "desc"

export const TransactionalSmsStatisticsEventsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "TransactionalSmsStatisticsEventsGetParametersSort" })

export type TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent = "bounces" | "hardBounces" | "softBounces" | "delivered" | "sent" | "accepted" | "unsubscription" | "replies" | "blocked" | "rejected" | "skipped"

export const TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent = Schema.Literals(["bounces", "hardBounces", "softBounces", "delivered", "sent", "accepted", "unsubscription", "replies", "blocked", "rejected", "skipped"]).annotate({ "identifier": "TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent" })

export type TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems = { readonly "date"?: string, readonly "event"?: TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent, readonly "messageId"?: string, readonly "phoneNumber"?: string, readonly "reason"?: string, readonly "reply"?: string, readonly "tag"?: string }

export const TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems = Schema.Struct({ "date": Schema.optionalKey(Schema.String), "event": Schema.optionalKey(TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent), "messageId": Schema.optionalKey(Schema.String), "phoneNumber": Schema.optionalKey(Schema.String), "reason": Schema.optionalKey(Schema.String), "reply": Schema.optionalKey(Schema.String), "tag": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems" })

export type Transactional_SMS_getSmsEvents_Response_200 = { readonly "events"?: globalThis.ReadonlyArray<TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems> }

export const Transactional_SMS_getSmsEvents_Response_200 = Schema.Struct({ "events": Schema.optionalKey(Schema.Array(TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems)) }).annotate({ "identifier": "Transactional_SMS_getSmsEvents_Response_200" })

export type TransactionalSmsSendAsyncTransactionalSmsRequestJson = SendTransacSms

export const TransactionalSmsSendAsyncTransactionalSmsRequestJson = SendTransacSms

export type TransactionalSmsSendAsyncTransactionalSms201 = Transactional_SMS_sendAsyncTransactionalSms_Response_201

export const TransactionalSmsSendAsyncTransactionalSms201 = Transactional_SMS_sendAsyncTransactionalSms_Response_201

export type TransactionalSmsGetTransacAggregatedSmsReportQuery = { readonly "startDate"?: string, readonly "endDate"?: string, readonly "days"?: number, readonly "tag"?: string }

export const TransactionalSmsGetTransacAggregatedSmsReportQuery = Schema.Struct({ "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "days": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "tag": Schema.optionalKey(Schema.String) })

export type TransactionalSmsGetTransacAggregatedSmsReport200 = Transactional_SMS_getTransacAggregatedSmsReport_Response_200

export const TransactionalSmsGetTransacAggregatedSmsReport200 = Transactional_SMS_getTransacAggregatedSmsReport_Response_200

export type TransactionalSmsGetTransacSmsReportQuery = { readonly "startDate"?: string, readonly "endDate"?: string, readonly "days"?: number, readonly "tag"?: string, readonly "sort"?: TransactionalSmsStatisticsReportsGetParametersSort }

export const TransactionalSmsGetTransacSmsReportQuery = Schema.Struct({ "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "days": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "tag": Schema.optionalKey(Schema.String), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<TransactionalSmsStatisticsReportsGetParametersSort> => TransactionalSmsStatisticsReportsGetParametersSort).annotate({ "default": "desc" })) })

export type TransactionalSmsGetTransacSmsReport200 = Transactional_SMS_getTransacSmsReport_Response_200

export const TransactionalSmsGetTransacSmsReport200 = Transactional_SMS_getTransacSmsReport_Response_200

export type TransactionalSmsGetSmsEventsQuery = { readonly "limit"?: number, readonly "startDate"?: string, readonly "endDate"?: string, readonly "offset"?: number, readonly "days"?: number, readonly "phoneNumber"?: string, readonly "event"?: TransactionalSmsStatisticsEventsGetParametersEvent, readonly "tags"?: string, readonly "sort"?: TransactionalSmsStatisticsEventsGetParametersSort }

export const TransactionalSmsGetSmsEventsQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "days": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "phoneNumber": Schema.optionalKey(Schema.String), "event": Schema.optionalKey(TransactionalSmsStatisticsEventsGetParametersEvent), "tags": Schema.optionalKey(Schema.String), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<TransactionalSmsStatisticsEventsGetParametersSort> => TransactionalSmsStatisticsEventsGetParametersSort).annotate({ "default": "desc" })) })

export type TransactionalSmsGetSmsEvents200 = Transactional_SMS_getSmsEvents_Response_200

export const TransactionalSmsGetSmsEvents200 = Transactional_SMS_getSmsEvents_Response_200

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class TransactionalSmsGroup extends HttpApiGroup.make("transactionalSms")
  .add(HttpApiEndpoint.post("sendAsyncTransactionalSms", "/transactionalSMS/send", { payload: TransactionalSmsSendAsyncTransactionalSmsRequestJson, success: TransactionalSmsSendAsyncTransactionalSms201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "transactionalSms.sendAsyncTransactionalSms")
      .annotate(OpenApi.Summary, "Send SMS message asynchronously to a mobile number"), 
    HttpApiEndpoint.get("getTransacAggregatedSmsReport", "/transactionalSMS/statistics/aggregatedReport", { query: TransactionalSmsGetTransacAggregatedSmsReportQuery, success: TransactionalSmsGetTransacAggregatedSmsReport200 })
      .annotate(OpenApi.Identifier, "transactionalSms.getTransacAggregatedSmsReport")
      .annotate(OpenApi.Summary, "Get your SMS activity aggregated over a period of time"), 
    HttpApiEndpoint.get("getTransacSmsReport", "/transactionalSMS/statistics/reports", { query: TransactionalSmsGetTransacSmsReportQuery, success: TransactionalSmsGetTransacSmsReport200 })
      .annotate(OpenApi.Identifier, "transactionalSms.getTransacSmsReport")
      .annotate(OpenApi.Summary, "Get your SMS activity aggregated per day"), 
    HttpApiEndpoint.get("getSmsEvents", "/transactionalSMS/statistics/events", { query: TransactionalSmsGetSmsEventsQuery, success: TransactionalSmsGetSmsEvents200 })
      .annotate(OpenApi.Identifier, "transactionalSms.getSmsEvents")
      .annotate(OpenApi.Summary, "Get all your SMS activity (unaggregated events)")) {}

export class TransactionalSms extends HttpApi.make("TransactionalSms")
  .annotate(OpenApi.Title, "Transactional SMS")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(TransactionalSmsGroup) {}
