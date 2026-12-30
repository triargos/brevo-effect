import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type EmailCampaignsGetParametersType = "classic" | "trigger"

export const EmailCampaignsGetParametersType = Schema.Literals(["classic", "trigger"]).annotate({ "identifier": "EmailCampaignsGetParametersType" })

export type EmailCampaignsGetParametersStatus = "suspended" | "archive" | "sent" | "queued" | "draft" | "inProcess" | "inReview" | "cancelling" | "cancelled"

export const EmailCampaignsGetParametersStatus = Schema.Literals(["suspended", "archive", "sent", "queued", "draft", "inProcess", "inReview", "cancelling", "cancelled"]).annotate({ "identifier": "EmailCampaignsGetParametersStatus" })

export type EmailCampaignsGetParametersStatistics = "globalStats" | "linksStats" | "statsByDomain"

export const EmailCampaignsGetParametersStatistics = Schema.Literals(["globalStats", "linksStats", "statsByDomain"]).annotate({ "identifier": "EmailCampaignsGetParametersStatistics" })

export type EmailCampaignsGetParametersSort = "asc" | "desc"

export const EmailCampaignsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "EmailCampaignsGetParametersSort" })

export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus = "draft" | "sent" | "archive" | "queued" | "suspended" | "in_process" | "in_review" | "cancelling" | "cancelled"

export const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus = Schema.Literals(["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]).annotate({ "identifier": "EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus" })

export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsType = "classic" | "trigger"

export const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsType = Schema.Literals(["classic", "trigger"]).annotate({ "identifier": "EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsType" })

export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDateUnit = "days" | "weeks" | "months"

export const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDateUnit = Schema.Literals(["days", "weeks", "months"]).annotate({ "identifier": "EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDateUnit" })

export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDate = { readonly "duration"?: number, readonly "unit"?: EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDateUnit }

export const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDate = Schema.Struct({ "duration": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "unit": Schema.optionalKey(EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDateUnit) }).annotate({ "identifier": "EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDate" })

export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsSender = { readonly "email"?: string, readonly "id"?: number, readonly "name"?: string }

export const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsSender = Schema.Struct({ "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsSender" })

export type GetCampaignRecipients = { readonly "excludedSegments"?: globalThis.ReadonlyArray<number>, readonly "exclusionLists": globalThis.ReadonlyArray<number>, readonly "lists": globalThis.ReadonlyArray<number>, readonly "segments"?: globalThis.ReadonlyArray<number> }

export const GetCampaignRecipients = Schema.Struct({ "excludedSegments": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "exclusionLists": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "lists": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "segments": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))) }).annotate({ "identifier": "getCampaignRecipients" })

export type GetCampaignStats = { readonly "appleMppOpens": number | null, readonly "clickers": number | null, readonly "complaints": number | null, readonly "deferred"?: number, readonly "delivered": number | null, readonly "estimatedViews"?: number, readonly "hardBounces": number | null, readonly "listId"?: number, readonly "opensRate": string | null, readonly "returnBounce"?: number, readonly "sent": number | null, readonly "softBounces": number | null, readonly "trackableViews": number | null, readonly "trackableViewsRate"?: string, readonly "uniqueClicks": number | null, readonly "uniqueViews": number | null, readonly "unsubscriptions": number | null, readonly "viewed": number | null }

export const GetCampaignStats = Schema.Struct({ "appleMppOpens": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "clickers": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "complaints": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "deferred": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "delivered": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "estimatedViews": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "hardBounces": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "listId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "opensRate": Schema.Union([Schema.String, Schema.Null]), "returnBounce": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sent": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "softBounces": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "trackableViews": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "trackableViewsRate": Schema.optionalKey(Schema.String), "uniqueClicks": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "uniqueViews": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "unsubscriptions": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "viewed": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }) }).annotate({ "identifier": "getCampaignStats" })

export type GetDeviceBrowserStats = { readonly "clickers": number, readonly "uniqueClicks": number, readonly "uniqueViews": number, readonly "viewed": number }

export const GetDeviceBrowserStats = Schema.Struct({ "clickers": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "uniqueClicks": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "uniqueViews": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "viewed": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "getDeviceBrowserStats" })

export type GetExtendedCampaignStatsStatsByDevice = { readonly "desktop"?: { readonly [x: string]: GetDeviceBrowserStats }, readonly "mobile"?: { readonly [x: string]: GetDeviceBrowserStats }, readonly "tablet"?: { readonly [x: string]: GetDeviceBrowserStats }, readonly "unknown"?: { readonly [x: string]: GetDeviceBrowserStats } }

export const GetExtendedCampaignStatsStatsByDevice = Schema.Struct({ "desktop": Schema.optionalKey(Schema.Record(Schema.String, GetDeviceBrowserStats)), "mobile": Schema.optionalKey(Schema.Record(Schema.String, GetDeviceBrowserStats)), "tablet": Schema.optionalKey(Schema.Record(Schema.String, GetDeviceBrowserStats)), "unknown": Schema.optionalKey(Schema.Record(Schema.String, GetDeviceBrowserStats)) }).annotate({ "identifier": "GetExtendedCampaignStatsStatsByDevice" })

export type GetExtendedCampaignStats = { readonly "campaignStats": globalThis.ReadonlyArray<GetCampaignStats>, readonly "globalStats": GetCampaignStats, readonly "linksStats": { readonly [x: string]: number }, readonly "mirrorClick": number, readonly "remaining": number, readonly "statsByBrowser"?: { readonly [x: string]: GetDeviceBrowserStats }, readonly "statsByDevice"?: GetExtendedCampaignStatsStatsByDevice, readonly "statsByDomain"?: { readonly [x: string]: GetCampaignStats } }

export const GetExtendedCampaignStats = Schema.Struct({ "campaignStats": Schema.Array(GetCampaignStats), "globalStats": GetCampaignStats, "linksStats": Schema.Record(Schema.String, Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "mirrorClick": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "remaining": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "statsByBrowser": Schema.optionalKey(Schema.Record(Schema.String, GetDeviceBrowserStats)), "statsByDevice": Schema.optionalKey(GetExtendedCampaignStatsStatsByDevice), "statsByDomain": Schema.optionalKey(Schema.Record(Schema.String, GetCampaignStats)) }).annotate({ "identifier": "getExtendedCampaignStats" })

export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems = { readonly "attachmentFile"?: string, readonly "abTesting"?: boolean, readonly "id": number, readonly "name": string, readonly "previewText"?: string, readonly "scheduledAt"?: string, readonly "sendAtBestTime"?: boolean, readonly "splitRule"?: number, readonly "status": EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus, readonly "subject"?: string, readonly "subjectA"?: string, readonly "subjectB"?: string, readonly "type": EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsType, readonly "winnerCriteria"?: string, readonly "winnerDelay"?: number, readonly "attachmentUrl"?: string, readonly "createdAt": string, readonly "emailExpirationDate"?: EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDate, readonly "footer": string, readonly "header": string, readonly "htmlContent": string, readonly "inlineImageActivation"?: boolean, readonly "mirrorActive"?: boolean, readonly "modifiedAt": string, readonly "recurring"?: boolean, readonly "replyTo": string, readonly "returnBounce"?: number, readonly "sender": EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsSender, readonly "sentDate"?: string, readonly "shareLink"?: string, readonly "tag"?: string, readonly "tags"?: globalThis.ReadonlyArray<string>, readonly "testSent": boolean, readonly "toField"?: string, readonly "utmCampaignValue"?: string, readonly "utmContent"?: string, readonly "utmID"?: number, readonly "utmId"?: string, readonly "utmMedium"?: string, readonly "utmSource"?: string, readonly "utmTerm"?: string, readonly "recipients": GetCampaignRecipients, readonly "statistics": GetExtendedCampaignStats }

export const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems = Schema.Struct({ "attachmentFile": Schema.optionalKey(Schema.String), "abTesting": Schema.optionalKey(Schema.Boolean), "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": Schema.String, "previewText": Schema.optionalKey(Schema.String), "scheduledAt": Schema.optionalKey(Schema.String), "sendAtBestTime": Schema.optionalKey(Schema.Boolean), "splitRule": Schema.optionalKey(Schema.Int), "status": EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus, "subject": Schema.optionalKey(Schema.String), "subjectA": Schema.optionalKey(Schema.String), "subjectB": Schema.optionalKey(Schema.String), "type": EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsType, "winnerCriteria": Schema.optionalKey(Schema.String), "winnerDelay": Schema.optionalKey(Schema.Int), "attachmentUrl": Schema.optionalKey(Schema.String), "createdAt": Schema.String, "emailExpirationDate": Schema.optionalKey(EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDate), "footer": Schema.String, "header": Schema.String, "htmlContent": Schema.String, "inlineImageActivation": Schema.optionalKey(Schema.Boolean), "mirrorActive": Schema.optionalKey(Schema.Boolean), "modifiedAt": Schema.String, "recurring": Schema.optionalKey(Schema.Boolean), "replyTo": Schema.String.annotate({ "format": "email" }), "returnBounce": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sender": EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsSender, "sentDate": Schema.optionalKey(Schema.String), "shareLink": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "tag": Schema.optionalKey(Schema.String), "tags": Schema.optionalKey(Schema.Array(Schema.String)), "testSent": Schema.Boolean, "toField": Schema.optionalKey(Schema.String), "utmCampaignValue": Schema.optionalKey(Schema.String), "utmContent": Schema.optionalKey(Schema.String), "utmID": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "utmId": Schema.optionalKey(Schema.String), "utmMedium": Schema.optionalKey(Schema.String), "utmSource": Schema.optionalKey(Schema.String), "utmTerm": Schema.optionalKey(Schema.String), "recipients": GetCampaignRecipients, "statistics": GetExtendedCampaignStats }).annotate({ "identifier": "EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems" })

export type Email_Campaigns_getEmailCampaigns_Response_200 = { readonly "campaigns"?: globalThis.ReadonlyArray<EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems>, readonly "count"?: number }

export const Email_Campaigns_getEmailCampaigns_Response_200 = Schema.Struct({ "campaigns": Schema.optionalKey(Schema.Array(EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems)), "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "Email_Campaigns_getEmailCampaigns_Response_200" })

export type EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit = "days" | "weeks" | "months"

export const EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit = Schema.Literals(["days", "weeks", "months"]).annotate({ "identifier": "EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit" })

export type EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDate = { readonly "duration"?: number, readonly "unit"?: EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit }

export const EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDate = Schema.Struct({ "duration": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(3600).annotate({ "expected": "a value less than or equal to 3600" }))), "unit": Schema.optionalKey(EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit) }).annotate({ "identifier": "EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDate" })

export type EmailCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients = { readonly "exclusionListIds"?: globalThis.ReadonlyArray<number>, readonly "exclusionSegmentIds"?: globalThis.ReadonlyArray<number>, readonly "listIds"?: globalThis.ReadonlyArray<number>, readonly "segmentIds"?: globalThis.ReadonlyArray<number> }

export const EmailCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients = Schema.Struct({ "exclusionListIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "exclusionSegmentIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "listIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "segmentIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))) }).annotate({ "identifier": "EmailCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients" })

export type EmailCampaignsPostRequestBodyContentApplicationJsonSchemaSender = { readonly "email"?: string, readonly "id"?: number, readonly "name"?: string }

export const EmailCampaignsPostRequestBodyContentApplicationJsonSchemaSender = Schema.Struct({ "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EmailCampaignsPostRequestBodyContentApplicationJsonSchemaSender" })

export type EmailCampaignsPostRequestBodyContentApplicationJsonSchemaWinnerCriteria = "open" | "click"

