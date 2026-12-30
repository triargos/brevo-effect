import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type Transactional_WhatsApp_sendWhatsappMessage_Request = Schema.Json | Schema.Json

export const Transactional_WhatsApp_sendWhatsappMessage_Request = Schema.Union([Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" })], { mode: "oneOf" }).annotate({ "identifier": "Transactional_WhatsApp_sendWhatsappMessage_Request" })

export type Transactional_WhatsApp_sendWhatsappMessage_Response_201 = { readonly "messageId": string }

export const Transactional_WhatsApp_sendWhatsappMessage_Response_201 = Schema.Struct({ "messageId": Schema.String.annotate({ "format": "uuidv4" }) }).annotate({ "identifier": "Transactional_WhatsApp_sendWhatsappMessage_Response_201" })

export type WhatsappStatisticsEventsGetParametersEvent = "sent" | "delivered" | "read" | "error" | "unsubscribe" | "reply" | "soft-bounce"

export const WhatsappStatisticsEventsGetParametersEvent = Schema.Literals(["sent", "delivered", "read", "error", "unsubscribe", "reply", "soft-bounce"]).annotate({ "identifier": "WhatsappStatisticsEventsGetParametersEvent" })

export type WhatsappStatisticsEventsGetParametersSort = "asc" | "desc"

export const WhatsappStatisticsEventsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "WhatsappStatisticsEventsGetParametersSort" })

export type WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent = "sent" | "delivered" | "read" | "error" | "unsubscribe" | "reply" | "soft-bounce"

export const WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent = Schema.Literals(["sent", "delivered", "read", "error", "unsubscribe", "reply", "soft-bounce"]).annotate({ "identifier": "WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent" })

export type WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems = { readonly "body"?: string, readonly "contactNumber": string, readonly "date": string, readonly "event": WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent, readonly "mediaUrl"?: string, readonly "messageId": string, readonly "reason"?: string, readonly "senderNumber": string }

export const WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems = Schema.Struct({ "body": Schema.optionalKey(Schema.String), "contactNumber": Schema.String.annotate({ "format": "mobile" }), "date": Schema.String, "event": WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent, "mediaUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "messageId": Schema.String, "reason": Schema.optionalKey(Schema.String), "senderNumber": Schema.String.annotate({ "format": "mobile" }) }).annotate({ "identifier": "WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems" })

export type Transactional_WhatsApp_getWhatsappEventReport_Response_200 = { readonly "events"?: globalThis.ReadonlyArray<WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems> }

export const Transactional_WhatsApp_getWhatsappEventReport_Response_200 = Schema.Struct({ "events": Schema.optionalKey(Schema.Array(WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems)) }).annotate({ "identifier": "Transactional_WhatsApp_getWhatsappEventReport_Response_200" })

export type TransactionalWhatsAppSendWhatsappMessageRequestJson = Transactional_WhatsApp_sendWhatsappMessage_Request

export const TransactionalWhatsAppSendWhatsappMessageRequestJson = Transactional_WhatsApp_sendWhatsappMessage_Request

export type TransactionalWhatsAppSendWhatsappMessage201 = Transactional_WhatsApp_sendWhatsappMessage_Response_201

export const TransactionalWhatsAppSendWhatsappMessage201 = Transactional_WhatsApp_sendWhatsappMessage_Response_201

export type TransactionalWhatsAppGetWhatsappEventReportQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "startDate"?: string, readonly "endDate"?: string, readonly "days"?: number, readonly "contactNumber"?: string, readonly "event"?: WhatsappStatisticsEventsGetParametersEvent, readonly "sort"?: WhatsappStatisticsEventsGetParametersSort }

export const TransactionalWhatsAppGetWhatsappEventReportQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 2500, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(10000).annotate({ "expected": "a value less than or equal to 10000" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "days": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "contactNumber": Schema.optionalKey(Schema.String.annotate({ "format": "mobile" })), "event": Schema.optionalKey(WhatsappStatisticsEventsGetParametersEvent), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<WhatsappStatisticsEventsGetParametersSort> => WhatsappStatisticsEventsGetParametersSort).annotate({ "default": "desc" })) })

export type TransactionalWhatsAppGetWhatsappEventReport200 = Transactional_WhatsApp_getWhatsappEventReport_Response_200

export const TransactionalWhatsAppGetWhatsappEventReport200 = Transactional_WhatsApp_getWhatsappEventReport_Response_200

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class TransactionalWhatsAppGroup extends HttpApiGroup.make("transactionalWhatsApp")
  .add(HttpApiEndpoint.post("sendWhatsappMessage", "/whatsapp/sendMessage", { payload: TransactionalWhatsAppSendWhatsappMessageRequestJson, success: TransactionalWhatsAppSendWhatsappMessage201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "transactionalWhatsApp.sendWhatsappMessage")
      .annotate(OpenApi.Summary, "Send a WhatsApp message"), 
    HttpApiEndpoint.get("getWhatsappEventReport", "/whatsapp/statistics/events", { query: TransactionalWhatsAppGetWhatsappEventReportQuery, success: TransactionalWhatsAppGetWhatsappEventReport200 })
      .annotate(OpenApi.Identifier, "transactionalWhatsApp.getWhatsappEventReport")
      .annotate(OpenApi.Summary, "Get all your WhatsApp activity (unaggregated events)")) {}

export class TransactionalWhatsapp extends HttpApi.make("TransactionalWhatsapp")
  .annotate(OpenApi.Title, "Transactional WhatsApp")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(TransactionalWhatsAppGroup) {}
