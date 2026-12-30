import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaAttachmentItems = { readonly "content"?: string, readonly "name"?: string, readonly "url"?: string }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaAttachmentItems = Schema.Struct({ "content": Schema.optionalKey(Schema.String.annotate({ "format": "byte" }).check(Schema.isPattern(new globalThis.RegExp("^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$", "u")).annotate({ "expected": "a string matching the RegExp ^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$" }))), "name": Schema.optionalKey(Schema.String), "url": Schema.optionalKey(Schema.String.annotate({ "format": "url" })) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaAttachmentItems" })

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaBccItems = { readonly "contactPixelTrackingConsent"?: boolean, readonly "email": string, readonly "name"?: string, readonly "removeTrackingPixel"?: boolean }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaBccItems = Schema.Struct({ "contactPixelTrackingConsent": Schema.optionalKey(Schema.Boolean), "email": Schema.String.annotate({ "format": "email" }), "name": Schema.optionalKey(Schema.String), "removeTrackingPixel": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaBccItems" })

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaCcItems = { readonly "contactPixelTrackingConsent"?: boolean, readonly "email": string, readonly "name"?: string, readonly "removeTrackingPixel"?: boolean }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaCcItems = Schema.Struct({ "contactPixelTrackingConsent": Schema.optionalKey(Schema.Boolean), "email": Schema.String.annotate({ "format": "email" }), "name": Schema.optionalKey(Schema.String), "removeTrackingPixel": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaCcItems" })

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsBccItems = { readonly "contactPixelTrackingConsent"?: boolean, readonly "email": string, readonly "name"?: string, readonly "removeTrackingPixel"?: boolean }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsBccItems = Schema.Struct({ "contactPixelTrackingConsent": Schema.optionalKey(Schema.Boolean), "email": Schema.String.annotate({ "format": "email" }), "name": Schema.optionalKey(Schema.String), "removeTrackingPixel": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsBccItems" })

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsCcItems = { readonly "contactPixelTrackingConsent"?: boolean, readonly "email": string, readonly "name"?: string, readonly "removeTrackingPixel"?: boolean }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsCcItems = Schema.Struct({ "contactPixelTrackingConsent": Schema.optionalKey(Schema.Boolean), "email": Schema.String.annotate({ "format": "email" }), "name": Schema.optionalKey(Schema.String), "removeTrackingPixel": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsCcItems" })

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsReplyTo = { readonly "email": string, readonly "name"?: string }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsReplyTo = Schema.Struct({ "email": Schema.String.annotate({ "format": "email" }), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsReplyTo" })

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsToItems = { readonly "contactPixelTrackingConsent"?: boolean, readonly "email": string, readonly "name"?: string, readonly "removeTrackingPixel"?: boolean }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsToItems = Schema.Struct({ "contactPixelTrackingConsent": Schema.optionalKey(Schema.Boolean), "email": Schema.String.annotate({ "format": "email" }), "name": Schema.optionalKey(Schema.String), "removeTrackingPixel": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsToItems" })

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItems = { readonly "bcc"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsBccItems>, readonly "cc"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsCcItems>, readonly "htmlContent"?: string, readonly "params"?: { readonly [x: string]: Schema.Json }, readonly "replyTo"?: SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsReplyTo, readonly "subject"?: string, readonly "textContent"?: string, readonly "to": globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsToItems> }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItems = Schema.Struct({ "bcc": Schema.optionalKey(Schema.Array(SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsBccItems)), "cc": Schema.optionalKey(Schema.Array(SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsCcItems)), "htmlContent": Schema.optionalKey(Schema.String), "params": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "replyTo": Schema.optionalKey(SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsReplyTo), "subject": Schema.optionalKey(Schema.String), "textContent": Schema.optionalKey(Schema.String), "to": Schema.Array(SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsToItems) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItems" })

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaReplyTo = { readonly "email": string, readonly "name"?: string }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaReplyTo = Schema.Struct({ "email": Schema.String.annotate({ "format": "email" }), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaReplyTo" })

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaSender = { readonly "email"?: string, readonly "id"?: number, readonly "name"?: string }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaSender = Schema.Struct({ "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaSender" })

export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaToItems = { readonly "contactPixelTrackingConsent"?: boolean, readonly "email": string, readonly "name"?: string, readonly "removeTrackingPixel"?: boolean }

export const SmtpEmailPostRequestBodyContentApplicationJsonSchemaToItems = Schema.Struct({ "contactPixelTrackingConsent": Schema.optionalKey(Schema.Boolean), "email": Schema.String.annotate({ "format": "email" }), "name": Schema.optionalKey(Schema.String), "removeTrackingPixel": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "SmtpEmailPostRequestBodyContentApplicationJsonSchemaToItems" })

export type Transactional_emails_sendTransacEmail_Response_201 = { readonly "messageId"?: string, readonly "messageIds"?: globalThis.ReadonlyArray<string> }

export const Transactional_emails_sendTransacEmail_Response_201 = Schema.Struct({ "messageId": Schema.optionalKey(Schema.String), "messageIds": Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({ "identifier": "Transactional_emails_sendTransacEmail_Response_201" })

export type SmtpEmailsGetParametersSort = "asc" | "desc"

export const SmtpEmailsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "SmtpEmailsGetParametersSort" })

export type SmtpEmailsGetResponsesContentApplicationJsonSchemaTransactionalEmailsItems = { readonly "date": string, readonly "email": string, readonly "from"?: string, readonly "messageId": string, readonly "subject": string, readonly "tags"?: globalThis.ReadonlyArray<string>, readonly "templateId"?: number, readonly "uuid": string }

export const SmtpEmailsGetResponsesContentApplicationJsonSchemaTransactionalEmailsItems = Schema.Struct({ "date": Schema.String, "email": Schema.String.annotate({ "format": "email" }), "from": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "messageId": Schema.String, "subject": Schema.String, "tags": Schema.optionalKey(Schema.Array(Schema.String)), "templateId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "uuid": Schema.String }).annotate({ "identifier": "SmtpEmailsGetResponsesContentApplicationJsonSchemaTransactionalEmailsItems" })

export type Transactional_emails_getTransacEmailsList_Response_200 = { readonly "count"?: number, readonly "transactionalEmails"?: globalThis.ReadonlyArray<SmtpEmailsGetResponsesContentApplicationJsonSchemaTransactionalEmailsItems> }

export const Transactional_emails_getTransacEmailsList_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "transactionalEmails": Schema.optionalKey(Schema.Array(SmtpEmailsGetResponsesContentApplicationJsonSchemaTransactionalEmailsItems)) }).annotate({ "identifier": "Transactional_emails_getTransacEmailsList_Response_200" })

export type SmtpEmailsUuidGetResponsesContentApplicationJsonSchemaEventsItems = { readonly "name": string, readonly "time": string }

export const SmtpEmailsUuidGetResponsesContentApplicationJsonSchemaEventsItems = Schema.Struct({ "name": Schema.String, "time": Schema.String }).annotate({ "identifier": "SmtpEmailsUuidGetResponsesContentApplicationJsonSchemaEventsItems" })

export type Transactional_emails_getTransacEmailContent_Response_200 = { readonly "attachmentCount"?: number, readonly "body"?: string, readonly "date": string, readonly "email": string, readonly "events": globalThis.ReadonlyArray<SmtpEmailsUuidGetResponsesContentApplicationJsonSchemaEventsItems>, readonly "subject": string, readonly "templateId"?: number }

export const Transactional_emails_getTransacEmailContent_Response_200 = Schema.Struct({ "attachmentCount": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "body": Schema.optionalKey(Schema.String), "date": Schema.String, "email": Schema.String.annotate({ "format": "email" }), "events": Schema.Array(SmtpEmailsUuidGetResponsesContentApplicationJsonSchemaEventsItems), "subject": Schema.String, "templateId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "Transactional_emails_getTransacEmailContent_Response_200" })

export type SmtpEmailStatusIdentifierGetParametersSort = "asc" | "desc"

export const SmtpEmailStatusIdentifierGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "SmtpEmailStatusIdentifierGetParametersSort" })

export type SmtpEmailStatusIdentifierGetParametersStatus = "processed" | "inProgress" | "queued"

export const SmtpEmailStatusIdentifierGetParametersStatus = Schema.Literals(["processed", "inProgress", "queued"]).annotate({ "identifier": "SmtpEmailStatusIdentifierGetParametersStatus" })

export type Transactional_emails_getScheduledEmailById_Response_200 = Schema.Json | Schema.Json

export const Transactional_emails_getScheduledEmailById_Response_200 = Schema.Union([Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" })], { mode: "oneOf" }).annotate({ "identifier": "Transactional_emails_getScheduledEmailById_Response_200" })

export type Transactional_emails_deleteHardbounces_Response_200 = { readonly [x: string]: Schema.Json }

export const Transactional_emails_deleteHardbounces_Response_200 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Transactional_emails_deleteHardbounces_Response_200" })

export type SmtpStatisticsReportsGetParametersSort = "asc" | "desc"

export const SmtpStatisticsReportsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "SmtpStatisticsReportsGetParametersSort" })

export type SmtpStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems = { readonly "blocked": number, readonly "clicks": number, readonly "date": string, readonly "delivered": number, readonly "hardBounces": number, readonly "invalid": number, readonly "opens": number, readonly "requests": number, readonly "softBounces": number, readonly "spamReports": number, readonly "uniqueClicks": number, readonly "uniqueOpens": number, readonly "unsubscribed": number }

export const SmtpStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems = Schema.Struct({ "blocked": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "clicks": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "date": Schema.String.annotate({ "format": "date" }), "delivered": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "hardBounces": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "invalid": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "opens": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "requests": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "softBounces": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "spamReports": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "uniqueClicks": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "uniqueOpens": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "unsubscribed": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "SmtpStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems" })

export type Transactional_emails_getSmtpReport_Response_200 = { readonly "reports"?: globalThis.ReadonlyArray<SmtpStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems> }

export const Transactional_emails_getSmtpReport_Response_200 = Schema.Struct({ "reports": Schema.optionalKey(Schema.Array(SmtpStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems)) }).annotate({ "identifier": "Transactional_emails_getSmtpReport_Response_200" })

export type SmtpStatisticsEventsGetParametersEvent = "bounces" | "hardBounces" | "softBounces" | "delivered" | "spam" | "requests" | "opened" | "clicks" | "invalid" | "deferred" | "blocked" | "unsubscribed" | "error" | "loadedByProxy"

export const SmtpStatisticsEventsGetParametersEvent = Schema.Literals(["bounces", "hardBounces", "softBounces", "delivered", "spam", "requests", "opened", "clicks", "invalid", "deferred", "blocked", "unsubscribed", "error", "loadedByProxy"]).annotate({ "identifier": "SmtpStatisticsEventsGetParametersEvent" })

export type SmtpStatisticsEventsGetParametersSort = "asc" | "desc"

export const SmtpStatisticsEventsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "SmtpStatisticsEventsGetParametersSort" })

export type SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent = "bounces" | "hardBounces" | "softBounces" | "delivered" | "spam" | "requests" | "opened" | "clicks" | "invalid" | "deferred" | "blocked" | "unsubscribed" | "error" | "loadedByProxy"

export const SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent = Schema.Literals(["bounces", "hardBounces", "softBounces", "delivered", "spam", "requests", "opened", "clicks", "invalid", "deferred", "blocked", "unsubscribed", "error", "loadedByProxy"]).annotate({ "identifier": "SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent" })

export type SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems = { readonly "date": string, readonly "email": string, readonly "event": SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent, readonly "from"?: string, readonly "ip"?: string, readonly "link"?: string, readonly "messageId": string, readonly "reason"?: string, readonly "subject"?: string, readonly "tag"?: string, readonly "templateId"?: number }

export const SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems = Schema.Struct({ "date": Schema.String, "email": Schema.String.annotate({ "format": "email" }), "event": SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent, "from": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "ip": Schema.optionalKey(Schema.String), "link": Schema.optionalKey(Schema.String), "messageId": Schema.String, "reason": Schema.optionalKey(Schema.String), "subject": Schema.optionalKey(Schema.String), "tag": Schema.optionalKey(Schema.String), "templateId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems" })

export type Transactional_emails_getEmailEventReport_Response_200 = { readonly "events"?: globalThis.ReadonlyArray<SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems> }

export const Transactional_emails_getEmailEventReport_Response_200 = Schema.Struct({ "events": Schema.optionalKey(Schema.Array(SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems)) }).annotate({ "identifier": "Transactional_emails_getEmailEventReport_Response_200" })

export type Transactional_emails_getAggregatedSmtpReport_Response_200 = { readonly "blocked"?: number, readonly "clicks"?: number, readonly "delivered"?: number, readonly "hardBounces"?: number, readonly "invalid"?: number, readonly "opens"?: number, readonly "range"?: string, readonly "requests"?: number, readonly "softBounces"?: number, readonly "spamReports"?: number, readonly "uniqueClicks"?: number, readonly "uniqueOpens"?: number, readonly "unsubscribed"?: number }

export const Transactional_emails_getAggregatedSmtpReport_Response_200 = Schema.Struct({ "blocked": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "clicks": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "delivered": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "hardBounces": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "invalid": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "opens": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "range": Schema.optionalKey(Schema.String), "requests": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "softBounces": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "spamReports": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "uniqueClicks": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "uniqueOpens": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "unsubscribed": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "Transactional_emails_getAggregatedSmtpReport_Response_200" })

export type SmtpTemplatesGetParametersSort = "asc" | "desc"

export const SmtpTemplatesGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "SmtpTemplatesGetParametersSort" })

export type SmtpTemplatesGetParametersEditorType = "richTextEditor"

export const SmtpTemplatesGetParametersEditorType = Schema.Literal("richTextEditor").annotate({ "identifier": "SmtpTemplatesGetParametersEditorType" })

export type GetSmtpTemplateOverviewSender = { readonly "email"?: string, readonly "id"?: string, readonly "name"?: string }

export const GetSmtpTemplateOverviewSender = Schema.Struct({ "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "id": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "GetSmtpTemplateOverviewSender" })

export type GetSmtpTemplateOverview = { readonly "createdAt": string, readonly "doiTemplate"?: boolean, readonly "htmlContent": string, readonly "id": number, readonly "isActive": boolean, readonly "modifiedAt": string, readonly "name": string, readonly "replyTo": string, readonly "sender": GetSmtpTemplateOverviewSender, readonly "subject": string, readonly "tag": string, readonly "testSent": boolean, readonly "toField": string, readonly "customTemplateId"?: string }

export const GetSmtpTemplateOverview = Schema.Struct({ "createdAt": Schema.String, "doiTemplate": Schema.optionalKey(Schema.Boolean), "htmlContent": Schema.String, "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "isActive": Schema.Boolean, "modifiedAt": Schema.String, "name": Schema.String, "replyTo": Schema.String.annotate({ "format": "email" }), "sender": GetSmtpTemplateOverviewSender, "subject": Schema.String, "tag": Schema.String, "testSent": Schema.Boolean, "toField": Schema.String, "customTemplateId": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "getSmtpTemplateOverview" })

export type Transactional_emails_getSmtpTemplates_Response_200 = { readonly "count"?: number, readonly "templates"?: globalThis.ReadonlyArray<GetSmtpTemplateOverview> }

export const Transactional_emails_getSmtpTemplates_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "templates": Schema.optionalKey(Schema.Array(GetSmtpTemplateOverview)) }).annotate({ "identifier": "Transactional_emails_getSmtpTemplates_Response_200" })

export type SmtpTemplatesPostRequestBodyContentApplicationJsonSchemaSender = { readonly "email"?: string, readonly "id"?: number, readonly "name"?: string }

export const SmtpTemplatesPostRequestBodyContentApplicationJsonSchemaSender = Schema.Struct({ "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplatesPostRequestBodyContentApplicationJsonSchemaSender" })

export type Transactional_emails_createSmtpTemplate_Response_201 = { readonly "id": number }

export const Transactional_emails_createSmtpTemplate_Response_201 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Transactional_emails_createSmtpTemplate_Response_201" })

export type SmtpTemplatesTemplateIdGetParametersTemplateId = number | string

export const SmtpTemplatesTemplateIdGetParametersTemplateId = Schema.Union([Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), Schema.String], { mode: "oneOf" }).annotate({ "identifier": "SmtpTemplatesTemplateIdGetParametersTemplateId" })

export type SmtpTemplatesTemplateIdPutParametersTemplateId = number | string

export const SmtpTemplatesTemplateIdPutParametersTemplateId = Schema.Union([Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), Schema.String], { mode: "oneOf" }).annotate({ "identifier": "SmtpTemplatesTemplateIdPutParametersTemplateId" })

export type SmtpTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaSender = { readonly "email"?: string, readonly "id"?: number, readonly "name"?: string }

export const SmtpTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaSender = Schema.Struct({ "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaSender" })

export type SendTestEmail = { readonly "emailTo"?: globalThis.ReadonlyArray<string> }

export const SendTestEmail = Schema.Struct({ "emailTo": Schema.optionalKey(Schema.Array(Schema.String.annotate({ "format": "email" }))) }).annotate({ "identifier": "sendTestEmail" })

export type Transactional_emails_postPreviewSmtpEmailTemplates_Request = Schema.Json | Schema.Json

export const Transactional_emails_postPreviewSmtpEmailTemplates_Request = Schema.Union([Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" })], { mode: "oneOf" }).annotate({ "identifier": "Transactional_emails_postPreviewSmtpEmailTemplates_Request" })

export type Transactional_emails_postPreviewSmtpEmailTemplates_Response_200 = { readonly "fromEmail"?: string, readonly "fromName"?: string, readonly "html"?: string, readonly "previewText"?: string, readonly "subject"?: string, readonly "usedFeedNames"?: globalThis.ReadonlyArray<string> }

export const Transactional_emails_postPreviewSmtpEmailTemplates_Response_200 = Schema.Struct({ "fromEmail": Schema.optionalKey(Schema.String), "fromName": Schema.optionalKey(Schema.String), "html": Schema.optionalKey(Schema.String), "previewText": Schema.optionalKey(Schema.String), "subject": Schema.optionalKey(Schema.String), "usedFeedNames": Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({ "identifier": "Transactional_emails_postPreviewSmtpEmailTemplates_Response_200" })

export type SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaType = "template" | "automation_template"

export const SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaType = Schema.Literals(["template", "automation_template"]).annotate({ "identifier": "SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaType" })

export type SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaLocale = "en" | "fr" | "de" | "it" | "pt"

export const SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaLocale = Schema.Literals(["en", "fr", "de", "it", "pt"]).annotate({ "identifier": "SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaLocale" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaSender = { readonly "id"?: number, readonly "name"?: string, readonly "email"?: string }

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaSender = Schema.Struct({ "id": Schema.optionalKey(Schema.Int), "name": Schema.optionalKey(Schema.String), "email": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaSender" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems = { readonly "rule"?: string, readonly "where"?: string, readonly "what"?: string, readonly "dropped"?: boolean }

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems = Schema.Struct({ "rule": Schema.optionalKey(Schema.String), "where": Schema.optionalKey(Schema.String), "what": Schema.optionalKey(Schema.String), "dropped": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems = { readonly "rule"?: string, readonly "where"?: string, readonly "what"?: string }

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems = Schema.Struct({ "rule": Schema.optionalKey(Schema.String), "where": Schema.optionalKey(Schema.String), "what": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems = { readonly "rule"?: string, readonly "where"?: string, readonly "problem"?: string }

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems = Schema.Struct({ "rule": Schema.optionalKey(Schema.String), "where": Schema.optionalKey(Schema.String), "problem": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizer = { readonly "applied"?: boolean, readonly "changes"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems>, readonly "dropped"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems>, readonly "remaining"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems>, readonly "warning"?: string }

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizer = Schema.Struct({ "applied": Schema.optionalKey(Schema.Boolean), "changes": Schema.optionalKey(Schema.Array(SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems)), "dropped": Schema.optionalKey(Schema.Array(SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems)), "remaining": Schema.optionalKey(Schema.Array(SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems)), "warning": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizer" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionLost = { readonly "texts"?: globalThis.ReadonlyArray<string>, readonly "links"?: globalThis.ReadonlyArray<string>, readonly "images"?: globalThis.ReadonlyArray<string>, readonly "tags"?: globalThis.ReadonlyArray<string> }

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionLost = Schema.Struct({ "texts": Schema.optionalKey(Schema.Array(Schema.String)), "links": Schema.optionalKey(Schema.Array(Schema.String)), "images": Schema.optionalKey(Schema.Array(Schema.String)), "tags": Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionLost" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason = "mobile" | "dark-mode" | "pseudo-class" | "font" | "other-at-rule"

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason = Schema.Literals(["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems = { readonly "reason": SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason, readonly "count": number, readonly "examples": globalThis.ReadonlyArray<string> }

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems = Schema.Struct({ "reason": SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason, "count": Schema.Int, "examples": Schema.Array(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules = { readonly "notCopied": globalThis.ReadonlyArray<SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems>, readonly "warning"?: string }

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules = Schema.Struct({ "notCopied": Schema.Array(SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems), "warning": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKept = { readonly "styleRules": SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules, readonly "hidden": globalThis.ReadonlyArray<string>, readonly "outlookOnly": globalThis.ReadonlyArray<string> }

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKept = Schema.Struct({ "styleRules": SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules, "hidden": Schema.Array(Schema.String), "outlookOnly": Schema.Array(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKept" })

export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversion = { readonly "normalizer"?: SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizer | null, readonly "lost"?: SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionLost, readonly "notKept"?: SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKept }

export const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversion = Schema.Struct({ "normalizer": Schema.optionalKey(Schema.Union([SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizer, Schema.Null], { mode: "oneOf" })), "lost": Schema.optionalKey(SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionLost), "notKept": Schema.optionalKey(SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKept) }).annotate({ "identifier": "SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversion" })

export type Email_editor_createTemplate_Response_200 = { readonly "id": number, readonly "thumbnailUrl"?: string, readonly "sender"?: SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaSender, readonly "conversion"?: SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversion }

export const Email_editor_createTemplate_Response_200 = Schema.Struct({ "id": Schema.Int, "thumbnailUrl": Schema.optionalKey(Schema.String), "sender": Schema.optionalKey(SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaSender), "conversion": Schema.optionalKey(SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversion) }).annotate({ "identifier": "Email_editor_createTemplate_Response_200" })

export type SmtpTemplateUserTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaLocale = "en" | "fr" | "de" | "it" | "pt"

export const SmtpTemplateUserTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaLocale = Schema.Literals(["en", "fr", "de", "it", "pt"]).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaLocale" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaSender = { readonly "id"?: number, readonly "name"?: string, readonly "email"?: string }

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaSender = Schema.Struct({ "id": Schema.optionalKey(Schema.Int), "name": Schema.optionalKey(Schema.String), "email": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaSender" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems = { readonly "rule"?: string, readonly "where"?: string, readonly "what"?: string, readonly "dropped"?: boolean }

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems = Schema.Struct({ "rule": Schema.optionalKey(Schema.String), "where": Schema.optionalKey(Schema.String), "what": Schema.optionalKey(Schema.String), "dropped": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems = { readonly "rule"?: string, readonly "where"?: string, readonly "what"?: string }

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems = Schema.Struct({ "rule": Schema.optionalKey(Schema.String), "where": Schema.optionalKey(Schema.String), "what": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems = { readonly "rule"?: string, readonly "where"?: string, readonly "problem"?: string }

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems = Schema.Struct({ "rule": Schema.optionalKey(Schema.String), "where": Schema.optionalKey(Schema.String), "problem": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizer = { readonly "applied"?: boolean, readonly "changes"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems>, readonly "dropped"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems>, readonly "remaining"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems>, readonly "warning"?: string }

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizer = Schema.Struct({ "applied": Schema.optionalKey(Schema.Boolean), "changes": Schema.optionalKey(Schema.Array(SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems)), "dropped": Schema.optionalKey(Schema.Array(SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems)), "remaining": Schema.optionalKey(Schema.Array(SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems)), "warning": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizer" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionLost = { readonly "texts"?: globalThis.ReadonlyArray<string>, readonly "links"?: globalThis.ReadonlyArray<string>, readonly "images"?: globalThis.ReadonlyArray<string>, readonly "tags"?: globalThis.ReadonlyArray<string> }

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionLost = Schema.Struct({ "texts": Schema.optionalKey(Schema.Array(Schema.String)), "links": Schema.optionalKey(Schema.Array(Schema.String)), "images": Schema.optionalKey(Schema.Array(Schema.String)), "tags": Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionLost" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason = "mobile" | "dark-mode" | "pseudo-class" | "font" | "other-at-rule"

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason = Schema.Literals(["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems = { readonly "reason": SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason, readonly "count": number, readonly "examples": globalThis.ReadonlyArray<string> }

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems = Schema.Struct({ "reason": SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason, "count": Schema.Int, "examples": Schema.Array(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules = { readonly "notCopied": globalThis.ReadonlyArray<SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems>, readonly "warning"?: string }

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules = Schema.Struct({ "notCopied": Schema.Array(SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems), "warning": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKept = { readonly "styleRules": SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules, readonly "hidden": globalThis.ReadonlyArray<string>, readonly "outlookOnly": globalThis.ReadonlyArray<string> }

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKept = Schema.Struct({ "styleRules": SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules, "hidden": Schema.Array(Schema.String), "outlookOnly": Schema.Array(Schema.String) }).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKept" })

export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversion = { readonly "normalizer"?: SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizer | null, readonly "lost"?: SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionLost, readonly "notKept"?: SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKept }

export const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversion = Schema.Struct({ "normalizer": Schema.optionalKey(Schema.Union([SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizer, Schema.Null], { mode: "oneOf" })), "lost": Schema.optionalKey(SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionLost), "notKept": Schema.optionalKey(SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKept) }).annotate({ "identifier": "SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversion" })

export type Email_editor_updateTemplate_Response_200 = { readonly "id": number, readonly "thumbnailUrl"?: string, readonly "sender"?: SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaSender, readonly "conversion"?: SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversion }

export const Email_editor_updateTemplate_Response_200 = Schema.Struct({ "id": Schema.Int, "thumbnailUrl": Schema.optionalKey(Schema.String), "sender": Schema.optionalKey(SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaSender), "conversion": Schema.optionalKey(SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversion) }).annotate({ "identifier": "Email_editor_updateTemplate_Response_200" })

export type SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat = "json" | "yaml"

export const SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat = Schema.Literals(["json", "yaml"]).annotate({ "default": "json", "identifier": "SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat" })

export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaFormat = "json" | "yaml"

export const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaFormat = Schema.Literals(["json", "yaml"]).annotate({ "identifier": "SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaFormat" })

export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerChangesItems = { readonly "rule"?: string, readonly "where"?: string, readonly "what"?: string, readonly "dropped"?: boolean }

export const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerChangesItems = Schema.Struct({ "rule": Schema.optionalKey(Schema.String), "where": Schema.optionalKey(Schema.String), "what": Schema.optionalKey(Schema.String), "dropped": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerChangesItems" })

export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerDroppedItems = { readonly "rule"?: string, readonly "where"?: string, readonly "what"?: string }

export const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerDroppedItems = Schema.Struct({ "rule": Schema.optionalKey(Schema.String), "where": Schema.optionalKey(Schema.String), "what": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerDroppedItems" })

export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerRemainingItems = { readonly "rule"?: string, readonly "where"?: string, readonly "problem"?: string }

export const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerRemainingItems = Schema.Struct({ "rule": Schema.optionalKey(Schema.String), "where": Schema.optionalKey(Schema.String), "problem": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerRemainingItems" })

export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizer = { readonly "applied"?: boolean, readonly "changes"?: globalThis.ReadonlyArray<SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerChangesItems>, readonly "dropped"?: globalThis.ReadonlyArray<SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerDroppedItems>, readonly "remaining"?: globalThis.ReadonlyArray<SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerRemainingItems>, readonly "warning"?: string }

export const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizer = Schema.Struct({ "applied": Schema.optionalKey(Schema.Boolean), "changes": Schema.optionalKey(Schema.Array(SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerChangesItems)), "dropped": Schema.optionalKey(Schema.Array(SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerDroppedItems)), "remaining": Schema.optionalKey(Schema.Array(SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerRemainingItems)), "warning": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizer" })

export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItemsReason = "mobile" | "dark-mode" | "pseudo-class" | "font" | "other-at-rule"

export const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItemsReason = Schema.Literals(["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]).annotate({ "identifier": "SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItemsReason" })

export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItems = { readonly "reason": SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItemsReason, readonly "count": number, readonly "examples": globalThis.ReadonlyArray<string> }

export const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItems = Schema.Struct({ "reason": SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItemsReason, "count": Schema.Int, "examples": Schema.Array(Schema.String) }).annotate({ "identifier": "SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItems" })

export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRules = { readonly "notCopied": globalThis.ReadonlyArray<SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItems>, readonly "warning"?: string }

export const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRules = Schema.Struct({ "notCopied": Schema.Array(SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItems), "warning": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRules" })

export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKept = { readonly "styleRules": SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRules, readonly "hidden": globalThis.ReadonlyArray<string>, readonly "outlookOnly": globalThis.ReadonlyArray<string> }

export const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKept = Schema.Struct({ "styleRules": SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRules, "hidden": Schema.Array(Schema.String), "outlookOnly": Schema.Array(Schema.String) }).annotate({ "identifier": "SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKept" })

export type Email_editor_convertHtml_Response_200 = { readonly "format"?: SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaFormat, readonly "design"?: Schema.Json, readonly "normalizer"?: SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizer, readonly "notKept"?: SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKept }

export const Email_editor_convertHtml_Response_200 = Schema.Struct({ "format": Schema.optionalKey(SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaFormat), "design": Schema.optionalKey(Schema.Json.annotate({ "expected": "JSON value" })), "normalizer": Schema.optionalKey(SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizer), "notKept": Schema.optionalKey(SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKept) }).annotate({ "identifier": "Email_editor_convertHtml_Response_200" })

export type SmtpBlockedContactsGetParametersSort = "asc" | "desc"

export const SmtpBlockedContactsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "SmtpBlockedContactsGetParametersSort" })

export type SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReasonCode = "unsubscribedViaMA" | "unsubscribedViaEmail" | "adminBlocked" | "unsubscribedViaApi" | "hardBounce" | "contactFlaggedAsSpam"

export const SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReasonCode = Schema.Literals(["unsubscribedViaMA", "unsubscribedViaEmail", "adminBlocked", "unsubscribedViaApi", "hardBounce", "contactFlaggedAsSpam"]).annotate({ "identifier": "SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReasonCode" })

export type SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReason = { readonly "code"?: SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReasonCode, readonly "message"?: string }

export const SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReason = Schema.Struct({ "code": Schema.optionalKey(SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReasonCode), "message": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReason" })

export type SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItems = { readonly "blockedAt": string, readonly "email": string, readonly "reason": SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReason, readonly "senderEmail": string | null }

export const SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItems = Schema.Struct({ "blockedAt": Schema.String, "email": Schema.String.annotate({ "format": "email" }), "reason": SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReason, "senderEmail": Schema.Union([Schema.String, Schema.Null]).annotate({ "format": "email" }) }).annotate({ "identifier": "SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItems" })

export type Transactional_emails_getTransacBlockedContacts_Response_200 = { readonly "contacts"?: globalThis.ReadonlyArray<SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItems>, readonly "count"?: number }

export const Transactional_emails_getTransacBlockedContacts_Response_200 = Schema.Struct({ "contacts": Schema.optionalKey(Schema.Array(SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItems)), "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "Transactional_emails_getTransacBlockedContacts_Response_200" })

export type Transactional_emails_getBlockedDomains_Response_200 = { readonly "domains": globalThis.ReadonlyArray<string> }

export const Transactional_emails_getBlockedDomains_Response_200 = Schema.Struct({ "domains": Schema.Array(Schema.String) }).annotate({ "identifier": "Transactional_emails_getBlockedDomains_Response_200" })

export type Transactional_emails_blockNewDomain_Response_201 = { readonly [x: string]: Schema.Json }

export const Transactional_emails_blockNewDomain_Response_201 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Transactional_emails_blockNewDomain_Response_201" })

export type InboundEventsGetParametersSort = "asc" | "desc"

export const InboundEventsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "InboundEventsGetParametersSort" })

export type InboundEventsGetResponsesContentApplicationJsonSchemaEventsItems = { readonly "date": string, readonly "recipient": string, readonly "sender": string, readonly "uuid": string }

export const InboundEventsGetResponsesContentApplicationJsonSchemaEventsItems = Schema.Struct({ "date": Schema.String.annotate({ "format": "date-time" }), "recipient": Schema.String.annotate({ "format": "email" }), "sender": Schema.String.annotate({ "format": "email" }), "uuid": Schema.String.annotate({ "format": "uuid" }) }).annotate({ "identifier": "InboundEventsGetResponsesContentApplicationJsonSchemaEventsItems" })

export type Inbound_Parsing_getInboundEmailEvents_Response_200 = { readonly "events"?: globalThis.ReadonlyArray<InboundEventsGetResponsesContentApplicationJsonSchemaEventsItems> }

export const Inbound_Parsing_getInboundEmailEvents_Response_200 = Schema.Struct({ "events": Schema.optionalKey(Schema.Array(InboundEventsGetResponsesContentApplicationJsonSchemaEventsItems)) }).annotate({ "identifier": "Inbound_Parsing_getInboundEmailEvents_Response_200" })

export type InboundEventsUuidGetResponsesContentApplicationJsonSchemaAttachmentsItems = { readonly "contentId"?: string, readonly "contentLength"?: number, readonly "contentType"?: string, readonly "name"?: string }

export const InboundEventsUuidGetResponsesContentApplicationJsonSchemaAttachmentsItems = Schema.Struct({ "contentId": Schema.optionalKey(Schema.String), "contentLength": Schema.optionalKey(Schema.Int), "contentType": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "InboundEventsUuidGetResponsesContentApplicationJsonSchemaAttachmentsItems" })

export type InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItemsType = "received" | "processed" | "webhookFailed" | "webhookDelivered"

export const InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItemsType = Schema.Literals(["received", "processed", "webhookFailed", "webhookDelivered"]).annotate({ "identifier": "InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItemsType" })

export type InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItems = { readonly "date"?: string, readonly "type"?: InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItemsType }

export const InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItems = Schema.Struct({ "date": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "type": Schema.optionalKey(InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItemsType) }).annotate({ "identifier": "InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItems" })

export type Inbound_Parsing_getInboundEmailEventsByUuid_Response_200 = { readonly "attachments"?: globalThis.ReadonlyArray<InboundEventsUuidGetResponsesContentApplicationJsonSchemaAttachmentsItems>, readonly "deliveredAt"?: string | null, readonly "logs"?: globalThis.ReadonlyArray<InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItems>, readonly "messageId"?: string, readonly "receivedAt"?: string, readonly "recipient"?: string, readonly "sender"?: string, readonly "subject"?: string }

export const Inbound_Parsing_getInboundEmailEventsByUuid_Response_200 = Schema.Struct({ "attachments": Schema.optionalKey(Schema.Array(InboundEventsUuidGetResponsesContentApplicationJsonSchemaAttachmentsItems)), "deliveredAt": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null]).annotate({ "format": "date-time" })), "logs": Schema.optionalKey(Schema.Array(InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItems)), "messageId": Schema.optionalKey(Schema.String), "receivedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "recipient": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "sender": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "subject": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Inbound_Parsing_getInboundEmailEventsByUuid_Response_200" })

export type TransactionalEmailsSendTransacEmailRequestJson = { readonly "attachment"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaAttachmentItems>, readonly "batchId"?: string, readonly "bcc"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaBccItems>, readonly "cc"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaCcItems>, readonly "headers"?: { readonly [x: string]: Schema.Json }, readonly "htmlContent"?: string, readonly "messageVersions"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItems>, readonly "params"?: { readonly [x: string]: Schema.Json }, readonly "replyTo"?: SmtpEmailPostRequestBodyContentApplicationJsonSchemaReplyTo, readonly "scheduledAt"?: string, readonly "sender"?: SmtpEmailPostRequestBodyContentApplicationJsonSchemaSender, readonly "subject"?: string, readonly "tags"?: globalThis.ReadonlyArray<string>, readonly "templateId"?: number, readonly "textContent"?: string, readonly "to"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaToItems> }

export const TransactionalEmailsSendTransacEmailRequestJson = Schema.Struct({ "attachment": Schema.optionalKey(Schema.Array(SmtpEmailPostRequestBodyContentApplicationJsonSchemaAttachmentItems)), "batchId": Schema.optionalKey(Schema.String), "bcc": Schema.optionalKey(Schema.Array(SmtpEmailPostRequestBodyContentApplicationJsonSchemaBccItems)), "cc": Schema.optionalKey(Schema.Array(SmtpEmailPostRequestBodyContentApplicationJsonSchemaCcItems)), "headers": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "htmlContent": Schema.optionalKey(Schema.String), "messageVersions": Schema.optionalKey(Schema.Array(SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItems)), "params": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "replyTo": Schema.optionalKey(SmtpEmailPostRequestBodyContentApplicationJsonSchemaReplyTo), "scheduledAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "sender": Schema.optionalKey(SmtpEmailPostRequestBodyContentApplicationJsonSchemaSender), "subject": Schema.optionalKey(Schema.String), "tags": Schema.optionalKey(Schema.Array(Schema.String)), "templateId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "textContent": Schema.optionalKey(Schema.String), "to": Schema.optionalKey(Schema.Array(SmtpEmailPostRequestBodyContentApplicationJsonSchemaToItems)) })

export type TransactionalEmailsSendTransacEmail201 = Transactional_emails_sendTransacEmail_Response_201

export const TransactionalEmailsSendTransacEmail201 = Transactional_emails_sendTransacEmail_Response_201

export type TransactionalEmailsGetTransacEmailsListQuery = { readonly "email"?: string, readonly "templateId"?: number, readonly "messageId"?: string, readonly "startDate"?: string, readonly "endDate"?: string, readonly "sort"?: SmtpEmailsGetParametersSort, readonly "limit"?: number, readonly "offset"?: number }

export const TransactionalEmailsGetTransacEmailsListQuery = Schema.Struct({ "email": Schema.optionalKey(Schema.String), "templateId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "messageId": Schema.optionalKey(Schema.String), "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<SmtpEmailsGetParametersSort> => SmtpEmailsGetParametersSort).annotate({ "default": "desc" })), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 500, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(1000).annotate({ "expected": "a value less than or equal to 1000" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) })

export type TransactionalEmailsGetTransacEmailsList200 = Transactional_emails_getTransacEmailsList_Response_200

export const TransactionalEmailsGetTransacEmailsList200 = Transactional_emails_getTransacEmailsList_Response_200

export type TransactionalEmailsGetTransacEmailContentPathParams = { readonly "uuid": string }

export const TransactionalEmailsGetTransacEmailContentPathParams = Schema.Struct({ "uuid": Schema.String })

export type TransactionalEmailsGetTransacEmailContent200 = Transactional_emails_getTransacEmailContent_Response_200

export const TransactionalEmailsGetTransacEmailContent200 = Transactional_emails_getTransacEmailContent_Response_200

export type TransactionalEmailsDeleteScheduledEmailByIdPathParams = { readonly "identifier": string }

export const TransactionalEmailsDeleteScheduledEmailByIdPathParams = Schema.Struct({ "identifier": Schema.String })

export type TransactionalEmailsDeleteScheduledEmailById204 = { readonly [x: string]: Schema.Json }

export const TransactionalEmailsDeleteScheduledEmailById204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type TransactionalEmailsGetScheduledEmailByIdPathParams = { readonly "identifier": string }

export const TransactionalEmailsGetScheduledEmailByIdPathParams = Schema.Struct({ "identifier": Schema.String })

export type TransactionalEmailsGetScheduledEmailByIdQuery = { readonly "startDate"?: string, readonly "endDate"?: string, readonly "sort"?: SmtpEmailStatusIdentifierGetParametersSort, readonly "status"?: SmtpEmailStatusIdentifierGetParametersStatus, readonly "limit"?: number, readonly "offset"?: number }

export const TransactionalEmailsGetScheduledEmailByIdQuery = Schema.Struct({ "startDate": Schema.optionalKey(Schema.String.annotate({ "format": "date" })), "endDate": Schema.optionalKey(Schema.String.annotate({ "format": "date" })), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<SmtpEmailStatusIdentifierGetParametersSort> => SmtpEmailStatusIdentifierGetParametersSort).annotate({ "default": "desc" })), "status": Schema.optionalKey(SmtpEmailStatusIdentifierGetParametersStatus), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 100, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(500).annotate({ "expected": "a value less than or equal to 500" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) })

export type TransactionalEmailsGetScheduledEmailById200 = Transactional_emails_getScheduledEmailById_Response_200

export const TransactionalEmailsGetScheduledEmailById200 = Transactional_emails_getScheduledEmailById_Response_200

export type TransactionalEmailsDeleteHardbouncesRequestJson = { readonly "contactEmail"?: string, readonly "endDate"?: string, readonly "startDate"?: string }

export const TransactionalEmailsDeleteHardbouncesRequestJson = Schema.Struct({ "contactEmail": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "endDate": Schema.optionalKey(Schema.String), "startDate": Schema.optionalKey(Schema.String) })

export type TransactionalEmailsDeleteHardbounces200 = Transactional_emails_deleteHardbounces_Response_200

export const TransactionalEmailsDeleteHardbounces200 = Transactional_emails_deleteHardbounces_Response_200

export type TransactionalEmailsGetSmtpReportQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "startDate"?: string, readonly "endDate"?: string, readonly "days"?: number, readonly "tag"?: string, readonly "sort"?: SmtpStatisticsReportsGetParametersSort }

export const TransactionalEmailsGetSmtpReportQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(30).annotate({ "expected": "a value less than or equal to 30" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "days": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isLessThanOrEqualTo(30).annotate({ "expected": "a value less than or equal to 30" }))), "tag": Schema.optionalKey(Schema.String), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<SmtpStatisticsReportsGetParametersSort> => SmtpStatisticsReportsGetParametersSort).annotate({ "default": "desc" })) })

export type TransactionalEmailsGetSmtpReport200 = Transactional_emails_getSmtpReport_Response_200

export const TransactionalEmailsGetSmtpReport200 = Transactional_emails_getSmtpReport_Response_200

export type TransactionalEmailsGetEmailEventReportQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "startDate"?: string, readonly "endDate"?: string, readonly "days"?: number, readonly "email"?: string, readonly "event"?: SmtpStatisticsEventsGetParametersEvent, readonly "tags"?: string, readonly "messageId"?: string, readonly "templateId"?: number, readonly "sort"?: SmtpStatisticsEventsGetParametersSort }

export const TransactionalEmailsGetEmailEventReportQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 2500, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(5000).annotate({ "expected": "a value less than or equal to 5000" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "days": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isLessThanOrEqualTo(90).annotate({ "expected": "a value less than or equal to 90" }))), "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "event": Schema.optionalKey(SmtpStatisticsEventsGetParametersEvent), "tags": Schema.optionalKey(Schema.String), "messageId": Schema.optionalKey(Schema.String), "templateId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<SmtpStatisticsEventsGetParametersSort> => SmtpStatisticsEventsGetParametersSort).annotate({ "default": "desc" })) })

export type TransactionalEmailsGetEmailEventReport200 = Transactional_emails_getEmailEventReport_Response_200

export const TransactionalEmailsGetEmailEventReport200 = Transactional_emails_getEmailEventReport_Response_200

export type TransactionalEmailsGetAggregatedSmtpReportQuery = { readonly "startDate"?: string, readonly "endDate"?: string, readonly "days"?: number, readonly "tag"?: string }

export const TransactionalEmailsGetAggregatedSmtpReportQuery = Schema.Struct({ "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "days": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isLessThanOrEqualTo(90).annotate({ "expected": "a value less than or equal to 90" }))), "tag": Schema.optionalKey(Schema.String) })

export type TransactionalEmailsGetAggregatedSmtpReport200 = Transactional_emails_getAggregatedSmtpReport_Response_200

export const TransactionalEmailsGetAggregatedSmtpReport200 = Transactional_emails_getAggregatedSmtpReport_Response_200

export type TransactionalEmailsDeleteAnSmtpTransactionalLogPathParams = { readonly "identifier": string }

export const TransactionalEmailsDeleteAnSmtpTransactionalLogPathParams = Schema.Struct({ "identifier": Schema.String })

export type TransactionalEmailsDeleteAnSmtpTransactionalLogQuery = { readonly "from_date"?: string, readonly "to_date"?: string }

export const TransactionalEmailsDeleteAnSmtpTransactionalLogQuery = Schema.Struct({ "from_date": Schema.optionalKey(Schema.String), "to_date": Schema.optionalKey(Schema.String) })

export type TransactionalEmailsDeleteAnSmtpTransactionalLog204 = { readonly [x: string]: Schema.Json }

export const TransactionalEmailsDeleteAnSmtpTransactionalLog204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type TransactionalEmailsGetSmtpTemplatesQuery = { readonly "templateStatus"?: boolean, readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: SmtpTemplatesGetParametersSort, readonly "editorType"?: SmtpTemplatesGetParametersEditorType }

export const TransactionalEmailsGetSmtpTemplatesQuery = Schema.Struct({ "templateStatus": Schema.optionalKey(Schema.Boolean), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(1000).annotate({ "expected": "a value less than or equal to 1000" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<SmtpTemplatesGetParametersSort> => SmtpTemplatesGetParametersSort).annotate({ "default": "desc" })), "editorType": Schema.optionalKey(SmtpTemplatesGetParametersEditorType) })

export type TransactionalEmailsGetSmtpTemplates200 = Transactional_emails_getSmtpTemplates_Response_200

export const TransactionalEmailsGetSmtpTemplates200 = Transactional_emails_getSmtpTemplates_Response_200

export type TransactionalEmailsCreateSmtpTemplateRequestJson = { readonly "attachmentUrl"?: string, readonly "htmlContent"?: string, readonly "htmlUrl"?: string, readonly "isActive"?: boolean, readonly "replyTo"?: string, readonly "sender": SmtpTemplatesPostRequestBodyContentApplicationJsonSchemaSender, readonly "subject": string, readonly "tag"?: string, readonly "templateName": string, readonly "toField"?: string }

export const TransactionalEmailsCreateSmtpTemplateRequestJson = Schema.Struct({ "attachmentUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "htmlContent": Schema.optionalKey(Schema.String), "htmlUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "isActive": Schema.optionalKey(Schema.Boolean), "replyTo": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "sender": SmtpTemplatesPostRequestBodyContentApplicationJsonSchemaSender, "subject": Schema.String, "tag": Schema.optionalKey(Schema.String), "templateName": Schema.String, "toField": Schema.optionalKey(Schema.String) })

export type TransactionalEmailsCreateSmtpTemplate201 = Transactional_emails_createSmtpTemplate_Response_201

export const TransactionalEmailsCreateSmtpTemplate201 = Transactional_emails_createSmtpTemplate_Response_201

export type TransactionalEmailsGetSmtpTemplatePathParams = { readonly "templateId": SmtpTemplatesTemplateIdGetParametersTemplateId }

export const TransactionalEmailsGetSmtpTemplatePathParams = Schema.Struct({ "templateId": SmtpTemplatesTemplateIdGetParametersTemplateId })

export type TransactionalEmailsGetSmtpTemplate200 = GetSmtpTemplateOverview

export const TransactionalEmailsGetSmtpTemplate200 = GetSmtpTemplateOverview

export type TransactionalEmailsUpdateSmtpTemplatePathParams = { readonly "templateId": SmtpTemplatesTemplateIdPutParametersTemplateId }

export const TransactionalEmailsUpdateSmtpTemplatePathParams = Schema.Struct({ "templateId": SmtpTemplatesTemplateIdPutParametersTemplateId })

export type TransactionalEmailsUpdateSmtpTemplateRequestJson = { readonly "attachmentUrl"?: string, readonly "htmlContent"?: string, readonly "htmlUrl"?: string, readonly "isActive"?: boolean, readonly "replyTo"?: string, readonly "sender"?: SmtpTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaSender, readonly "subject"?: string, readonly "tag"?: string, readonly "templateName"?: string, readonly "toField"?: string }

export const TransactionalEmailsUpdateSmtpTemplateRequestJson = Schema.Struct({ "attachmentUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "htmlContent": Schema.optionalKey(Schema.String), "htmlUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "isActive": Schema.optionalKey(Schema.Boolean), "replyTo": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "sender": Schema.optionalKey(SmtpTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaSender), "subject": Schema.optionalKey(Schema.String), "tag": Schema.optionalKey(Schema.String), "templateName": Schema.optionalKey(Schema.String), "toField": Schema.optionalKey(Schema.String) })

export type TransactionalEmailsUpdateSmtpTemplate204 = { readonly [x: string]: Schema.Json }

export const TransactionalEmailsUpdateSmtpTemplate204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type TransactionalEmailsDeleteSmtpTemplatePathParams = { readonly "templateId": number }

export const TransactionalEmailsDeleteSmtpTemplatePathParams = Schema.Struct({ "templateId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type TransactionalEmailsDeleteSmtpTemplate204 = { readonly [x: string]: Schema.Json }

export const TransactionalEmailsDeleteSmtpTemplate204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type TransactionalEmailsSendTestTemplatePathParams = { readonly "templateId": number }

export const TransactionalEmailsSendTestTemplatePathParams = Schema.Struct({ "templateId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type TransactionalEmailsSendTestTemplateRequestJson = SendTestEmail

export const TransactionalEmailsSendTestTemplateRequestJson = SendTestEmail

export type TransactionalEmailsSendTestTemplate204 = { readonly [x: string]: Schema.Json }

export const TransactionalEmailsSendTestTemplate204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type TransactionalEmailsPostPreviewSmtpEmailTemplatesRequestJson = Transactional_emails_postPreviewSmtpEmailTemplates_Request

export const TransactionalEmailsPostPreviewSmtpEmailTemplatesRequestJson = Transactional_emails_postPreviewSmtpEmailTemplates_Request

export type TransactionalEmailsPostPreviewSmtpEmailTemplates200 = Transactional_emails_postPreviewSmtpEmailTemplates_Response_200

export const TransactionalEmailsPostPreviewSmtpEmailTemplates200 = Transactional_emails_postPreviewSmtpEmailTemplates_Response_200

export type EmailEditorCreateTemplateRequestJson = { readonly "name": string, readonly "type"?: SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaType, readonly "subject"?: string, readonly "previewText"?: string, readonly "senderId"?: number, readonly "senderName"?: string, readonly "locale"?: SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaLocale, readonly "newsletterContent"?: { readonly [x: string]: Schema.Json }, readonly "html"?: string, readonly "normalize"?: boolean }

export const EmailEditorCreateTemplateRequestJson = Schema.Struct({ "name": Schema.String, "type": Schema.optionalKey(SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaType), "subject": Schema.optionalKey(Schema.String), "previewText": Schema.optionalKey(Schema.String), "senderId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "senderName": Schema.optionalKey(Schema.String), "locale": Schema.optionalKey(SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaLocale), "newsletterContent": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "html": Schema.optionalKey(Schema.String), "normalize": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })) })

export type EmailEditorCreateTemplate200 = Email_editor_createTemplate_Response_200

export const EmailEditorCreateTemplate200 = Email_editor_createTemplate_Response_200

export type EmailEditorUpdateTemplatePathParams = { readonly "templateId": number }

export const EmailEditorUpdateTemplatePathParams = Schema.Struct({ "templateId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailEditorUpdateTemplateRequestJson = { readonly "name"?: string, readonly "subject"?: string, readonly "previewText"?: string, readonly "senderId"?: number, readonly "senderName"?: string, readonly "locale"?: SmtpTemplateUserTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaLocale, readonly "newsletterContent"?: { readonly [x: string]: Schema.Json }, readonly "html"?: string, readonly "normalize"?: boolean }

export const EmailEditorUpdateTemplateRequestJson = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "subject": Schema.optionalKey(Schema.String), "previewText": Schema.optionalKey(Schema.String), "senderId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "senderName": Schema.optionalKey(Schema.String), "locale": Schema.optionalKey(SmtpTemplateUserTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaLocale), "newsletterContent": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "html": Schema.optionalKey(Schema.String), "normalize": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })) })

export type EmailEditorUpdateTemplate200 = Email_editor_updateTemplate_Response_200

export const EmailEditorUpdateTemplate200 = Email_editor_updateTemplate_Response_200

export type EmailEditorConvertHtmlRequestJson = { readonly "html": string, readonly "normalize"?: boolean, readonly "format"?: SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat, readonly "subject"?: string, readonly "name"?: string }

export const EmailEditorConvertHtmlRequestJson = Schema.Struct({ "html": Schema.String, "normalize": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })), "format": Schema.optionalKey(Schema.suspend((): Schema.Codec<SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat> => SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat).annotate({ "default": "json" })), "subject": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) })

export type EmailEditorConvertHtml200 = Email_editor_convertHtml_Response_200

export const EmailEditorConvertHtml200 = Email_editor_convertHtml_Response_200

export type TransactionalEmailsGetTransacBlockedContactsQuery = { readonly "startDate"?: string, readonly "endDate"?: string, readonly "limit"?: number, readonly "offset"?: number, readonly "senders"?: globalThis.ReadonlyArray<string>, readonly "sort"?: SmtpBlockedContactsGetParametersSort }

export const TransactionalEmailsGetTransacBlockedContactsQuery = Schema.Struct({ "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "senders": Schema.optionalKey(Schema.Array(Schema.String)), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<SmtpBlockedContactsGetParametersSort> => SmtpBlockedContactsGetParametersSort).annotate({ "default": "desc" })) })

export type TransactionalEmailsGetTransacBlockedContacts200 = Transactional_emails_getTransacBlockedContacts_Response_200

export const TransactionalEmailsGetTransacBlockedContacts200 = Transactional_emails_getTransacBlockedContacts_Response_200

export type TransactionalEmailsUnblockOrResubscribeATransactionalContactPathParams = { readonly "email": string }

export const TransactionalEmailsUnblockOrResubscribeATransactionalContactPathParams = Schema.Struct({ "email": Schema.String })

export type TransactionalEmailsUnblockOrResubscribeATransactionalContact204 = { readonly [x: string]: Schema.Json }

export const TransactionalEmailsUnblockOrResubscribeATransactionalContact204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type TransactionalEmailsGetBlockedDomains200 = Transactional_emails_getBlockedDomains_Response_200

export const TransactionalEmailsGetBlockedDomains200 = Transactional_emails_getBlockedDomains_Response_200

export type TransactionalEmailsBlockNewDomainRequestJson = { readonly "domain": string }

export const TransactionalEmailsBlockNewDomainRequestJson = Schema.Struct({ "domain": Schema.String })

export type TransactionalEmailsBlockNewDomain201 = Transactional_emails_blockNewDomain_Response_201

export const TransactionalEmailsBlockNewDomain201 = Transactional_emails_blockNewDomain_Response_201

export type TransactionalEmailsDeleteBlockedDomainPathParams = { readonly "domain": string }

export const TransactionalEmailsDeleteBlockedDomainPathParams = Schema.Struct({ "domain": Schema.String })

export type TransactionalEmailsDeleteBlockedDomain204 = { readonly [x: string]: Schema.Json }

export const TransactionalEmailsDeleteBlockedDomain204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type InboundParsingGetInboundEmailEventsQuery = { readonly "sender"?: string, readonly "startDate"?: string, readonly "endDate"?: string, readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: InboundEventsGetParametersSort }

export const InboundParsingGetInboundEmailEventsQuery = Schema.Struct({ "sender": Schema.optionalKey(Schema.String), "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 100, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(500).annotate({ "expected": "a value less than or equal to 500" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<InboundEventsGetParametersSort> => InboundEventsGetParametersSort).annotate({ "default": "desc" })) })

export type InboundParsingGetInboundEmailEvents200 = Inbound_Parsing_getInboundEmailEvents_Response_200

export const InboundParsingGetInboundEmailEvents200 = Inbound_Parsing_getInboundEmailEvents_Response_200

export type InboundParsingGetInboundEmailEventsByUuidPathParams = { readonly "uuid": string }

export const InboundParsingGetInboundEmailEventsByUuidPathParams = Schema.Struct({ "uuid": Schema.String })

export type InboundParsingGetInboundEmailEventsByUuid200 = Inbound_Parsing_getInboundEmailEventsByUuid_Response_200

export const InboundParsingGetInboundEmailEventsByUuid200 = Inbound_Parsing_getInboundEmailEventsByUuid_Response_200

export type InboundParsingGetInboundEmailAttachmentPathParams = { readonly "downloadToken": string }

export const InboundParsingGetInboundEmailAttachmentPathParams = Schema.Struct({ "downloadToken": Schema.String })

export type InboundParsingGetInboundEmailAttachment200Binary = globalThis.Uint8Array

export const InboundParsingGetInboundEmailAttachment200Binary = Schema.Uint8Array.annotate({ "expected": "Uint8Array" })

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class TransactionalEmailsGroup extends HttpApiGroup.make("transactionalEmails")
  .add(HttpApiEndpoint.post("sendTransacEmail", "/smtp/email", { payload: TransactionalEmailsSendTransacEmailRequestJson, success: TransactionalEmailsSendTransacEmail201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "transactionalEmails.sendTransacEmail")
      .annotate(OpenApi.Summary, "Send a transactional email"), 
    HttpApiEndpoint.get("getTransacEmailsList", "/smtp/emails", { query: TransactionalEmailsGetTransacEmailsListQuery, success: TransactionalEmailsGetTransacEmailsList200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.getTransacEmailsList")
      .annotate(OpenApi.Summary, "Get the list of transactional emails on the basis of allowed filters"), 
    HttpApiEndpoint.get("getTransacEmailContent", "/smtp/emails/:uuid", { params: TransactionalEmailsGetTransacEmailContentPathParams, success: TransactionalEmailsGetTransacEmailContent200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.getTransacEmailContent")
      .annotate(OpenApi.Summary, "Get the personalized content of a sent transactional email"), 
    HttpApiEndpoint.delete("deleteScheduledEmailById", "/smtp/email/:identifier", { params: TransactionalEmailsDeleteScheduledEmailByIdPathParams, success: TransactionalEmailsDeleteScheduledEmailById204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "transactionalEmails.deleteScheduledEmailById")
      .annotate(OpenApi.Summary, "Delete scheduled emails by batchId or messageId"), 
    HttpApiEndpoint.get("getScheduledEmailById", "/smtp/emailStatus/:identifier", { params: TransactionalEmailsGetScheduledEmailByIdPathParams, query: TransactionalEmailsGetScheduledEmailByIdQuery, success: TransactionalEmailsGetScheduledEmailById200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.getScheduledEmailById")
      .annotate(OpenApi.Summary, "Fetch scheduled emails by batchId or messageId"), 
    HttpApiEndpoint.post("deleteHardbounces", "/smtp/deleteHardbounces", { payload: TransactionalEmailsDeleteHardbouncesRequestJson, success: TransactionalEmailsDeleteHardbounces200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.deleteHardbounces")
      .annotate(OpenApi.Summary, "Delete hardbounces"), 
    HttpApiEndpoint.get("getSmtpReport", "/smtp/statistics/reports", { query: TransactionalEmailsGetSmtpReportQuery, success: TransactionalEmailsGetSmtpReport200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.getSmtpReport")
      .annotate(OpenApi.Summary, "Get your transactional email activity aggregated per day"), 
    HttpApiEndpoint.get("getEmailEventReport", "/smtp/statistics/events", { query: TransactionalEmailsGetEmailEventReportQuery, success: TransactionalEmailsGetEmailEventReport200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.getEmailEventReport")
      .annotate(OpenApi.Summary, "Get all your transactional email activity (unaggregated events)"), 
    HttpApiEndpoint.get("getAggregatedSmtpReport", "/smtp/statistics/aggregatedReport", { query: TransactionalEmailsGetAggregatedSmtpReportQuery, success: TransactionalEmailsGetAggregatedSmtpReport200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.getAggregatedSmtpReport")
      .annotate(OpenApi.Summary, "Get your transactional email activity aggregated over a period of time"), 
    HttpApiEndpoint.delete("deleteAnSmtpTransactionalLog", "/smtp/log/:identifier", { params: TransactionalEmailsDeleteAnSmtpTransactionalLogPathParams, query: TransactionalEmailsDeleteAnSmtpTransactionalLogQuery, success: TransactionalEmailsDeleteAnSmtpTransactionalLog204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "transactionalEmails.deleteAnSmtpTransactionalLog")
      .annotate(OpenApi.Summary, "Delete an SMTP transactional log"), 
    HttpApiEndpoint.get("getSmtpTemplates", "/smtp/templates", { query: TransactionalEmailsGetSmtpTemplatesQuery, success: TransactionalEmailsGetSmtpTemplates200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.getSmtpTemplates")
      .annotate(OpenApi.Summary, "Get the list of email templates"), 
    HttpApiEndpoint.post("createSmtpTemplate", "/smtp/templates", { payload: TransactionalEmailsCreateSmtpTemplateRequestJson, success: TransactionalEmailsCreateSmtpTemplate201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "transactionalEmails.createSmtpTemplate")
      .annotate(OpenApi.Summary, "Create an email template"), 
    HttpApiEndpoint.get("getSmtpTemplate", "/smtp/templates/:templateId", { params: TransactionalEmailsGetSmtpTemplatePathParams, success: TransactionalEmailsGetSmtpTemplate200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.getSmtpTemplate")
      .annotate(OpenApi.Summary, "Returns the template information"), 
    HttpApiEndpoint.put("updateSmtpTemplate", "/smtp/templates/:templateId", { params: TransactionalEmailsUpdateSmtpTemplatePathParams, payload: TransactionalEmailsUpdateSmtpTemplateRequestJson, success: TransactionalEmailsUpdateSmtpTemplate204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "transactionalEmails.updateSmtpTemplate")
      .annotate(OpenApi.Summary, "Update an email template"), 
    HttpApiEndpoint.delete("deleteSmtpTemplate", "/smtp/templates/:templateId", { params: TransactionalEmailsDeleteSmtpTemplatePathParams, success: TransactionalEmailsDeleteSmtpTemplate204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "transactionalEmails.deleteSmtpTemplate")
      .annotate(OpenApi.Summary, "Delete an inactive email template"), 
    HttpApiEndpoint.post("sendTestTemplate", "/smtp/templates/:templateId/sendTest", { params: TransactionalEmailsSendTestTemplatePathParams, payload: TransactionalEmailsSendTestTemplateRequestJson, success: TransactionalEmailsSendTestTemplate204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "transactionalEmails.sendTestTemplate")
      .annotate(OpenApi.Summary, "Send a template to your test list"), 
    HttpApiEndpoint.post("postPreviewSmtpEmailTemplates", "/smtp/template/preview", { payload: TransactionalEmailsPostPreviewSmtpEmailTemplatesRequestJson, success: TransactionalEmailsPostPreviewSmtpEmailTemplates200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.postPreviewSmtpEmailTemplates")
      .annotate(OpenApi.Summary, "Generate the rendered preview of transactional template"), 
    HttpApiEndpoint.get("getTransacBlockedContacts", "/smtp/blockedContacts", { query: TransactionalEmailsGetTransacBlockedContactsQuery, success: TransactionalEmailsGetTransacBlockedContacts200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.getTransacBlockedContacts")
      .annotate(OpenApi.Summary, "Get the list of blocked or unsubscribed transactional contacts"), 
    HttpApiEndpoint.delete("unblockOrResubscribeATransactionalContact", "/smtp/blockedContacts/:email", { params: TransactionalEmailsUnblockOrResubscribeATransactionalContactPathParams, success: TransactionalEmailsUnblockOrResubscribeATransactionalContact204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "transactionalEmails.unblockOrResubscribeATransactionalContact")
      .annotate(OpenApi.Summary, "Unblock or resubscribe a transactional contact"), 
    HttpApiEndpoint.get("getBlockedDomains", "/smtp/blockedDomains", { success: TransactionalEmailsGetBlockedDomains200 })
      .annotate(OpenApi.Identifier, "transactionalEmails.getBlockedDomains")
      .annotate(OpenApi.Summary, "Get the list of blocked domains"), 
    HttpApiEndpoint.post("blockNewDomain", "/smtp/blockedDomains", { payload: TransactionalEmailsBlockNewDomainRequestJson, success: TransactionalEmailsBlockNewDomain201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "transactionalEmails.blockNewDomain")
      .annotate(OpenApi.Summary, "Add a new domain to the list of blocked domains"), 
    HttpApiEndpoint.delete("deleteBlockedDomain", "/smtp/blockedDomains/:domain", { params: TransactionalEmailsDeleteBlockedDomainPathParams, success: TransactionalEmailsDeleteBlockedDomain204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "transactionalEmails.deleteBlockedDomain")
      .annotate(OpenApi.Summary, "Unblock an existing domain from the list of blocked domains")) {}

class EmailEditorGroup extends HttpApiGroup.make("emailEditor")
  .add(HttpApiEndpoint.post("createTemplate", "/smtp/template/user-templates", { payload: EmailEditorCreateTemplateRequestJson, success: EmailEditorCreateTemplate200 })
      .annotate(OpenApi.Identifier, "emailEditor.createTemplate")
      .annotate(OpenApi.Summary, "Create a drag-and-drop email template"), 
    HttpApiEndpoint.put("updateTemplate", "/smtp/template/user-templates/:templateId", { params: EmailEditorUpdateTemplatePathParams, payload: EmailEditorUpdateTemplateRequestJson, success: EmailEditorUpdateTemplate200 })
      .annotate(OpenApi.Identifier, "emailEditor.updateTemplate")
      .annotate(OpenApi.Summary, "Update a drag-and-drop email template"), 
    HttpApiEndpoint.post("convertHtml", "/smtp/template/convert-html", { payload: EmailEditorConvertHtmlRequestJson, success: EmailEditorConvertHtml200 })
      .annotate(OpenApi.Identifier, "emailEditor.convertHtml")
      .annotate(OpenApi.Summary, "Convert HTML into a drag-and-drop design")) {}

class InboundParsingGroup extends HttpApiGroup.make("inboundParsing")
  .add(HttpApiEndpoint.get("getInboundEmailEvents", "/inbound/events", { query: InboundParsingGetInboundEmailEventsQuery, success: InboundParsingGetInboundEmailEvents200 })
      .annotate(OpenApi.Identifier, "inboundParsing.getInboundEmailEvents")
      .annotate(OpenApi.Summary, "Get the list of all the events for the received emails."), 
    HttpApiEndpoint.get("getInboundEmailEventsByUuid", "/inbound/events/:uuid", { params: InboundParsingGetInboundEmailEventsByUuidPathParams, success: InboundParsingGetInboundEmailEventsByUuid200 })
      .annotate(OpenApi.Identifier, "inboundParsing.getInboundEmailEventsByUuid")
      .annotate(OpenApi.Summary, "Fetch all events history for one particular received email."), 
    HttpApiEndpoint.get("getInboundEmailAttachment", "/inbound/attachments/:downloadToken", { params: InboundParsingGetInboundEmailAttachmentPathParams, success: InboundParsingGetInboundEmailAttachment200Binary.pipe(HttpApiSchema.asUint8Array()) })
      .annotate(OpenApi.Identifier, "inboundParsing.getInboundEmailAttachment")
      .annotate(OpenApi.Summary, "Retrieve inbound attachment with download token.")) {}

export class EmailApi extends HttpApi.make("EmailApi")
  .annotate(OpenApi.Title, "Email API")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(TransactionalEmailsGroup, EmailEditorGroup, InboundParsingGroup) {}