export const EmailCampaignsPostRequestBodyContentApplicationJsonSchemaWinnerCriteria = Schema.Literals(["open", "click"]).annotate({ "identifier": "EmailCampaignsPostRequestBodyContentApplicationJsonSchemaWinnerCriteria" })

export type Email_Campaigns_createEmailCampaign_Response_201 = { readonly "id": number }

export const Email_Campaigns_createEmailCampaign_Response_201 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Email_Campaigns_createEmailCampaign_Response_201" })

export type EmailCampaignsCampaignIdGetParametersStatistics = "globalStats" | "linksStats" | "statsByDomain" | "statsByDevice" | "statsByBrowser"

export const EmailCampaignsCampaignIdGetParametersStatistics = Schema.Literals(["globalStats", "linksStats", "statsByDomain", "statsByDevice", "statsByBrowser"]).annotate({ "identifier": "EmailCampaignsCampaignIdGetParametersStatistics" })

export type EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus = "draft" | "sent" | "archive" | "queued" | "suspended" | "in_process" | "in_review" | "cancelling" | "cancelled"

export const EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus = Schema.Literals(["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]).annotate({ "identifier": "EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus" })

export type EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaType = "classic" | "trigger"

export const EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaType = Schema.Literals(["classic", "trigger"]).annotate({ "identifier": "EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaType" })

export type EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDateUnit = "days" | "weeks" | "months"

export const EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDateUnit = Schema.Literals(["days", "weeks", "months"]).annotate({ "identifier": "EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDateUnit" })

export type EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDate = { readonly "duration"?: number, readonly "unit"?: EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDateUnit }

export const EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDate = Schema.Struct({ "duration": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "unit": Schema.optionalKey(EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDateUnit) }).annotate({ "identifier": "EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDate" })

export type EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaSender = { readonly "email"?: string, readonly "id"?: number, readonly "name"?: string }

export const EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaSender = Schema.Struct({ "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaSender" })

export type Email_Campaigns_getEmailCampaign_Response_200 = { readonly "attachmentFile"?: string, readonly "abTesting"?: boolean, readonly "id": number, readonly "name": string, readonly "previewText"?: string, readonly "scheduledAt"?: string, readonly "sendAtBestTime"?: boolean, readonly "splitRule"?: number, readonly "status": EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus, readonly "subject"?: string, readonly "subjectA"?: string, readonly "subjectB"?: string, readonly "type": EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaType, readonly "winnerCriteria"?: string, readonly "winnerDelay"?: number, readonly "attachmentUrl"?: string, readonly "createdAt": string, readonly "emailExpirationDate"?: EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDate, readonly "footer": string, readonly "header": string, readonly "htmlContent": string, readonly "inlineImageActivation"?: boolean, readonly "mirrorActive"?: boolean, readonly "modifiedAt": string, readonly "recurring"?: boolean, readonly "replyTo": string, readonly "returnBounce"?: number, readonly "sender": EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaSender, readonly "sentDate"?: string, readonly "shareLink"?: string, readonly "tag"?: string, readonly "tags"?: globalThis.ReadonlyArray<string>, readonly "testSent": boolean, readonly "toField"?: string, readonly "utmCampaignValue"?: string, readonly "utmContent"?: string, readonly "utmID"?: number, readonly "utmId"?: string, readonly "utmMedium"?: string, readonly "utmSource"?: string, readonly "utmTerm"?: string, readonly "recipients": GetCampaignRecipients, readonly "statistics": GetExtendedCampaignStats }

export const Email_Campaigns_getEmailCampaign_Response_200 = Schema.Struct({ "attachmentFile": Schema.optionalKey(Schema.String), "abTesting": Schema.optionalKey(Schema.Boolean), "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": Schema.String, "previewText": Schema.optionalKey(Schema.String), "scheduledAt": Schema.optionalKey(Schema.String), "sendAtBestTime": Schema.optionalKey(Schema.Boolean), "splitRule": Schema.optionalKey(Schema.Int), "status": EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus, "subject": Schema.optionalKey(Schema.String), "subjectA": Schema.optionalKey(Schema.String), "subjectB": Schema.optionalKey(Schema.String), "type": EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaType, "winnerCriteria": Schema.optionalKey(Schema.String), "winnerDelay": Schema.optionalKey(Schema.Int), "attachmentUrl": Schema.optionalKey(Schema.String), "createdAt": Schema.String, "emailExpirationDate": Schema.optionalKey(EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDate), "footer": Schema.String, "header": Schema.String, "htmlContent": Schema.String, "inlineImageActivation": Schema.optionalKey(Schema.Boolean), "mirrorActive": Schema.optionalKey(Schema.Boolean), "modifiedAt": Schema.String, "recurring": Schema.optionalKey(Schema.Boolean), "replyTo": Schema.String.annotate({ "format": "email" }), "returnBounce": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sender": EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaSender, "sentDate": Schema.optionalKey(Schema.String), "shareLink": Schema.optionalKey(Schema.String), "tag": Schema.optionalKey(Schema.String), "tags": Schema.optionalKey(Schema.Array(Schema.String)), "testSent": Schema.Boolean, "toField": Schema.optionalKey(Schema.String), "utmCampaignValue": Schema.optionalKey(Schema.String), "utmContent": Schema.optionalKey(Schema.String), "utmID": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "utmId": Schema.optionalKey(Schema.String), "utmMedium": Schema.optionalKey(Schema.String), "utmSource": Schema.optionalKey(Schema.String), "utmTerm": Schema.optionalKey(Schema.String), "recipients": GetCampaignRecipients, "statistics": GetExtendedCampaignStats }).annotate({ "identifier": "Email_Campaigns_getEmailCampaign_Response_200" })

export type EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit = "days" | "weeks" | "months"

export const EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit = Schema.Literals(["days", "weeks", "months"]).annotate({ "identifier": "EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit" })

export type EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDate = { readonly "duration"?: number, readonly "unit"?: EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit }

export const EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDate = Schema.Struct({ "duration": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(3600).annotate({ "expected": "a value less than or equal to 3600" }))), "unit": Schema.optionalKey(EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit) }).annotate({ "identifier": "EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDate" })

export type EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients = { readonly "exclusionListIds"?: globalThis.ReadonlyArray<number>, readonly "exclusionSegmentIds"?: globalThis.ReadonlyArray<number>, readonly "listIds"?: globalThis.ReadonlyArray<number>, readonly "segmentIds"?: globalThis.ReadonlyArray<number> }

export const EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients = Schema.Struct({ "exclusionListIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "exclusionSegmentIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "listIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "segmentIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))) }).annotate({ "identifier": "EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients" })

export type EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaSender = { readonly "email"?: string, readonly "id"?: number, readonly "name"?: string }

export const EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaSender = Schema.Struct({ "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaSender" })

export type EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaWinnerCriteria = "open" | "click"

export const EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaWinnerCriteria = Schema.Literals(["open", "click"]).annotate({ "identifier": "EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaWinnerCriteria" })

export type SendTestEmail = { readonly "emailTo"?: globalThis.ReadonlyArray<string> }

export const SendTestEmail = Schema.Struct({ "emailTo": Schema.optionalKey(Schema.Array(Schema.String.annotate({ "format": "email" }))) }).annotate({ "identifier": "sendTestEmail" })

export type UpdateCampaignStatusStatus = "suspended" | "archive" | "darchive" | "sent" | "queued" | "replicate" | "replicateTemplate" | "cancel" | "draft"

export const UpdateCampaignStatusStatus = Schema.Literals(["suspended", "archive", "darchive", "sent", "queued", "replicate", "replicateTemplate", "cancel", "draft"]).annotate({ "identifier": "UpdateCampaignStatusStatus" })

export type UpdateCampaignStatus = { readonly "status"?: UpdateCampaignStatusStatus }

export const UpdateCampaignStatus = Schema.Struct({ "status": Schema.optionalKey(UpdateCampaignStatusStatus) }).annotate({ "identifier": "updateCampaignStatus" })

export type Email_Campaigns_getSharedTemplateUrl_Response_200 = { readonly "sharedUrl": string }

export const Email_Campaigns_getSharedTemplateUrl_Response_200 = Schema.Struct({ "sharedUrl": Schema.String.annotate({ "format": "url" }) }).annotate({ "identifier": "Email_Campaigns_getSharedTemplateUrl_Response_200" })

export type EmailCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType = "all" | "nonClickers" | "nonOpeners" | "clickers" | "openers" | "softBounces" | "hardBounces" | "unsubscribed"

export const EmailCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType = Schema.Literals(["all", "nonClickers", "nonOpeners", "clickers", "openers", "softBounces", "hardBounces", "unsubscribed"]).annotate({ "identifier": "EmailCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType" })

export type Email_Campaigns_emailExportRecipients_Response_202 = { readonly "processId": number }

export const Email_Campaigns_emailExportRecipients_Response_202 = Schema.Struct({ "processId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Email_Campaigns_emailExportRecipients_Response_202" })

export type SendReportEmail = { readonly "body": string, readonly "to": globalThis.ReadonlyArray<string> }

export const SendReportEmail = Schema.Struct({ "body": Schema.String, "to": Schema.Array(Schema.String.annotate({ "format": "email" })) }).annotate({ "identifier": "SendReportEmail" })

export type SendReportLanguage = "fr" | "es" | "pt" | "it" | "de" | "en"

export const SendReportLanguage = Schema.Literals(["fr", "es", "pt", "it", "de", "en"]).annotate({ "default": "fr", "identifier": "SendReportLanguage" })

export type SendReport = { readonly "email": SendReportEmail, readonly "language"?: SendReportLanguage }

export const SendReport = Schema.Struct({ "email": SendReportEmail, "language": Schema.optionalKey(Schema.suspend((): Schema.Codec<SendReportLanguage> => SendReportLanguage).annotate({ "default": "fr" })) }).annotate({ "identifier": "sendReport" })

export type AbTestVersionClicksItems = { readonly "clickRate": string, readonly "clicksCount": number, readonly "link": string }

export const AbTestVersionClicksItems = Schema.Struct({ "clickRate": Schema.String, "clicksCount": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "link": Schema.String }).annotate({ "identifier": "AbTestVersionClicksItems" })

export type AbTestVersionClicks = globalThis.ReadonlyArray<AbTestVersionClicksItems>

export const AbTestVersionClicks = Schema.Array(AbTestVersionClicksItems).annotate({ "identifier": "abTestVersionClicks" })

export type EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaClickedLinks = { readonly "Version A": AbTestVersionClicks, readonly "Version B": AbTestVersionClicks }

export const EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaClickedLinks = Schema.Struct({ "Version A": AbTestVersionClicks, "Version B": AbTestVersionClicks }).annotate({ "identifier": "EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaClickedLinks" })

export type AbTestVersionStats = { readonly "Version A": string, readonly "Version B": string }

export const AbTestVersionStats = Schema.Struct({ "Version A": Schema.String, "Version B": Schema.String }).annotate({ "identifier": "abTestVersionStats" })

export type EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaStatistics = { readonly "clicks": AbTestVersionStats, readonly "complaints": AbTestVersionStats, readonly "hardBounces": AbTestVersionStats, readonly "openers": AbTestVersionStats, readonly "softBounces": AbTestVersionStats, readonly "unsubscribed": AbTestVersionStats }

export const EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaStatistics = Schema.Struct({ "clicks": AbTestVersionStats, "complaints": AbTestVersionStats, "hardBounces": AbTestVersionStats, "openers": AbTestVersionStats, "softBounces": AbTestVersionStats, "unsubscribed": AbTestVersionStats }).annotate({ "identifier": "EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaStatistics" })

export type EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningCriteria = "Open" | "Click"

export const EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningCriteria = Schema.Literals(["Open", "Click"]).annotate({ "identifier": "EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningCriteria" })

export type EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningVersion = "notAvailable" | "pending" | "tie" | "A" | "B"

export const EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningVersion = Schema.Literals(["notAvailable", "pending", "tie", "A", "B"]).annotate({ "identifier": "EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningVersion" })

export type Email_Campaigns_getAbTestCampaignResult_Response_200 = { readonly "clickRate"?: string, readonly "clickedLinks"?: EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaClickedLinks, readonly "openRate"?: string, readonly "statistics"?: EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaStatistics, readonly "winningCriteria"?: EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningCriteria, readonly "winningSubjectLine"?: string, readonly "winningVersion"?: EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningVersion, readonly "winningVersionRate"?: string }

export const Email_Campaigns_getAbTestCampaignResult_Response_200 = Schema.Struct({ "clickRate": Schema.optionalKey(Schema.String), "clickedLinks": Schema.optionalKey(EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaClickedLinks), "openRate": Schema.optionalKey(Schema.String), "statistics": Schema.optionalKey(EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaStatistics), "winningCriteria": Schema.optionalKey(EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningCriteria), "winningSubjectLine": Schema.optionalKey(Schema.String), "winningVersion": Schema.optionalKey(EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningVersion), "winningVersionRate": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Email_Campaigns_getAbTestCampaignResult_Response_200" })

export type Email_Campaigns_uploadImageToGallery_Response_201 = { readonly "url"?: string }

export const Email_Campaigns_uploadImageToGallery_Response_201 = Schema.Struct({ "url": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Email_Campaigns_uploadImageToGallery_Response_201" })

export type BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsRole = "paragraph" | "headings"

export const BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsRole = Schema.Literals(["paragraph", "headings"]).annotate({ "identifier": "BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsRole" })

export type BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsType = "standard" | "webfont" | "custom"

export const BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsType = Schema.Literals(["standard", "webfont", "custom"]).annotate({ "identifier": "BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsType" })

export type BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItems = { readonly "name"?: string, readonly "role"?: BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsRole, readonly "type"?: BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsType, readonly "fallback"?: string, readonly "id"?: string }

export const BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItems = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "role": Schema.optionalKey(BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsRole), "type": Schema.optionalKey(BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsType), "fallback": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItems" })

export type BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaLinksItems = { readonly "id"?: string, readonly "name"?: string, readonly "url"?: string, readonly "title"?: string, readonly "thumbnailUrl"?: string }

export const BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaLinksItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String), "url": Schema.optionalKey(Schema.String), "title": Schema.optionalKey(Schema.String), "thumbnailUrl": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaLinksItems" })

export type BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaIconsItems = { readonly "id"?: string, readonly "title"?: string, readonly "thumbnailUrl"?: string }

export const BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaIconsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "title": Schema.optionalKey(Schema.String), "thumbnailUrl": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaIconsItems" })

export type BrandingBrandGetResponsesContentApplicationJsonSchemaBranding = { readonly "name"?: string, readonly "domain"?: string, readonly "description"?: string, readonly "logo"?: string, readonly "colors"?: globalThis.ReadonlyArray<string>, readonly "fonts"?: globalThis.ReadonlyArray<BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItems>, readonly "socialMediaLinks"?: globalThis.ReadonlyArray<BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaLinksItems>, readonly "socialMediaIcons"?: globalThis.ReadonlyArray<BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaIconsItems>, readonly "fetched"?: boolean, readonly "updatedAt"?: string }

export const BrandingBrandGetResponsesContentApplicationJsonSchemaBranding = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "domain": Schema.optionalKey(Schema.String), "description": Schema.optionalKey(Schema.String), "logo": Schema.optionalKey(Schema.String), "colors": Schema.optionalKey(Schema.Array(Schema.String)), "fonts": Schema.optionalKey(Schema.Array(BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItems)), "socialMediaLinks": Schema.optionalKey(Schema.Array(BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaLinksItems)), "socialMediaIcons": Schema.optionalKey(Schema.Array(BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaIconsItems)), "fetched": Schema.optionalKey(Schema.Boolean), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "BrandingBrandGetResponsesContentApplicationJsonSchemaBranding" })

export type Branding_getBrand_Response_200 = { readonly "website"?: string, readonly "branding"?: BrandingBrandGetResponsesContentApplicationJsonSchemaBranding }

export const Branding_getBrand_Response_200 = Schema.Struct({ "website": Schema.optionalKey(Schema.String), "branding": Schema.optionalKey(BrandingBrandGetResponsesContentApplicationJsonSchemaBranding) }).annotate({ "identifier": "Branding_getBrand_Response_200" })

export type BrandingBrandPostRequestBodyContentApplicationJsonSchemaPartialUpdateField = "logo" | "colors" | "socialMediaLinks" | "fonts"

export const BrandingBrandPostRequestBodyContentApplicationJsonSchemaPartialUpdateField = Schema.Literals(["logo", "colors", "socialMediaLinks", "fonts"]).annotate({ "identifier": "BrandingBrandPostRequestBodyContentApplicationJsonSchemaPartialUpdateField" })

export type BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsRole = "paragraph" | "headings"

export const BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsRole = Schema.Literals(["paragraph", "headings"]).annotate({ "identifier": "BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsRole" })

export type BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsType = "standard" | "webfont" | "custom"

export const BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsType = Schema.Literals(["standard", "webfont", "custom"]).annotate({ "identifier": "BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsType" })

export type BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItems = { readonly "name": string, readonly "role": BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsRole, readonly "type": BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsType, readonly "fallback"?: string, readonly "id"?: string }

export const BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItems = Schema.Struct({ "name": Schema.String, "role": BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsRole, "type": BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsType, "fallback": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItems" })

export type BrandingBrandPostRequestBodyContentApplicationJsonSchemaSocialMediaLinksItems = { readonly "id"?: string, readonly "name": string, readonly "url": string }

export const BrandingBrandPostRequestBodyContentApplicationJsonSchemaSocialMediaLinksItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "name": Schema.String, "url": Schema.String }).annotate({ "identifier": "BrandingBrandPostRequestBodyContentApplicationJsonSchemaSocialMediaLinksItems" })

export type Branding_updateBrand_Response_200 = { readonly "message"?: string }

export const Branding_updateBrand_Response_200 = Schema.Struct({ "message": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Branding_updateBrand_Response_200" })

export type BrandingBrandFetchPostResponsesContentApplicationJsonSchemaBranding = { readonly [x: string]: Schema.Json }

export const BrandingBrandFetchPostResponsesContentApplicationJsonSchemaBranding = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "BrandingBrandFetchPostResponsesContentApplicationJsonSchemaBranding" })

export type Branding_fetchBrandFromWebsite_Response_200 = { readonly "domain"?: string, readonly "branding"?: BrandingBrandFetchPostResponsesContentApplicationJsonSchemaBranding }

export const Branding_fetchBrandFromWebsite_Response_200 = Schema.Struct({ "domain": Schema.optionalKey(Schema.String), "branding": Schema.optionalKey(BrandingBrandFetchPostResponsesContentApplicationJsonSchemaBranding) }).annotate({ "identifier": "Branding_fetchBrandFromWebsite_Response_200" })

export type Branding_updateBrandWebsite_Response_200 = { readonly "message"?: string }

export const Branding_updateBrandWebsite_Response_200 = Schema.Struct({ "message": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Branding_updateBrandWebsite_Response_200" })

export type BrandingSocialIconsGetResponsesContentApplicationJsonSchemaSocialMediaIconsItems = { readonly "id"?: string, readonly "title"?: string, readonly "thumbnailUrl"?: string }

export const BrandingSocialIconsGetResponsesContentApplicationJsonSchemaSocialMediaIconsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "title": Schema.optionalKey(Schema.String), "thumbnailUrl": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "BrandingSocialIconsGetResponsesContentApplicationJsonSchemaSocialMediaIconsItems" })

export type Branding_getSocialIcons_Response_200 = { readonly "socialMediaIcons"?: globalThis.ReadonlyArray<BrandingSocialIconsGetResponsesContentApplicationJsonSchemaSocialMediaIconsItems> }

export const Branding_getSocialIcons_Response_200 = Schema.Struct({ "socialMediaIcons": Schema.optionalKey(Schema.Array(BrandingSocialIconsGetResponsesContentApplicationJsonSchemaSocialMediaIconsItems)) }).annotate({ "identifier": "Branding_getSocialIcons_Response_200" })

export type Branding_upsertSocialIcon_Response_200 = { readonly "id"?: string, readonly "title"?: string, readonly "thumbnailUrl"?: string }

export const Branding_upsertSocialIcon_Response_200 = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "title": Schema.optionalKey(Schema.String), "thumbnailUrl": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Branding_upsertSocialIcon_Response_200" })

export type SmsCampaignsGetParametersStatus = "suspended" | "archive" | "sent" | "queued" | "draft" | "inProcess"

export const SmsCampaignsGetParametersStatus = Schema.Literals(["suspended", "archive", "sent", "queued", "draft", "inProcess"]).annotate({ "identifier": "SmsCampaignsGetParametersStatus" })

export type SmsCampaignsGetParametersSort = "asc" | "desc"

export const SmsCampaignsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "SmsCampaignsGetParametersSort" })

export type SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus = "draft" | "sent" | "archive" | "queued" | "suspended" | "inProcess"

export const SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus = Schema.Literals(["draft", "sent", "archive", "queued", "suspended", "inProcess"]).annotate({ "identifier": "SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus" })

export type GetSmsCampaignStats = { readonly "answered": number, readonly "delivered": number, readonly "hardBounces": number, readonly "processing": number, readonly "sent": number, readonly "softBounces": number, readonly "unsubscriptions": number }

export const GetSmsCampaignStats = Schema.Struct({ "answered": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "delivered": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "hardBounces": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "processing": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "sent": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "softBounces": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "unsubscriptions": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "getSmsCampaignStats" })

export type SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems = { readonly "content": string, readonly "createdAt": string, readonly "id": number, readonly "modifiedAt": string, readonly "name": string, readonly "organisationPrefix"?: string, readonly "scheduledAt"?: string, readonly "sender": string, readonly "sentDate"?: string, readonly "status": SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus, readonly "unsubscribeInstruction"?: string, readonly "recipients": GetCampaignRecipients, readonly "statistics": GetSmsCampaignStats }

export const SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems = Schema.Struct({ "content": Schema.String, "createdAt": Schema.String, "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "modifiedAt": Schema.String, "name": Schema.String, "organisationPrefix": Schema.optionalKey(Schema.String), "scheduledAt": Schema.optionalKey(Schema.String), "sender": Schema.String, "sentDate": Schema.optionalKey(Schema.String), "status": SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus, "unsubscribeInstruction": Schema.optionalKey(Schema.String), "recipients": GetCampaignRecipients, "statistics": GetSmsCampaignStats }).annotate({ "identifier": "SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems" })

export type SMS_Campaigns_getSmsCampaigns_Response_200 = { readonly "campaigns"?: globalThis.ReadonlyArray<SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems>, readonly "count"?: number }

export const SMS_Campaigns_getSmsCampaigns_Response_200 = Schema.Struct({ "campaigns": Schema.optionalKey(Schema.Array(SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems)), "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "SMS_Campaigns_getSmsCampaigns_Response_200" })

export type SmsCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients = { readonly "exclusionListIds"?: globalThis.ReadonlyArray<number>, readonly "listIds": globalThis.ReadonlyArray<number> }

export const SmsCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients = Schema.Struct({ "exclusionListIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "listIds": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "SmsCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients" })

export type SMS_Campaigns_createSmsCampaign_Response_201 = { readonly "id": number }

export const SMS_Campaigns_createSmsCampaign_Response_201 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "SMS_Campaigns_createSmsCampaign_Response_201" })

export type SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus = "draft" | "sent" | "archive" | "queued" | "suspended" | "inProcess"

export const SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus = Schema.Literals(["draft", "sent", "archive", "queued", "suspended", "inProcess"]).annotate({ "identifier": "SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus" })

export type SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsExclusionListsItems = { readonly "id"?: number, readonly "name"?: string }

export const SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsExclusionListsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsExclusionListsItems" })

export type SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsListsItems = { readonly "id"?: number, readonly "name"?: string }

export const SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsListsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsListsItems" })

export type SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients = { readonly "exclusionLists"?: globalThis.ReadonlyArray<SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsExclusionListsItems>, readonly "lists"?: globalThis.ReadonlyArray<SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsListsItems> }

export const SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients = Schema.Struct({ "exclusionLists": Schema.optionalKey(Schema.Array(SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsExclusionListsItems)), "lists": Schema.optionalKey(Schema.Array(SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsListsItems)) }).annotate({ "identifier": "SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients" })

export type SMS_Campaigns_getSmsCampaign_Response_200 = { readonly "content": string, readonly "createdAt": string, readonly "id": number, readonly "modifiedAt": string, readonly "name": string, readonly "organisationPrefix"?: string, readonly "scheduledAt"?: string, readonly "sender": string, readonly "sentDate"?: string, readonly "status": SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus, readonly "unsubscribeInstruction"?: string, readonly "recipients": SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients, readonly "statistics": GetSmsCampaignStats, readonly "tags"?: globalThis.ReadonlyArray<string> }

export const SMS_Campaigns_getSmsCampaign_Response_200 = Schema.Struct({ "content": Schema.String, "createdAt": Schema.String, "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "modifiedAt": Schema.String, "name": Schema.String, "organisationPrefix": Schema.optionalKey(Schema.String), "scheduledAt": Schema.optionalKey(Schema.String), "sender": Schema.String, "sentDate": Schema.optionalKey(Schema.String), "status": SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus, "unsubscribeInstruction": Schema.optionalKey(Schema.String), "recipients": SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients, "statistics": GetSmsCampaignStats, "tags": Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({ "identifier": "SMS_Campaigns_getSmsCampaign_Response_200" })

export type SmsCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients = { readonly "exclusionListIds"?: globalThis.ReadonlyArray<number>, readonly "listIds": globalThis.ReadonlyArray<number> }

export const SmsCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients = Schema.Struct({ "exclusionListIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "listIds": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "SmsCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients" })

export type SmsCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType = "all" | "delivered" | "answered" | "softBounces" | "hardBounces" | "unsubscribed"

export const SmsCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType = Schema.Literals(["all", "delivered", "answered", "softBounces", "hardBounces", "unsubscribed"]).annotate({ "identifier": "SmsCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType" })

export type SMS_Campaigns_requestSmsRecipientExport_Response_202 = { readonly "processId": number }

export const SMS_Campaigns_requestSmsRecipientExport_Response_202 = Schema.Struct({ "processId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "SMS_Campaigns_requestSmsRecipientExport_Response_202" })

export type WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaCampaignStatus = "draft" | "scheduled" | "pending" | "approved" | "running" | "suspended" | "rejected" | "sent"

export const WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaCampaignStatus = Schema.Literals(["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]).annotate({ "identifier": "WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaCampaignStatus" })

export type WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients = { readonly "excludedLists"?: globalThis.ReadonlyArray<number>, readonly "includedLists"?: globalThis.ReadonlyArray<number>, readonly "segments"?: globalThis.ReadonlyArray<number>, readonly "type"?: string }

export const WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients = Schema.Struct({ "excludedLists": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "includedLists": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "segments": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "type": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients" })

export type WhatsappCampStats = { readonly "delivered": number, readonly "notSent": number, readonly "read": number, readonly "sent": number, readonly "unsubscribe": number }

export const WhatsappCampStats = Schema.Struct({ "delivered": Schema.Int, "notSent": Schema.Int, "read": Schema.Int, "sent": Schema.Int, "unsubscribe": Schema.Int }).annotate({ "identifier": "WhatsappCampStats" })

export type VariablesItems = { readonly "datatype"?: string, readonly "default"?: string, readonly "name"?: string }

export const VariablesItems = Schema.Struct({ "datatype": Schema.optionalKey(Schema.String), "default": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "variablesItems" })

export type WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplateComponentsItems = { readonly "text"?: string, readonly "type"?: string }

export const WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplateComponentsItems = Schema.Struct({ "text": Schema.optionalKey(Schema.String), "type": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplateComponentsItems" })

export type WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplate = { readonly "body_variables"?: globalThis.ReadonlyArray<VariablesItems>, readonly "button_type"?: string, readonly "category"?: string, readonly "components"?: globalThis.ReadonlyArray<WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplateComponentsItems>, readonly "contains_button"?: boolean, readonly "display_header"?: boolean, readonly "header_type"?: string, readonly "header_variables"?: globalThis.ReadonlyArray<VariablesItems>, readonly "hide_footer"?: boolean, readonly "language"?: string, readonly "name"?: string }

export const WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplate = Schema.Struct({ "body_variables": Schema.optionalKey(Schema.Array(VariablesItems)), "button_type": Schema.optionalKey(Schema.String), "category": Schema.optionalKey(Schema.String), "components": Schema.optionalKey(Schema.Array(WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplateComponentsItems)), "contains_button": Schema.optionalKey(Schema.Boolean), "display_header": Schema.optionalKey(Schema.Boolean), "header_type": Schema.optionalKey(Schema.String), "header_variables": Schema.optionalKey(Schema.Array(VariablesItems)), "hide_footer": Schema.optionalKey(Schema.Boolean), "language": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplate" })

export type WhatsApp_Campaigns_getWhatsAppCampaign_Response_200 = { readonly "campaignName": string, readonly "campaignStatus": WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaCampaignStatus, readonly "createdAt": string, readonly "id": number, readonly "modifiedAt": string, readonly "scheduledAt"?: string, readonly "recipients": WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients, readonly "senderNumber": string, readonly "stats"?: WhatsappCampStats, readonly "template": WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplate }

export const WhatsApp_Campaigns_getWhatsAppCampaign_Response_200 = Schema.Struct({ "campaignName": Schema.String, "campaignStatus": WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaCampaignStatus, "createdAt": Schema.String, "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "modifiedAt": Schema.String, "scheduledAt": Schema.optionalKey(Schema.String), "recipients": WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients, "senderNumber": Schema.String, "stats": Schema.optionalKey(WhatsappCampStats), "template": WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplate }).annotate({ "identifier": "WhatsApp_Campaigns_getWhatsAppCampaign_Response_200" })

export type WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus = "scheduled" | "suspended"

export const WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus = Schema.Literals(["scheduled", "suspended"]).annotate({ "default": "scheduled", "identifier": "WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus" })

export type WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients = { readonly "excludedListIds"?: globalThis.ReadonlyArray<number>, readonly "listIds"?: globalThis.ReadonlyArray<number>, readonly "segments"?: globalThis.ReadonlyArray<number> }

export const WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients = Schema.Struct({ "excludedListIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "listIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "segments": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))) }).annotate({ "identifier": "WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients" })

export type WhatsappCampaignsTemplateListGetParametersSort = "asc" | "desc"

export const WhatsappCampaignsTemplateListGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "WhatsappCampaignsTemplateListGetParametersSort" })

export type WhatsappCampaignsTemplateListGetParametersSource = "Automation" | "Conversations"

export const WhatsappCampaignsTemplateListGetParametersSource = Schema.Literals(["Automation", "Conversations"]).annotate({ "identifier": "WhatsappCampaignsTemplateListGetParametersSource" })

export type WhatsappCampaignsTemplateListGetResponsesContentApplicationJsonSchemaTemplatesItems = { readonly "category": string, readonly "createdAt": string, readonly "errorReason"?: string, readonly "id": number, readonly "language": string, readonly "modifiedAt": string, readonly "name": string, readonly "status": string, readonly "type": string }

export const WhatsappCampaignsTemplateListGetResponsesContentApplicationJsonSchemaTemplatesItems = Schema.Struct({ "category": Schema.String, "createdAt": Schema.String, "errorReason": Schema.optionalKey(Schema.String), "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "language": Schema.String, "modifiedAt": Schema.String, "name": Schema.String, "status": Schema.String, "type": Schema.String }).annotate({ "identifier": "WhatsappCampaignsTemplateListGetResponsesContentApplicationJsonSchemaTemplatesItems" })

export type WhatsApp_Campaigns_getWhatsAppTemplates_Response_200 = { readonly "count"?: number, readonly "templates"?: globalThis.ReadonlyArray<WhatsappCampaignsTemplateListGetResponsesContentApplicationJsonSchemaTemplatesItems> }

export const WhatsApp_Campaigns_getWhatsAppTemplates_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "templates": Schema.optionalKey(Schema.Array(WhatsappCampaignsTemplateListGetResponsesContentApplicationJsonSchemaTemplatesItems)) }).annotate({ "identifier": "WhatsApp_Campaigns_getWhatsAppTemplates_Response_200" })

export type WhatsappCampaignsGetParametersSort = "asc" | "desc"

export const WhatsappCampaignsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "WhatsappCampaignsGetParametersSort" })

export type WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsCampaignStatus = "draft" | "scheduled" | "pending" | "approved" | "running" | "suspended" | "rejected" | "sent"

export const WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsCampaignStatus = Schema.Literals(["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]).annotate({ "identifier": "WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsCampaignStatus" })

export type WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems = { readonly "campaignName": string, readonly "campaignStatus": WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsCampaignStatus, readonly "createdAt": string, readonly "errorReason"?: string, readonly "id": number, readonly "invalidatedContacts"?: number, readonly "modifiedAt": string, readonly "readPercentage"?: string, readonly "scheduledAt": string, readonly "stats"?: WhatsappCampStats, readonly "templateId": string }

export const WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems = Schema.Struct({ "campaignName": Schema.String, "campaignStatus": WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsCampaignStatus, "createdAt": Schema.String, "errorReason": Schema.optionalKey(Schema.String), "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "invalidatedContacts": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "modifiedAt": Schema.String, "readPercentage": Schema.optionalKey(Schema.String), "scheduledAt": Schema.String, "stats": Schema.optionalKey(WhatsappCampStats), "templateId": Schema.String }).annotate({ "identifier": "WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems" })

export type WhatsApp_Campaigns_getWhatsAppCampaigns_Response_200 = { readonly "campaigns"?: globalThis.ReadonlyArray<WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems>, readonly "count"?: number }

export const WhatsApp_Campaigns_getWhatsAppCampaigns_Response_200 = Schema.Struct({ "campaigns": Schema.optionalKey(Schema.Array(WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems)), "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "WhatsApp_Campaigns_getWhatsAppCampaigns_Response_200" })

export type WhatsappCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients = { readonly "excludedListIds"?: globalThis.ReadonlyArray<number>, readonly "listIds"?: globalThis.ReadonlyArray<number>, readonly "segments"?: globalThis.ReadonlyArray<number> }

export const WhatsappCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients = Schema.Struct({ "excludedListIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "listIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "segments": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))) }).annotate({ "identifier": "WhatsappCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients" })

export type WhatsApp_Campaigns_createWhatsAppCampaign_Response_201 = { readonly "id": number }

export const WhatsApp_Campaigns_createWhatsAppCampaign_Response_201 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "WhatsApp_Campaigns_createWhatsAppCampaign_Response_201" })

export type WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberNameStatus = "APPROVED" | "PENDING" | "REJECTED"

export const WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberNameStatus = Schema.Literals(["APPROVED", "PENDING", "REJECTED"]).annotate({ "identifier": "WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberNameStatus" })

export type WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberQuality = "GREEN" | "YELLOW" | "RED"

export const WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberQuality = Schema.Literals(["GREEN", "YELLOW", "RED"]).annotate({ "identifier": "WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberQuality" })

export type WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaWhatsappBusinessAccountStatus = "APPROVED" | "PENDING" | "REJECTED"

export const WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaWhatsappBusinessAccountStatus = Schema.Literals(["APPROVED", "PENDING", "REJECTED"]).annotate({ "identifier": "WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaWhatsappBusinessAccountStatus" })

export type WhatsApp_Campaigns_getWhatsAppConfig_Response_200 = { readonly "businessStatus"?: string, readonly "phoneNumberNameStatus"?: WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberNameStatus, readonly "phoneNumberQuality"?: WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberQuality, readonly "sendingLimit"?: string, readonly "whatsappBusinessAccountId"?: string, readonly "whatsappBusinessAccountStatus"?: WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaWhatsappBusinessAccountStatus }

export const WhatsApp_Campaigns_getWhatsAppConfig_Response_200 = Schema.Struct({ "businessStatus": Schema.optionalKey(Schema.String), "phoneNumberNameStatus": Schema.optionalKey(WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberNameStatus), "phoneNumberQuality": Schema.optionalKey(WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberQuality), "sendingLimit": Schema.optionalKey(Schema.String), "whatsappBusinessAccountId": Schema.optionalKey(Schema.String), "whatsappBusinessAccountStatus": Schema.optionalKey(WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaWhatsappBusinessAccountStatus) }).annotate({ "identifier": "WhatsApp_Campaigns_getWhatsAppConfig_Response_200" })

export type WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaCategory = "MARKETING" | "UTILITY"

export const WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaCategory = Schema.Literals(["MARKETING", "UTILITY"]).annotate({ "identifier": "WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaCategory" })

export type WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaSource = "Automation" | "Conversations"

export const WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaSource = Schema.Literals(["Automation", "Conversations"]).annotate({ "identifier": "WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaSource" })

export type WhatsApp_Campaigns_createWhatsAppTemplate_Response_201 = { readonly "id": number }

export const WhatsApp_Campaigns_createWhatsAppTemplate_Response_201 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "WhatsApp_Campaigns_createWhatsAppTemplate_Response_201" })

export type WhatsApp_Campaigns_sendWhatsAppTemplateApproval_Response_200 = { readonly [x: string]: Schema.Json }

export const WhatsApp_Campaigns_sendWhatsAppTemplateApproval_Response_200 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "WhatsApp_Campaigns_sendWhatsAppTemplateApproval_Response_200" })

export type EmailCampaignsGetEmailCampaignsQuery = { readonly "type"?: EmailCampaignsGetParametersType, readonly "status"?: EmailCampaignsGetParametersStatus, readonly "statistics"?: EmailCampaignsGetParametersStatistics, readonly "startDate"?: string, readonly "endDate"?: string, readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: EmailCampaignsGetParametersSort, readonly "excludeHtmlContent"?: boolean, readonly "excludePdfAttachment"?: boolean }

export const EmailCampaignsGetEmailCampaignsQuery = Schema.Struct({ "type": Schema.optionalKey(EmailCampaignsGetParametersType), "status": Schema.optionalKey(EmailCampaignsGetParametersStatus), "statistics": Schema.optionalKey(EmailCampaignsGetParametersStatistics), "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<EmailCampaignsGetParametersSort> => EmailCampaignsGetParametersSort).annotate({ "default": "desc" })), "excludeHtmlContent": Schema.optionalKey(Schema.Boolean), "excludePdfAttachment": Schema.optionalKey(Schema.Boolean) })

export type EmailCampaignsGetEmailCampaigns200 = Email_Campaigns_getEmailCampaigns_Response_200

export const EmailCampaignsGetEmailCampaigns200 = Email_Campaigns_getEmailCampaigns_Response_200

export type EmailCampaignsCreateEmailCampaignRequestJson = { readonly "abTesting"?: boolean, readonly "attachmentUrl"?: string, readonly "emailExpirationDate"?: EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDate, readonly "footer"?: string, readonly "header"?: string, readonly "htmlContent"?: string, readonly "htmlUrl"?: string, readonly "increaseRate"?: number, readonly "initialQuota"?: number, readonly "inlineImageActivation"?: boolean, readonly "ipWarmupEnable"?: boolean, readonly "mirrorActive"?: boolean, readonly "name": string, readonly "params"?: { readonly [x: string]: Schema.Json }, readonly "previewText"?: string, readonly "recipients"?: EmailCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients, readonly "replyTo"?: string, readonly "scheduledAt"?: string, readonly "sendAtBestTime"?: boolean, readonly "sender": EmailCampaignsPostRequestBodyContentApplicationJsonSchemaSender, readonly "splitRule"?: number, readonly "subject"?: string, readonly "subjectA"?: string, readonly "subjectB"?: string, readonly "tag"?: string, readonly "templateId"?: number, readonly "toField"?: string, readonly "unsubscriptionPageId"?: string, readonly "updateFormId"?: string, readonly "utmCampaign"?: string, readonly "utmContent"?: string, readonly "utmId"?: string, readonly "utmMedium"?: string, readonly "utmSource"?: string, readonly "utmTerm"?: string, readonly "winnerCriteria"?: EmailCampaignsPostRequestBodyContentApplicationJsonSchemaWinnerCriteria, readonly "winnerDelay"?: number }

export const EmailCampaignsCreateEmailCampaignRequestJson = Schema.Struct({ "abTesting": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "attachmentUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "emailExpirationDate": Schema.optionalKey(EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDate), "footer": Schema.optionalKey(Schema.String), "header": Schema.optionalKey(Schema.String), "htmlContent": Schema.optionalKey(Schema.String), "htmlUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "increaseRate": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "initialQuota": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "inlineImageActivation": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "ipWarmupEnable": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "mirrorActive": Schema.optionalKey(Schema.Boolean), "name": Schema.String, "params": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "previewText": Schema.optionalKey(Schema.String), "recipients": Schema.optionalKey(EmailCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients), "replyTo": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "scheduledAt": Schema.optionalKey(Schema.String), "sendAtBestTime": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "sender": EmailCampaignsPostRequestBodyContentApplicationJsonSchemaSender, "splitRule": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(50).annotate({ "expected": "a value less than or equal to 50" }))), "subject": Schema.optionalKey(Schema.String), "subjectA": Schema.optionalKey(Schema.String), "subjectB": Schema.optionalKey(Schema.String), "tag": Schema.optionalKey(Schema.String), "templateId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "toField": Schema.optionalKey(Schema.String), "unsubscriptionPageId": Schema.optionalKey(Schema.String), "updateFormId": Schema.optionalKey(Schema.String), "utmCampaign": Schema.optionalKey(Schema.String), "utmContent": Schema.optionalKey(Schema.String), "utmId": Schema.optionalKey(Schema.String), "utmMedium": Schema.optionalKey(Schema.String), "utmSource": Schema.optionalKey(Schema.String), "utmTerm": Schema.optionalKey(Schema.String), "winnerCriteria": Schema.optionalKey(EmailCampaignsPostRequestBodyContentApplicationJsonSchemaWinnerCriteria), "winnerDelay": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(168).annotate({ "expected": "a value less than or equal to 168" }))) })

export type EmailCampaignsCreateEmailCampaign201 = Email_Campaigns_createEmailCampaign_Response_201

export const EmailCampaignsCreateEmailCampaign201 = Email_Campaigns_createEmailCampaign_Response_201

export type EmailCampaignsGetEmailCampaignPathParams = { readonly "campaignId": number }

export const EmailCampaignsGetEmailCampaignPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailCampaignsGetEmailCampaignQuery = { readonly "statistics"?: EmailCampaignsCampaignIdGetParametersStatistics, readonly "excludeHtmlContent"?: boolean }

export const EmailCampaignsGetEmailCampaignQuery = Schema.Struct({ "statistics": Schema.optionalKey(EmailCampaignsCampaignIdGetParametersStatistics), "excludeHtmlContent": Schema.optionalKey(Schema.Boolean) })

export type EmailCampaignsGetEmailCampaign200 = Email_Campaigns_getEmailCampaign_Response_200

export const EmailCampaignsGetEmailCampaign200 = Email_Campaigns_getEmailCampaign_Response_200

export type EmailCampaignsUpdateEmailCampaignPathParams = { readonly "campaignId": number }

export const EmailCampaignsUpdateEmailCampaignPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailCampaignsUpdateEmailCampaignRequestJson = { readonly "abTesting"?: boolean, readonly "attachmentUrl"?: string, readonly "emailExpirationDate"?: EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDate, readonly "footer"?: string, readonly "header"?: string, readonly "htmlContent"?: string, readonly "htmlUrl"?: string, readonly "increaseRate"?: number, readonly "initialQuota"?: number, readonly "inlineImageActivation"?: boolean, readonly "ipWarmupEnable"?: boolean, readonly "mirrorActive"?: boolean, readonly "name"?: string, readonly "params"?: { readonly [x: string]: Schema.Json }, readonly "previewText"?: string, readonly "recipients"?: EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients, readonly "recurring"?: boolean, readonly "replyTo"?: string, readonly "scheduledAt"?: string, readonly "sendAtBestTime"?: boolean, readonly "sender"?: EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaSender, readonly "splitRule"?: number, readonly "subject"?: string, readonly "subjectA"?: string, readonly "subjectB"?: string, readonly "tag"?: string, readonly "toField"?: string, readonly "unsubscriptionPageId"?: string, readonly "updateFormId"?: string, readonly "utmCampaign"?: string, readonly "utmContent"?: string, readonly "utmId"?: string, readonly "utmMedium"?: string, readonly "utmSource"?: string, readonly "utmTerm"?: string, readonly "winnerCriteria"?: EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaWinnerCriteria, readonly "winnerDelay"?: number }

export const EmailCampaignsUpdateEmailCampaignRequestJson = Schema.Struct({ "abTesting": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "attachmentUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "emailExpirationDate": Schema.optionalKey(EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDate), "footer": Schema.optionalKey(Schema.String), "header": Schema.optionalKey(Schema.String), "htmlContent": Schema.optionalKey(Schema.String), "htmlUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "increaseRate": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "initialQuota": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "inlineImageActivation": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "ipWarmupEnable": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "mirrorActive": Schema.optionalKey(Schema.Boolean), "name": Schema.optionalKey(Schema.String), "params": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "previewText": Schema.optionalKey(Schema.String), "recipients": Schema.optionalKey(EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients), "recurring": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "replyTo": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "scheduledAt": Schema.optionalKey(Schema.String), "sendAtBestTime": Schema.optionalKey(Schema.Boolean), "sender": Schema.optionalKey(EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaSender), "splitRule": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(50).annotate({ "expected": "a value less than or equal to 50" }))), "subject": Schema.optionalKey(Schema.String), "subjectA": Schema.optionalKey(Schema.String), "subjectB": Schema.optionalKey(Schema.String), "tag": Schema.optionalKey(Schema.String), "toField": Schema.optionalKey(Schema.String), "unsubscriptionPageId": Schema.optionalKey(Schema.String), "updateFormId": Schema.optionalKey(Schema.String), "utmCampaign": Schema.optionalKey(Schema.String), "utmContent": Schema.optionalKey(Schema.String), "utmId": Schema.optionalKey(Schema.String), "utmMedium": Schema.optionalKey(Schema.String), "utmSource": Schema.optionalKey(Schema.String), "utmTerm": Schema.optionalKey(Schema.String), "winnerCriteria": Schema.optionalKey(EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaWinnerCriteria), "winnerDelay": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(168).annotate({ "expected": "a value less than or equal to 168" }))) })

export type EmailCampaignsUpdateEmailCampaign204 = { readonly [x: string]: Schema.Json }

export const EmailCampaignsUpdateEmailCampaign204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EmailCampaignsDeleteEmailCampaignPathParams = { readonly "campaignId": number }

export const EmailCampaignsDeleteEmailCampaignPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailCampaignsDeleteEmailCampaign204 = { readonly [x: string]: Schema.Json }

export const EmailCampaignsDeleteEmailCampaign204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EmailCampaignsSendEmailCampaignNowPathParams = { readonly "campaignId": number }

export const EmailCampaignsSendEmailCampaignNowPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailCampaignsSendEmailCampaignNow204 = { readonly [x: string]: Schema.Json }

export const EmailCampaignsSendEmailCampaignNow204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EmailCampaignsSendTestEmailPathParams = { readonly "campaignId": number }

export const EmailCampaignsSendTestEmailPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailCampaignsSendTestEmailRequestJson = SendTestEmail

export const EmailCampaignsSendTestEmailRequestJson = SendTestEmail

export type EmailCampaignsSendTestEmail204 = { readonly [x: string]: Schema.Json }

export const EmailCampaignsSendTestEmail204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EmailCampaignsUpdateCampaignStatusPathParams = { readonly "campaignId": number }

export const EmailCampaignsUpdateCampaignStatusPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailCampaignsUpdateCampaignStatusRequestJson = UpdateCampaignStatus

export const EmailCampaignsUpdateCampaignStatusRequestJson = UpdateCampaignStatus

export type EmailCampaignsUpdateCampaignStatus204 = { readonly [x: string]: Schema.Json }

export const EmailCampaignsUpdateCampaignStatus204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EmailCampaignsGetSharedTemplateUrlPathParams = { readonly "campaignId": number }

export const EmailCampaignsGetSharedTemplateUrlPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailCampaignsGetSharedTemplateUrl200 = Email_Campaigns_getSharedTemplateUrl_Response_200

export const EmailCampaignsGetSharedTemplateUrl200 = Email_Campaigns_getSharedTemplateUrl_Response_200

export type EmailCampaignsEmailExportRecipientsPathParams = { readonly "campaignId": number }

export const EmailCampaignsEmailExportRecipientsPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailCampaignsEmailExportRecipientsRequestJson = { readonly "notifyURL"?: string, readonly "recipientsType": EmailCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType }

export const EmailCampaignsEmailExportRecipientsRequestJson = Schema.Struct({ "notifyURL": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "recipientsType": EmailCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType })

export type EmailCampaignsEmailExportRecipients202 = Email_Campaigns_emailExportRecipients_Response_202

export const EmailCampaignsEmailExportRecipients202 = Email_Campaigns_emailExportRecipients_Response_202

export type EmailCampaignsSendReportPathParams = { readonly "campaignId": number }

export const EmailCampaignsSendReportPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailCampaignsSendReportRequestJson = SendReport

export const EmailCampaignsSendReportRequestJson = SendReport

export type EmailCampaignsSendReport204 = { readonly [x: string]: Schema.Json }

export const EmailCampaignsSendReport204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EmailCampaignsGetAbTestCampaignResultPathParams = { readonly "campaignId": number }

export const EmailCampaignsGetAbTestCampaignResultPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type EmailCampaignsGetAbTestCampaignResult200 = Email_Campaigns_getAbTestCampaignResult_Response_200

export const EmailCampaignsGetAbTestCampaignResult200 = Email_Campaigns_getAbTestCampaignResult_Response_200

export type EmailCampaignsUploadImageToGalleryRequestJson = { readonly "imageUrl": string, readonly "name"?: string }

export const EmailCampaignsUploadImageToGalleryRequestJson = Schema.Struct({ "imageUrl": Schema.String, "name": Schema.optionalKey(Schema.String) })

export type EmailCampaignsUploadImageToGallery201 = Email_Campaigns_uploadImageToGallery_Response_201

export const EmailCampaignsUploadImageToGallery201 = Email_Campaigns_uploadImageToGallery_Response_201

export type BrandingGetBrand200 = Branding_getBrand_Response_200

export const BrandingGetBrand200 = Branding_getBrand_Response_200

export type BrandingUpdateBrandRequestJson = { readonly "partialUpdateField"?: BrandingBrandPostRequestBodyContentApplicationJsonSchemaPartialUpdateField, readonly "logo"?: string, readonly "colors"?: globalThis.ReadonlyArray<string>, readonly "fonts"?: globalThis.ReadonlyArray<BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItems>, readonly "socialMediaLinks"?: globalThis.ReadonlyArray<BrandingBrandPostRequestBodyContentApplicationJsonSchemaSocialMediaLinksItems> }

export const BrandingUpdateBrandRequestJson = Schema.Struct({ "partialUpdateField": Schema.optionalKey(BrandingBrandPostRequestBodyContentApplicationJsonSchemaPartialUpdateField), "logo": Schema.optionalKey(Schema.String), "colors": Schema.optionalKey(Schema.Array(Schema.String)), "fonts": Schema.optionalKey(Schema.Array(BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItems)), "socialMediaLinks": Schema.optionalKey(Schema.Array(BrandingBrandPostRequestBodyContentApplicationJsonSchemaSocialMediaLinksItems)) })

export type BrandingUpdateBrand200 = Branding_updateBrand_Response_200

export const BrandingUpdateBrand200 = Branding_updateBrand_Response_200

export type BrandingFetchBrandFromWebsiteRequestJson = { readonly "website": string }

export const BrandingFetchBrandFromWebsiteRequestJson = Schema.Struct({ "website": Schema.String })

export type BrandingFetchBrandFromWebsite200 = Branding_fetchBrandFromWebsite_Response_200

export const BrandingFetchBrandFromWebsite200 = Branding_fetchBrandFromWebsite_Response_200

export type BrandingUpdateBrandWebsiteRequestJson = { readonly "website": string }

export const BrandingUpdateBrandWebsiteRequestJson = Schema.Struct({ "website": Schema.String })

export type BrandingUpdateBrandWebsite200 = Branding_updateBrandWebsite_Response_200

export const BrandingUpdateBrandWebsite200 = Branding_updateBrandWebsite_Response_200

export type BrandingGetSocialIcons200 = Branding_getSocialIcons_Response_200

export const BrandingGetSocialIcons200 = Branding_getSocialIcons_Response_200

export type BrandingUpsertSocialIconRequestJson = { readonly "id"?: string, readonly "title": string, readonly "thumbnailUrl": string }

export const BrandingUpsertSocialIconRequestJson = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "title": Schema.String, "thumbnailUrl": Schema.String })

export type BrandingUpsertSocialIcon200 = Branding_upsertSocialIcon_Response_200

export const BrandingUpsertSocialIcon200 = Branding_upsertSocialIcon_Response_200

export type SmsCampaignsGetSmsCampaignsQuery = { readonly "status"?: SmsCampaignsGetParametersStatus, readonly "startDate"?: string, readonly "endDate"?: string, readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: SmsCampaignsGetParametersSort }

export const SmsCampaignsGetSmsCampaignsQuery = Schema.Struct({ "status": Schema.optionalKey(SmsCampaignsGetParametersStatus), "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 500, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(1000).annotate({ "expected": "a value less than or equal to 1000" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<SmsCampaignsGetParametersSort> => SmsCampaignsGetParametersSort).annotate({ "default": "desc" })) })

export type SmsCampaignsGetSmsCampaigns200 = SMS_Campaigns_getSmsCampaigns_Response_200

export const SmsCampaignsGetSmsCampaigns200 = SMS_Campaigns_getSmsCampaigns_Response_200

export type SmsCampaignsCreateSmsCampaignRequestJson = { readonly "content": string, readonly "name": string, readonly "organisationPrefix"?: string, readonly "recipients"?: SmsCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients, readonly "scheduledAt"?: string, readonly "sender": string, readonly "unicodeEnabled"?: boolean, readonly "unsubscribeInstruction"?: string }

export const SmsCampaignsCreateSmsCampaignRequestJson = Schema.Struct({ "content": Schema.String, "name": Schema.String, "organisationPrefix": Schema.optionalKey(Schema.String), "recipients": Schema.optionalKey(SmsCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients), "scheduledAt": Schema.optionalKey(Schema.String), "sender": Schema.String.check(Schema.isMaxCodePoints(15).annotate({ "expected": "a string with at most 15 code points" })), "unicodeEnabled": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "unsubscribeInstruction": Schema.optionalKey(Schema.String) })

export type SmsCampaignsCreateSmsCampaign201 = SMS_Campaigns_createSmsCampaign_Response_201

export const SmsCampaignsCreateSmsCampaign201 = SMS_Campaigns_createSmsCampaign_Response_201

export type SmsCampaignsGetSmsCampaignPathParams = { readonly "campaignId": number }

export const SmsCampaignsGetSmsCampaignPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SmsCampaignsGetSmsCampaign200 = SMS_Campaigns_getSmsCampaign_Response_200

export const SmsCampaignsGetSmsCampaign200 = SMS_Campaigns_getSmsCampaign_Response_200

export type SmsCampaignsUpdateSmsCampaignPathParams = { readonly "campaignId": number }

export const SmsCampaignsUpdateSmsCampaignPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SmsCampaignsUpdateSmsCampaignRequestJson = { readonly "content"?: string, readonly "name"?: string, readonly "organisationPrefix"?: string, readonly "recipients"?: SmsCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients, readonly "scheduledAt"?: string, readonly "sender"?: string, readonly "unicodeEnabled"?: boolean, readonly "unsubscribeInstruction"?: string }

export const SmsCampaignsUpdateSmsCampaignRequestJson = Schema.Struct({ "content": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String), "organisationPrefix": Schema.optionalKey(Schema.String), "recipients": Schema.optionalKey(SmsCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients), "scheduledAt": Schema.optionalKey(Schema.String), "sender": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(15).annotate({ "expected": "a string with at most 15 code points" }))), "unicodeEnabled": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "unsubscribeInstruction": Schema.optionalKey(Schema.String) })

export type SmsCampaignsUpdateSmsCampaign204 = { readonly [x: string]: Schema.Json }

export const SmsCampaignsUpdateSmsCampaign204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SmsCampaignsDeleteSmsCampaignPathParams = { readonly "campaignId": number }

export const SmsCampaignsDeleteSmsCampaignPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SmsCampaignsDeleteSmsCampaign204 = { readonly [x: string]: Schema.Json }

export const SmsCampaignsDeleteSmsCampaign204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SmsCampaignsSendSmsCampaignNowPathParams = { readonly "campaignId": number }

export const SmsCampaignsSendSmsCampaignNowPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SmsCampaignsSendSmsCampaignNow204 = { readonly [x: string]: Schema.Json }

export const SmsCampaignsSendSmsCampaignNow204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SmsCampaignsUpdateSmsCampaignStatusPathParams = { readonly "campaignId": number }

export const SmsCampaignsUpdateSmsCampaignStatusPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SmsCampaignsUpdateSmsCampaignStatusRequestJson = UpdateCampaignStatus

export const SmsCampaignsUpdateSmsCampaignStatusRequestJson = UpdateCampaignStatus

export type SmsCampaignsUpdateSmsCampaignStatus204 = { readonly [x: string]: Schema.Json }

export const SmsCampaignsUpdateSmsCampaignStatus204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SmsCampaignsSendTestSmsPathParams = { readonly "campaignId": number }

export const SmsCampaignsSendTestSmsPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SmsCampaignsSendTestSmsRequestJson = { readonly "phoneNumber"?: string }

export const SmsCampaignsSendTestSmsRequestJson = Schema.Struct({ "phoneNumber": Schema.optionalKey(Schema.String) })

export type SmsCampaignsSendTestSms204 = { readonly [x: string]: Schema.Json }

export const SmsCampaignsSendTestSms204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SmsCampaignsRequestSmsRecipientExportPathParams = { readonly "campaignId": number }

export const SmsCampaignsRequestSmsRecipientExportPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SmsCampaignsRequestSmsRecipientExportRequestJson = { readonly "notifyURL"?: string, readonly "recipientsType": SmsCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType }

export const SmsCampaignsRequestSmsRecipientExportRequestJson = Schema.Struct({ "notifyURL": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "recipientsType": SmsCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType })

export type SmsCampaignsRequestSmsRecipientExport202 = SMS_Campaigns_requestSmsRecipientExport_Response_202

export const SmsCampaignsRequestSmsRecipientExport202 = SMS_Campaigns_requestSmsRecipientExport_Response_202

export type SmsCampaignsSendSmsReportPathParams = { readonly "campaignId": number }

export const SmsCampaignsSendSmsReportPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SmsCampaignsSendSmsReportRequestJson = SendReport

export const SmsCampaignsSendSmsReportRequestJson = SendReport

export type SmsCampaignsSendSmsReport204 = { readonly [x: string]: Schema.Json }

export const SmsCampaignsSendSmsReport204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type WhatsAppCampaignsGetWhatsAppCampaignPathParams = { readonly "campaignId": number }

export const WhatsAppCampaignsGetWhatsAppCampaignPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type WhatsAppCampaignsGetWhatsAppCampaign200 = WhatsApp_Campaigns_getWhatsAppCampaign_Response_200

export const WhatsAppCampaignsGetWhatsAppCampaign200 = WhatsApp_Campaigns_getWhatsAppCampaign_Response_200

export type WhatsAppCampaignsUpdateWhatsAppCampaignPathParams = { readonly "campaignId": number }

export const WhatsAppCampaignsUpdateWhatsAppCampaignPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type WhatsAppCampaignsUpdateWhatsAppCampaignRequestJson = { readonly "campaignName"?: string, readonly "campaignStatus"?: WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus, readonly "recipients"?: WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients, readonly "rescheduleFor"?: string }

export const WhatsAppCampaignsUpdateWhatsAppCampaignRequestJson = Schema.Struct({ "campaignName": Schema.optionalKey(Schema.String), "campaignStatus": Schema.optionalKey(Schema.suspend((): Schema.Codec<WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus> => WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus).annotate({ "default": "scheduled" })), "recipients": Schema.optionalKey(WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients), "rescheduleFor": Schema.optionalKey(Schema.String) })

export type WhatsAppCampaignsUpdateWhatsAppCampaign204 = { readonly [x: string]: Schema.Json }

export const WhatsAppCampaignsUpdateWhatsAppCampaign204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type WhatsAppCampaignsDeleteWhatsAppCampaignPathParams = { readonly "campaignId": number }

export const WhatsAppCampaignsDeleteWhatsAppCampaignPathParams = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type WhatsAppCampaignsDeleteWhatsAppCampaign204 = { readonly [x: string]: Schema.Json }

export const WhatsAppCampaignsDeleteWhatsAppCampaign204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type WhatsAppCampaignsGetWhatsAppTemplatesQuery = { readonly "startDate"?: string, readonly "endDate"?: string, readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: WhatsappCampaignsTemplateListGetParametersSort, readonly "source"?: WhatsappCampaignsTemplateListGetParametersSource }

export const WhatsAppCampaignsGetWhatsAppTemplatesQuery = Schema.Struct({ "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<WhatsappCampaignsTemplateListGetParametersSort> => WhatsappCampaignsTemplateListGetParametersSort).annotate({ "default": "desc" })), "source": Schema.optionalKey(WhatsappCampaignsTemplateListGetParametersSource) })

export type WhatsAppCampaignsGetWhatsAppTemplates200 = WhatsApp_Campaigns_getWhatsAppTemplates_Response_200

export const WhatsAppCampaignsGetWhatsAppTemplates200 = WhatsApp_Campaigns_getWhatsAppTemplates_Response_200

export type WhatsAppCampaignsGetWhatsAppCampaignsQuery = { readonly "startDate"?: string, readonly "endDate"?: string, readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: WhatsappCampaignsGetParametersSort }

export const WhatsAppCampaignsGetWhatsAppCampaignsQuery = Schema.Struct({ "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<WhatsappCampaignsGetParametersSort> => WhatsappCampaignsGetParametersSort).annotate({ "default": "desc" })) })

export type WhatsAppCampaignsGetWhatsAppCampaigns200 = WhatsApp_Campaigns_getWhatsAppCampaigns_Response_200

export const WhatsAppCampaignsGetWhatsAppCampaigns200 = WhatsApp_Campaigns_getWhatsAppCampaigns_Response_200

export type WhatsAppCampaignsCreateWhatsAppCampaignRequestJson = { readonly "name": string, readonly "recipients": WhatsappCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients, readonly "scheduledAt": string, readonly "templateId": number }

export const WhatsAppCampaignsCreateWhatsAppCampaignRequestJson = Schema.Struct({ "name": Schema.String, "recipients": WhatsappCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients, "scheduledAt": Schema.String, "templateId": Schema.Int })

export type WhatsAppCampaignsCreateWhatsAppCampaign201 = WhatsApp_Campaigns_createWhatsAppCampaign_Response_201

export const WhatsAppCampaignsCreateWhatsAppCampaign201 = WhatsApp_Campaigns_createWhatsAppCampaign_Response_201

export type WhatsAppCampaignsGetWhatsAppConfig200 = WhatsApp_Campaigns_getWhatsAppConfig_Response_200

export const WhatsAppCampaignsGetWhatsAppConfig200 = WhatsApp_Campaigns_getWhatsAppConfig_Response_200

export type WhatsAppCampaignsCreateWhatsAppTemplateRequestJson = { readonly "bodyText": string, readonly "category": WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaCategory, readonly "headerText"?: string, readonly "language": string, readonly "mediaUrl"?: string, readonly "name": string, readonly "source"?: WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaSource }

export const WhatsAppCampaignsCreateWhatsAppTemplateRequestJson = Schema.Struct({ "bodyText": Schema.String, "category": WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaCategory, "headerText": Schema.optionalKey(Schema.String), "language": Schema.String, "mediaUrl": Schema.optionalKey(Schema.String), "name": Schema.String, "source": Schema.optionalKey(WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaSource) })

export type WhatsAppCampaignsCreateWhatsAppTemplate201 = WhatsApp_Campaigns_createWhatsAppTemplate_Response_201

export const WhatsAppCampaignsCreateWhatsAppTemplate201 = WhatsApp_Campaigns_createWhatsAppTemplate_Response_201

export type WhatsAppCampaignsSendWhatsAppTemplateApprovalPathParams = { readonly "templateId": number }

export const WhatsAppCampaignsSendWhatsAppTemplateApprovalPathParams = Schema.Struct({ "templateId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type WhatsAppCampaignsSendWhatsAppTemplateApproval200 = WhatsApp_Campaigns_sendWhatsAppTemplateApproval_Response_200

export const WhatsAppCampaignsSendWhatsAppTemplateApproval200 = WhatsApp_Campaigns_sendWhatsAppTemplateApproval_Response_200

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class EmailCampaignsGroup extends HttpApiGroup.make("emailCampaigns")
  .add(HttpApiEndpoint.get("getEmailCampaigns", "/emailCampaigns", { query: EmailCampaignsGetEmailCampaignsQuery, success: EmailCampaignsGetEmailCampaigns200 })
      .annotate(OpenApi.Identifier, "emailCampaigns.getEmailCampaigns")
      .annotate(OpenApi.Summary, "Return all your created email campaigns"), 
    HttpApiEndpoint.post("createEmailCampaign", "/emailCampaigns", { payload: EmailCampaignsCreateEmailCampaignRequestJson, success: EmailCampaignsCreateEmailCampaign201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "emailCampaigns.createEmailCampaign")
      .annotate(OpenApi.Summary, "Create an email campaign"), 
    HttpApiEndpoint.get("getEmailCampaign", "/emailCampaigns/:campaignId", { params: EmailCampaignsGetEmailCampaignPathParams, query: EmailCampaignsGetEmailCampaignQuery, success: EmailCampaignsGetEmailCampaign200 })
      .annotate(OpenApi.Identifier, "emailCampaigns.getEmailCampaign")
      .annotate(OpenApi.Summary, "Get an email campaign report"), 
    HttpApiEndpoint.put("updateEmailCampaign", "/emailCampaigns/:campaignId", { params: EmailCampaignsUpdateEmailCampaignPathParams, payload: EmailCampaignsUpdateEmailCampaignRequestJson, success: EmailCampaignsUpdateEmailCampaign204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "emailCampaigns.updateEmailCampaign")
      .annotate(OpenApi.Summary, "Update an email campaign"), 
    HttpApiEndpoint.delete("deleteEmailCampaign", "/emailCampaigns/:campaignId", { params: EmailCampaignsDeleteEmailCampaignPathParams, success: EmailCampaignsDeleteEmailCampaign204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "emailCampaigns.deleteEmailCampaign")
      .annotate(OpenApi.Summary, "Delete an email campaign"), 
    HttpApiEndpoint.post("sendEmailCampaignNow", "/emailCampaigns/:campaignId/sendNow", { params: EmailCampaignsSendEmailCampaignNowPathParams, success: EmailCampaignsSendEmailCampaignNow204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "emailCampaigns.sendEmailCampaignNow")
      .annotate(OpenApi.Summary, "Send an email campaign immediately, based on campaignId"), 
    HttpApiEndpoint.post("sendTestEmail", "/emailCampaigns/:campaignId/sendTest", { params: EmailCampaignsSendTestEmailPathParams, payload: EmailCampaignsSendTestEmailRequestJson, success: EmailCampaignsSendTestEmail204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "emailCampaigns.sendTestEmail")
      .annotate(OpenApi.Summary, "Send an email campaign to your test list"), 
    HttpApiEndpoint.put("updateCampaignStatus", "/emailCampaigns/:campaignId/status", { params: EmailCampaignsUpdateCampaignStatusPathParams, payload: EmailCampaignsUpdateCampaignStatusRequestJson, success: EmailCampaignsUpdateCampaignStatus204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "emailCampaigns.updateCampaignStatus")
      .annotate(OpenApi.Summary, "Update an email campaign status"), 
    HttpApiEndpoint.get("getSharedTemplateUrl", "/emailCampaigns/:campaignId/sharedUrl", { params: EmailCampaignsGetSharedTemplateUrlPathParams, success: EmailCampaignsGetSharedTemplateUrl200 })
      .annotate(OpenApi.Identifier, "emailCampaigns.getSharedTemplateUrl")
      .annotate(OpenApi.Summary, "Get a shared template url"), 
    HttpApiEndpoint.post("emailExportRecipients", "/emailCampaigns/:campaignId/exportRecipients", { params: EmailCampaignsEmailExportRecipientsPathParams, payload: EmailCampaignsEmailExportRecipientsRequestJson, success: EmailCampaignsEmailExportRecipients202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "emailCampaigns.emailExportRecipients")
      .annotate(OpenApi.Summary, "Export the recipients of an email campaign"), 
    HttpApiEndpoint.post("sendReport", "/emailCampaigns/:campaignId/sendReport", { params: EmailCampaignsSendReportPathParams, payload: EmailCampaignsSendReportRequestJson, success: EmailCampaignsSendReport204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "emailCampaigns.sendReport")
      .annotate(OpenApi.Summary, "Send the report of a campaign"), 
    HttpApiEndpoint.get("getAbTestCampaignResult", "/emailCampaigns/:campaignId/abTestCampaignResult", { params: EmailCampaignsGetAbTestCampaignResultPathParams, success: EmailCampaignsGetAbTestCampaignResult200 })
      .annotate(OpenApi.Identifier, "emailCampaigns.getAbTestCampaignResult")
      .annotate(OpenApi.Summary, "Get an A/B test email campaign results"), 
    HttpApiEndpoint.post("uploadImageToGallery", "/emailCampaigns/images", { payload: EmailCampaignsUploadImageToGalleryRequestJson, success: EmailCampaignsUploadImageToGallery201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "emailCampaigns.uploadImageToGallery")
      .annotate(OpenApi.Summary, "Upload an image to your account's image gallery")) {}

class BrandingGroup extends HttpApiGroup.make("branding")
  .add(HttpApiEndpoint.get("getBrand", "/branding/brand", { success: BrandingGetBrand200 })
      .annotate(OpenApi.Identifier, "branding.getBrand")
      .annotate(OpenApi.Summary, "Get the brand kit"), 
    HttpApiEndpoint.post("updateBrand", "/branding/brand", { payload: BrandingUpdateBrandRequestJson, success: BrandingUpdateBrand200 })
      .annotate(OpenApi.Identifier, "branding.updateBrand")
      .annotate(OpenApi.Summary, "Update the brand kit"), 
    HttpApiEndpoint.post("fetchBrandFromWebsite", "/branding/brand-fetch", { payload: BrandingFetchBrandFromWebsiteRequestJson, success: BrandingFetchBrandFromWebsite200 })
      .annotate(OpenApi.Identifier, "branding.fetchBrandFromWebsite")
      .annotate(OpenApi.Summary, "Suggest a brand kit from a website"), 
    HttpApiEndpoint.put("updateBrandWebsite", "/branding/account/website", { payload: BrandingUpdateBrandWebsiteRequestJson, success: BrandingUpdateBrandWebsite200 })
      .annotate(OpenApi.Identifier, "branding.updateBrandWebsite")
      .annotate(OpenApi.Summary, "Set the website of the brand kit"), 
    HttpApiEndpoint.get("getSocialIcons", "/branding/social-icons", { success: BrandingGetSocialIcons200 })
      .annotate(OpenApi.Identifier, "branding.getSocialIcons")
      .annotate(OpenApi.Summary, "List custom social icons"), 
    HttpApiEndpoint.post("upsertSocialIcon", "/branding/social-icons", { payload: BrandingUpsertSocialIconRequestJson, success: BrandingUpsertSocialIcon200 })
      .annotate(OpenApi.Identifier, "branding.upsertSocialIcon")
      .annotate(OpenApi.Summary, "Add or update a custom social icon")) {}

class SmsCampaignsGroup extends HttpApiGroup.make("smsCampaigns")
  .add(HttpApiEndpoint.get("getSmsCampaigns", "/smsCampaigns", { query: SmsCampaignsGetSmsCampaignsQuery, success: SmsCampaignsGetSmsCampaigns200 })
      .annotate(OpenApi.Identifier, "smsCampaigns.getSmsCampaigns")
      .annotate(OpenApi.Summary, "Returns the information for all your created SMS campaigns"), 
    HttpApiEndpoint.post("createSmsCampaign", "/smsCampaigns", { payload: SmsCampaignsCreateSmsCampaignRequestJson, success: SmsCampaignsCreateSmsCampaign201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "smsCampaigns.createSmsCampaign")
      .annotate(OpenApi.Summary, "Creates an SMS campaign"), 
    HttpApiEndpoint.get("getSmsCampaign", "/smsCampaigns/:campaignId", { params: SmsCampaignsGetSmsCampaignPathParams, success: SmsCampaignsGetSmsCampaign200 })
      .annotate(OpenApi.Identifier, "smsCampaigns.getSmsCampaign")
      .annotate(OpenApi.Summary, "Get an SMS campaign"), 
    HttpApiEndpoint.put("updateSmsCampaign", "/smsCampaigns/:campaignId", { params: SmsCampaignsUpdateSmsCampaignPathParams, payload: SmsCampaignsUpdateSmsCampaignRequestJson, success: SmsCampaignsUpdateSmsCampaign204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "smsCampaigns.updateSmsCampaign")
      .annotate(OpenApi.Summary, "Update an SMS campaign"), 
    HttpApiEndpoint.delete("deleteSmsCampaign", "/smsCampaigns/:campaignId", { params: SmsCampaignsDeleteSmsCampaignPathParams, success: SmsCampaignsDeleteSmsCampaign204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "smsCampaigns.deleteSmsCampaign")
      .annotate(OpenApi.Summary, "Delete an SMS campaign"), 
    HttpApiEndpoint.post("sendSmsCampaignNow", "/smsCampaigns/:campaignId/sendNow", { params: SmsCampaignsSendSmsCampaignNowPathParams, success: SmsCampaignsSendSmsCampaignNow204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "smsCampaigns.sendSmsCampaignNow")
      .annotate(OpenApi.Summary, "Send your SMS campaign immediately"), 
    HttpApiEndpoint.put("updateSmsCampaignStatus", "/smsCampaigns/:campaignId/status", { params: SmsCampaignsUpdateSmsCampaignStatusPathParams, payload: SmsCampaignsUpdateSmsCampaignStatusRequestJson, success: SmsCampaignsUpdateSmsCampaignStatus204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "smsCampaigns.updateSmsCampaignStatus")
      .annotate(OpenApi.Summary, "Update a campaign's status"), 
    HttpApiEndpoint.post("sendTestSms", "/smsCampaigns/:campaignId/sendTest", { params: SmsCampaignsSendTestSmsPathParams, payload: SmsCampaignsSendTestSmsRequestJson, success: SmsCampaignsSendTestSms204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "smsCampaigns.sendTestSms")
      .annotate(OpenApi.Summary, "Send a test SMS campaign"), 
    HttpApiEndpoint.post("requestSmsRecipientExport", "/smsCampaigns/:campaignId/exportRecipients", { params: SmsCampaignsRequestSmsRecipientExportPathParams, payload: SmsCampaignsRequestSmsRecipientExportRequestJson, success: SmsCampaignsRequestSmsRecipientExport202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "smsCampaigns.requestSmsRecipientExport")
      .annotate(OpenApi.Summary, "Export an SMS campaign's recipients"), 
    HttpApiEndpoint.post("sendSmsReport", "/smsCampaigns/:campaignId/sendReport", { params: SmsCampaignsSendSmsReportPathParams, payload: SmsCampaignsSendSmsReportRequestJson, success: SmsCampaignsSendSmsReport204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "smsCampaigns.sendSmsReport")
      .annotate(OpenApi.Summary, "Send an SMS campaign's report")) {}

class WhatsAppCampaignsGroup extends HttpApiGroup.make("whatsAppCampaigns")
  .add(HttpApiEndpoint.get("getWhatsAppCampaign", "/whatsappCampaigns/:campaignId", { params: WhatsAppCampaignsGetWhatsAppCampaignPathParams, success: WhatsAppCampaignsGetWhatsAppCampaign200 })
      .annotate(OpenApi.Identifier, "whatsAppCampaigns.getWhatsAppCampaign")
      .annotate(OpenApi.Summary, "Get a WhatsApp campaign"), 
    HttpApiEndpoint.put("updateWhatsAppCampaign", "/whatsappCampaigns/:campaignId", { params: WhatsAppCampaignsUpdateWhatsAppCampaignPathParams, payload: WhatsAppCampaignsUpdateWhatsAppCampaignRequestJson, success: WhatsAppCampaignsUpdateWhatsAppCampaign204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "whatsAppCampaigns.updateWhatsAppCampaign")
      .annotate(OpenApi.Summary, "Update a WhatsApp campaign"), 
    HttpApiEndpoint.delete("deleteWhatsAppCampaign", "/whatsappCampaigns/:campaignId", { params: WhatsAppCampaignsDeleteWhatsAppCampaignPathParams, success: WhatsAppCampaignsDeleteWhatsAppCampaign204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "whatsAppCampaigns.deleteWhatsAppCampaign")
      .annotate(OpenApi.Summary, "Delete a WhatsApp campaign"), 
    HttpApiEndpoint.get("getWhatsAppTemplates", "/whatsappCampaigns/template-list", { query: WhatsAppCampaignsGetWhatsAppTemplatesQuery, success: WhatsAppCampaignsGetWhatsAppTemplates200 })
      .annotate(OpenApi.Identifier, "whatsAppCampaigns.getWhatsAppTemplates")
      .annotate(OpenApi.Summary, "Return all your created WhatsApp templates"), 
    HttpApiEndpoint.get("getWhatsAppCampaigns", "/whatsappCampaigns", { query: WhatsAppCampaignsGetWhatsAppCampaignsQuery, success: WhatsAppCampaignsGetWhatsAppCampaigns200 })
      .annotate(OpenApi.Identifier, "whatsAppCampaigns.getWhatsAppCampaigns")
      .annotate(OpenApi.Summary, "Return all your created WhatsApp campaigns"), 
    HttpApiEndpoint.post("createWhatsAppCampaign", "/whatsappCampaigns", { payload: WhatsAppCampaignsCreateWhatsAppCampaignRequestJson, success: WhatsAppCampaignsCreateWhatsAppCampaign201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "whatsAppCampaigns.createWhatsAppCampaign")
      .annotate(OpenApi.Summary, "Create and Send a WhatsApp campaign"), 
    HttpApiEndpoint.get("getWhatsAppConfig", "/whatsappCampaigns/config", { success: WhatsAppCampaignsGetWhatsAppConfig200 })
      .annotate(OpenApi.Identifier, "whatsAppCampaigns.getWhatsAppConfig")
      .annotate(OpenApi.Summary, "Get your WhatsApp API account information"), 
    HttpApiEndpoint.post("createWhatsAppTemplate", "/whatsappCampaigns/template", { payload: WhatsAppCampaignsCreateWhatsAppTemplateRequestJson, success: WhatsAppCampaignsCreateWhatsAppTemplate201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "whatsAppCampaigns.createWhatsAppTemplate")
      .annotate(OpenApi.Summary, "Create a WhatsApp template"), 
    HttpApiEndpoint.post("sendWhatsAppTemplateApproval", "/whatsappCampaigns/template/approval/:templateId", { params: WhatsAppCampaignsSendWhatsAppTemplateApprovalPathParams, success: WhatsAppCampaignsSendWhatsAppTemplateApproval200 })
      .annotate(OpenApi.Identifier, "whatsAppCampaigns.sendWhatsAppTemplateApproval")
      .annotate(OpenApi.Summary, "Send your WhatsApp template for approval")) {}

export class MarketingCampaigns extends HttpApi.make("MarketingCampaigns")
  .annotate(OpenApi.Title, "Marketing Campaigns")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(EmailCampaignsGroup, BrandingGroup, SmsCampaignsGroup, WhatsAppCampaignsGroup) {}
