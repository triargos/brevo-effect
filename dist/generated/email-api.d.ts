import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaAttachmentItems = {
    readonly "content"?: string;
    readonly "name"?: string;
    readonly "url"?: string;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaAttachmentItems: Schema.Struct<{
    readonly content: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaBccItems = {
    readonly "contactPixelTrackingConsent"?: boolean;
    readonly "email": string;
    readonly "name"?: string;
    readonly "removeTrackingPixel"?: boolean;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaBccItems: Schema.Struct<{
    readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
    readonly email: Schema.String;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
}>;
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaCcItems = {
    readonly "contactPixelTrackingConsent"?: boolean;
    readonly "email": string;
    readonly "name"?: string;
    readonly "removeTrackingPixel"?: boolean;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaCcItems: Schema.Struct<{
    readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
    readonly email: Schema.String;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
}>;
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsBccItems = {
    readonly "contactPixelTrackingConsent"?: boolean;
    readonly "email": string;
    readonly "name"?: string;
    readonly "removeTrackingPixel"?: boolean;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsBccItems: Schema.Struct<{
    readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
    readonly email: Schema.String;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
}>;
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsCcItems = {
    readonly "contactPixelTrackingConsent"?: boolean;
    readonly "email": string;
    readonly "name"?: string;
    readonly "removeTrackingPixel"?: boolean;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsCcItems: Schema.Struct<{
    readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
    readonly email: Schema.String;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
}>;
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsReplyTo = {
    readonly "email": string;
    readonly "name"?: string;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsReplyTo: Schema.Struct<{
    readonly email: Schema.String;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsToItems = {
    readonly "contactPixelTrackingConsent"?: boolean;
    readonly "email": string;
    readonly "name"?: string;
    readonly "removeTrackingPixel"?: boolean;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsToItems: Schema.Struct<{
    readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
    readonly email: Schema.String;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
}>;
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItems = {
    readonly "bcc"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsBccItems>;
    readonly "cc"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsCcItems>;
    readonly "htmlContent"?: string;
    readonly "params"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "replyTo"?: SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsReplyTo;
    readonly "subject"?: string;
    readonly "textContent"?: string;
    readonly "to": globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItemsToItems>;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItems: Schema.Struct<{
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly textContent: Schema.optionalKey<Schema.String>;
    readonly to: Schema.$Array<Schema.Struct<{
        readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
    }>>;
}>;
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaReplyTo = {
    readonly "email": string;
    readonly "name"?: string;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaReplyTo: Schema.Struct<{
    readonly email: Schema.String;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaSender = {
    readonly "email"?: string;
    readonly "id"?: number;
    readonly "name"?: string;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaSender: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type SmtpEmailPostRequestBodyContentApplicationJsonSchemaToItems = {
    readonly "contactPixelTrackingConsent"?: boolean;
    readonly "email": string;
    readonly "name"?: string;
    readonly "removeTrackingPixel"?: boolean;
};
export declare const SmtpEmailPostRequestBodyContentApplicationJsonSchemaToItems: Schema.Struct<{
    readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
    readonly email: Schema.String;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
}>;
export type Transactional_emails_sendTransacEmail_Response_201 = {
    readonly "messageId"?: string;
    readonly "messageIds"?: globalThis.ReadonlyArray<string>;
};
export declare const Transactional_emails_sendTransacEmail_Response_201: Schema.Struct<{
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly messageIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type SmtpEmailsGetParametersSort = "asc" | "desc";
export declare const SmtpEmailsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type SmtpEmailsGetResponsesContentApplicationJsonSchemaTransactionalEmailsItems = {
    readonly "date": string;
    readonly "email": string;
    readonly "from"?: string;
    readonly "messageId": string;
    readonly "subject": string;
    readonly "tags"?: globalThis.ReadonlyArray<string>;
    readonly "templateId"?: number;
    readonly "uuid": string;
};
export declare const SmtpEmailsGetResponsesContentApplicationJsonSchemaTransactionalEmailsItems: Schema.Struct<{
    readonly date: Schema.String;
    readonly email: Schema.String;
    readonly from: Schema.optionalKey<Schema.String>;
    readonly messageId: Schema.String;
    readonly subject: Schema.String;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly templateId: Schema.optionalKey<Schema.Number>;
    readonly uuid: Schema.String;
}>;
export type Transactional_emails_getTransacEmailsList_Response_200 = {
    readonly "count"?: number;
    readonly "transactionalEmails"?: globalThis.ReadonlyArray<SmtpEmailsGetResponsesContentApplicationJsonSchemaTransactionalEmailsItems>;
};
export declare const Transactional_emails_getTransacEmailsList_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly transactionalEmails: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.String;
        readonly email: Schema.String;
        readonly from: Schema.optionalKey<Schema.String>;
        readonly messageId: Schema.String;
        readonly subject: Schema.String;
        readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly templateId: Schema.optionalKey<Schema.Number>;
        readonly uuid: Schema.String;
    }>>>;
}>;
export type SmtpEmailsUuidGetResponsesContentApplicationJsonSchemaEventsItems = {
    readonly "name": string;
    readonly "time": string;
};
export declare const SmtpEmailsUuidGetResponsesContentApplicationJsonSchemaEventsItems: Schema.Struct<{
    readonly name: Schema.String;
    readonly time: Schema.String;
}>;
export type Transactional_emails_getTransacEmailContent_Response_200 = {
    readonly "attachmentCount"?: number;
    readonly "body"?: string;
    readonly "date": string;
    readonly "email": string;
    readonly "events": globalThis.ReadonlyArray<SmtpEmailsUuidGetResponsesContentApplicationJsonSchemaEventsItems>;
    readonly "subject": string;
    readonly "templateId"?: number;
};
export declare const Transactional_emails_getTransacEmailContent_Response_200: Schema.Struct<{
    readonly attachmentCount: Schema.optionalKey<Schema.Number>;
    readonly body: Schema.optionalKey<Schema.String>;
    readonly date: Schema.String;
    readonly email: Schema.String;
    readonly events: Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly time: Schema.String;
    }>>;
    readonly subject: Schema.String;
    readonly templateId: Schema.optionalKey<Schema.Number>;
}>;
export type SmtpEmailStatusIdentifierGetParametersSort = "asc" | "desc";
export declare const SmtpEmailStatusIdentifierGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type SmtpEmailStatusIdentifierGetParametersStatus = "processed" | "inProgress" | "queued";
export declare const SmtpEmailStatusIdentifierGetParametersStatus: Schema.Literals<readonly ["processed", "inProgress", "queued"]>;
export type Transactional_emails_getScheduledEmailById_Response_200 = Schema.Json | Schema.Json;
export declare const Transactional_emails_getScheduledEmailById_Response_200: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type Transactional_emails_deleteHardbounces_Response_200 = {
    readonly [x: string]: Schema.Json;
};
export declare const Transactional_emails_deleteHardbounces_Response_200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SmtpStatisticsReportsGetParametersSort = "asc" | "desc";
export declare const SmtpStatisticsReportsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type SmtpStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems = {
    readonly "blocked": number;
    readonly "clicks": number;
    readonly "date": string;
    readonly "delivered": number;
    readonly "hardBounces": number;
    readonly "invalid": number;
    readonly "opens": number;
    readonly "requests": number;
    readonly "softBounces": number;
    readonly "spamReports": number;
    readonly "uniqueClicks": number;
    readonly "uniqueOpens": number;
    readonly "unsubscribed": number;
};
export declare const SmtpStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems: Schema.Struct<{
    readonly blocked: Schema.Number;
    readonly clicks: Schema.Number;
    readonly date: Schema.String;
    readonly delivered: Schema.Number;
    readonly hardBounces: Schema.Number;
    readonly invalid: Schema.Number;
    readonly opens: Schema.Number;
    readonly requests: Schema.Number;
    readonly softBounces: Schema.Number;
    readonly spamReports: Schema.Number;
    readonly uniqueClicks: Schema.Number;
    readonly uniqueOpens: Schema.Number;
    readonly unsubscribed: Schema.Number;
}>;
export type Transactional_emails_getSmtpReport_Response_200 = {
    readonly "reports"?: globalThis.ReadonlyArray<SmtpStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems>;
};
export declare const Transactional_emails_getSmtpReport_Response_200: Schema.Struct<{
    readonly reports: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly blocked: Schema.Number;
        readonly clicks: Schema.Number;
        readonly date: Schema.String;
        readonly delivered: Schema.Number;
        readonly hardBounces: Schema.Number;
        readonly invalid: Schema.Number;
        readonly opens: Schema.Number;
        readonly requests: Schema.Number;
        readonly softBounces: Schema.Number;
        readonly spamReports: Schema.Number;
        readonly uniqueClicks: Schema.Number;
        readonly uniqueOpens: Schema.Number;
        readonly unsubscribed: Schema.Number;
    }>>>;
}>;
export type SmtpStatisticsEventsGetParametersEvent = "bounces" | "hardBounces" | "softBounces" | "delivered" | "spam" | "requests" | "opened" | "clicks" | "invalid" | "deferred" | "blocked" | "unsubscribed" | "error" | "loadedByProxy";
export declare const SmtpStatisticsEventsGetParametersEvent: Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "spam", "requests", "opened", "clicks", "invalid", "deferred", "blocked", "unsubscribed", "error", "loadedByProxy"]>;
export type SmtpStatisticsEventsGetParametersSort = "asc" | "desc";
export declare const SmtpStatisticsEventsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent = "bounces" | "hardBounces" | "softBounces" | "delivered" | "spam" | "requests" | "opened" | "clicks" | "invalid" | "deferred" | "blocked" | "unsubscribed" | "error" | "loadedByProxy";
export declare const SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent: Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "spam", "requests", "opened", "clicks", "invalid", "deferred", "blocked", "unsubscribed", "error", "loadedByProxy"]>;
export type SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems = {
    readonly "date": string;
    readonly "email": string;
    readonly "event": SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent;
    readonly "from"?: string;
    readonly "ip"?: string;
    readonly "link"?: string;
    readonly "messageId": string;
    readonly "reason"?: string;
    readonly "subject"?: string;
    readonly "tag"?: string;
    readonly "templateId"?: number;
};
export declare const SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems: Schema.Struct<{
    readonly date: Schema.String;
    readonly email: Schema.String;
    readonly event: Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "spam", "requests", "opened", "clicks", "invalid", "deferred", "blocked", "unsubscribed", "error", "loadedByProxy"]>;
    readonly from: Schema.optionalKey<Schema.String>;
    readonly ip: Schema.optionalKey<Schema.String>;
    readonly link: Schema.optionalKey<Schema.String>;
    readonly messageId: Schema.String;
    readonly reason: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly templateId: Schema.optionalKey<Schema.Number>;
}>;
export type Transactional_emails_getEmailEventReport_Response_200 = {
    readonly "events"?: globalThis.ReadonlyArray<SmtpStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems>;
};
export declare const Transactional_emails_getEmailEventReport_Response_200: Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.String;
        readonly email: Schema.String;
        readonly event: Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "spam", "requests", "opened", "clicks", "invalid", "deferred", "blocked", "unsubscribed", "error", "loadedByProxy"]>;
        readonly from: Schema.optionalKey<Schema.String>;
        readonly ip: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly messageId: Schema.String;
        readonly reason: Schema.optionalKey<Schema.String>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly tag: Schema.optionalKey<Schema.String>;
        readonly templateId: Schema.optionalKey<Schema.Number>;
    }>>>;
}>;
export type Transactional_emails_getAggregatedSmtpReport_Response_200 = {
    readonly "blocked"?: number;
    readonly "clicks"?: number;
    readonly "delivered"?: number;
    readonly "hardBounces"?: number;
    readonly "invalid"?: number;
    readonly "opens"?: number;
    readonly "range"?: string;
    readonly "requests"?: number;
    readonly "softBounces"?: number;
    readonly "spamReports"?: number;
    readonly "uniqueClicks"?: number;
    readonly "uniqueOpens"?: number;
    readonly "unsubscribed"?: number;
};
export declare const Transactional_emails_getAggregatedSmtpReport_Response_200: Schema.Struct<{
    readonly blocked: Schema.optionalKey<Schema.Number>;
    readonly clicks: Schema.optionalKey<Schema.Number>;
    readonly delivered: Schema.optionalKey<Schema.Number>;
    readonly hardBounces: Schema.optionalKey<Schema.Number>;
    readonly invalid: Schema.optionalKey<Schema.Number>;
    readonly opens: Schema.optionalKey<Schema.Number>;
    readonly range: Schema.optionalKey<Schema.String>;
    readonly requests: Schema.optionalKey<Schema.Number>;
    readonly softBounces: Schema.optionalKey<Schema.Number>;
    readonly spamReports: Schema.optionalKey<Schema.Number>;
    readonly uniqueClicks: Schema.optionalKey<Schema.Number>;
    readonly uniqueOpens: Schema.optionalKey<Schema.Number>;
    readonly unsubscribed: Schema.optionalKey<Schema.Number>;
}>;
export type SmtpTemplatesGetParametersSort = "asc" | "desc";
export declare const SmtpTemplatesGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type SmtpTemplatesGetParametersEditorType = "richTextEditor";
export declare const SmtpTemplatesGetParametersEditorType: Schema.Literal<"richTextEditor">;
export type GetSmtpTemplateOverviewSender = {
    readonly "email"?: string;
    readonly "id"?: string;
    readonly "name"?: string;
};
export declare const GetSmtpTemplateOverviewSender: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type GetSmtpTemplateOverview = {
    readonly "createdAt": string;
    readonly "doiTemplate"?: boolean;
    readonly "htmlContent": string;
    readonly "id": number;
    readonly "isActive": boolean;
    readonly "modifiedAt": string;
    readonly "name": string;
    readonly "replyTo": string;
    readonly "sender": GetSmtpTemplateOverviewSender;
    readonly "subject": string;
    readonly "tag": string;
    readonly "testSent": boolean;
    readonly "toField": string;
    readonly "customTemplateId"?: string;
};
export declare const GetSmtpTemplateOverview: Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly doiTemplate: Schema.optionalKey<Schema.Boolean>;
    readonly htmlContent: Schema.String;
    readonly id: Schema.Number;
    readonly isActive: Schema.Boolean;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly replyTo: Schema.String;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly subject: Schema.String;
    readonly tag: Schema.String;
    readonly testSent: Schema.Boolean;
    readonly toField: Schema.String;
    readonly customTemplateId: Schema.optionalKey<Schema.String>;
}>;
export type Transactional_emails_getSmtpTemplates_Response_200 = {
    readonly "count"?: number;
    readonly "templates"?: globalThis.ReadonlyArray<GetSmtpTemplateOverview>;
};
export declare const Transactional_emails_getSmtpTemplates_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly templates: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.String;
        readonly doiTemplate: Schema.optionalKey<Schema.Boolean>;
        readonly htmlContent: Schema.String;
        readonly id: Schema.Number;
        readonly isActive: Schema.Boolean;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly replyTo: Schema.String;
        readonly sender: Schema.Struct<{
            readonly email: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>;
        readonly subject: Schema.String;
        readonly tag: Schema.String;
        readonly testSent: Schema.Boolean;
        readonly toField: Schema.String;
        readonly customTemplateId: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type SmtpTemplatesPostRequestBodyContentApplicationJsonSchemaSender = {
    readonly "email"?: string;
    readonly "id"?: number;
    readonly "name"?: string;
};
export declare const SmtpTemplatesPostRequestBodyContentApplicationJsonSchemaSender: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type Transactional_emails_createSmtpTemplate_Response_201 = {
    readonly "id": number;
};
export declare const Transactional_emails_createSmtpTemplate_Response_201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type SmtpTemplatesTemplateIdGetParametersTemplateId = number | string;
export declare const SmtpTemplatesTemplateIdGetParametersTemplateId: Schema.Union<readonly [Schema.Number, Schema.String]>;
export type SmtpTemplatesTemplateIdPutParametersTemplateId = number | string;
export declare const SmtpTemplatesTemplateIdPutParametersTemplateId: Schema.Union<readonly [Schema.Number, Schema.String]>;
export type SmtpTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaSender = {
    readonly "email"?: string;
    readonly "id"?: number;
    readonly "name"?: string;
};
export declare const SmtpTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaSender: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type SendTestEmail = {
    readonly "emailTo"?: globalThis.ReadonlyArray<string>;
};
export declare const SendTestEmail: Schema.Struct<{
    readonly emailTo: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type Transactional_emails_postPreviewSmtpEmailTemplates_Request = Schema.Json | Schema.Json;
export declare const Transactional_emails_postPreviewSmtpEmailTemplates_Request: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type Transactional_emails_postPreviewSmtpEmailTemplates_Response_200 = {
    readonly "fromEmail"?: string;
    readonly "fromName"?: string;
    readonly "html"?: string;
    readonly "previewText"?: string;
    readonly "subject"?: string;
    readonly "usedFeedNames"?: globalThis.ReadonlyArray<string>;
};
export declare const Transactional_emails_postPreviewSmtpEmailTemplates_Response_200: Schema.Struct<{
    readonly fromEmail: Schema.optionalKey<Schema.String>;
    readonly fromName: Schema.optionalKey<Schema.String>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly usedFeedNames: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaType = "template" | "automation_template";
export declare const SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaType: Schema.Literals<readonly ["template", "automation_template"]>;
export type SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaLocale = "en" | "fr" | "de" | "it" | "pt";
export declare const SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaLocale: Schema.Literals<readonly ["en", "fr", "de", "it", "pt"]>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaSender = {
    readonly "id"?: number;
    readonly "name"?: string;
    readonly "email"?: string;
};
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaSender: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Int>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems = {
    readonly "rule"?: string;
    readonly "where"?: string;
    readonly "what"?: string;
    readonly "dropped"?: boolean;
};
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems: Schema.Struct<{
    readonly rule: Schema.optionalKey<Schema.String>;
    readonly where: Schema.optionalKey<Schema.String>;
    readonly what: Schema.optionalKey<Schema.String>;
    readonly dropped: Schema.optionalKey<Schema.Boolean>;
}>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems = {
    readonly "rule"?: string;
    readonly "where"?: string;
    readonly "what"?: string;
};
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems: Schema.Struct<{
    readonly rule: Schema.optionalKey<Schema.String>;
    readonly where: Schema.optionalKey<Schema.String>;
    readonly what: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems = {
    readonly "rule"?: string;
    readonly "where"?: string;
    readonly "problem"?: string;
};
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems: Schema.Struct<{
    readonly rule: Schema.optionalKey<Schema.String>;
    readonly where: Schema.optionalKey<Schema.String>;
    readonly problem: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizer = {
    readonly "applied"?: boolean;
    readonly "changes"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems>;
    readonly "dropped"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems>;
    readonly "remaining"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems>;
    readonly "warning"?: string;
};
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizer: Schema.Struct<{
    readonly applied: Schema.optionalKey<Schema.Boolean>;
    readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rule: Schema.optionalKey<Schema.String>;
        readonly where: Schema.optionalKey<Schema.String>;
        readonly what: Schema.optionalKey<Schema.String>;
        readonly dropped: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rule: Schema.optionalKey<Schema.String>;
        readonly where: Schema.optionalKey<Schema.String>;
        readonly what: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rule: Schema.optionalKey<Schema.String>;
        readonly where: Schema.optionalKey<Schema.String>;
        readonly problem: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly warning: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionLost = {
    readonly "texts"?: globalThis.ReadonlyArray<string>;
    readonly "links"?: globalThis.ReadonlyArray<string>;
    readonly "images"?: globalThis.ReadonlyArray<string>;
    readonly "tags"?: globalThis.ReadonlyArray<string>;
};
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionLost: Schema.Struct<{
    readonly texts: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly links: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly images: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason = "mobile" | "dark-mode" | "pseudo-class" | "font" | "other-at-rule";
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems = {
    readonly "reason": SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason;
    readonly "count": number;
    readonly "examples": globalThis.ReadonlyArray<string>;
};
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems: Schema.Struct<{
    readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
    readonly count: Schema.Int;
    readonly examples: Schema.$Array<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules = {
    readonly "notCopied": globalThis.ReadonlyArray<SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems>;
    readonly "warning"?: string;
};
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules: Schema.Struct<{
    readonly notCopied: Schema.$Array<Schema.Struct<{
        readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
        readonly count: Schema.Int;
        readonly examples: Schema.$Array<Schema.String>;
    }>>;
    readonly warning: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKept = {
    readonly "styleRules": SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules;
    readonly "hidden": globalThis.ReadonlyArray<string>;
    readonly "outlookOnly": globalThis.ReadonlyArray<string>;
};
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKept: Schema.Struct<{
    readonly styleRules: Schema.Struct<{
        readonly notCopied: Schema.$Array<Schema.Struct<{
            readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
            readonly count: Schema.Int;
            readonly examples: Schema.$Array<Schema.String>;
        }>>;
        readonly warning: Schema.optionalKey<Schema.String>;
    }>;
    readonly hidden: Schema.$Array<Schema.String>;
    readonly outlookOnly: Schema.$Array<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversion = {
    readonly "normalizer"?: SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNormalizer | null;
    readonly "lost"?: SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionLost;
    readonly "notKept"?: SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversionNotKept;
};
export declare const SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversion: Schema.Struct<{
    readonly normalizer: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly applied: Schema.optionalKey<Schema.Boolean>;
        readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly what: Schema.optionalKey<Schema.String>;
            readonly dropped: Schema.optionalKey<Schema.Boolean>;
        }>>>;
        readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly what: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly problem: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly warning: Schema.optionalKey<Schema.String>;
    }>, Schema.Null]>>;
    readonly lost: Schema.optionalKey<Schema.Struct<{
        readonly texts: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly links: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly images: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>>;
    readonly notKept: Schema.optionalKey<Schema.Struct<{
        readonly styleRules: Schema.Struct<{
            readonly notCopied: Schema.$Array<Schema.Struct<{
                readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                readonly count: Schema.Int;
                readonly examples: Schema.$Array<Schema.String>;
            }>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>;
        readonly hidden: Schema.$Array<Schema.String>;
        readonly outlookOnly: Schema.$Array<Schema.String>;
    }>>;
}>;
export type Email_editor_createTemplate_Response_200 = {
    readonly "id": number;
    readonly "thumbnailUrl"?: string;
    readonly "sender"?: SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaSender;
    readonly "conversion"?: SmtpTemplateUserTemplatesPostResponsesContentApplicationJsonSchemaConversion;
};
export declare const Email_editor_createTemplate_Response_200: Schema.Struct<{
    readonly id: Schema.Int;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
    }>>;
    readonly conversion: Schema.optionalKey<Schema.Struct<{
        readonly normalizer: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly applied: Schema.optionalKey<Schema.Boolean>;
            readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
                readonly dropped: Schema.optionalKey<Schema.Boolean>;
            }>>>;
            readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly problem: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>, Schema.Null]>>;
        readonly lost: Schema.optionalKey<Schema.Struct<{
            readonly texts: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly links: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly images: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>>;
        readonly notKept: Schema.optionalKey<Schema.Struct<{
            readonly styleRules: Schema.Struct<{
                readonly notCopied: Schema.$Array<Schema.Struct<{
                    readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                    readonly count: Schema.Int;
                    readonly examples: Schema.$Array<Schema.String>;
                }>>;
                readonly warning: Schema.optionalKey<Schema.String>;
            }>;
            readonly hidden: Schema.$Array<Schema.String>;
            readonly outlookOnly: Schema.$Array<Schema.String>;
        }>>;
    }>>;
}>;
export type SmtpTemplateUserTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaLocale = "en" | "fr" | "de" | "it" | "pt";
export declare const SmtpTemplateUserTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaLocale: Schema.Literals<readonly ["en", "fr", "de", "it", "pt"]>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaSender = {
    readonly "id"?: number;
    readonly "name"?: string;
    readonly "email"?: string;
};
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaSender: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Int>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems = {
    readonly "rule"?: string;
    readonly "where"?: string;
    readonly "what"?: string;
    readonly "dropped"?: boolean;
};
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems: Schema.Struct<{
    readonly rule: Schema.optionalKey<Schema.String>;
    readonly where: Schema.optionalKey<Schema.String>;
    readonly what: Schema.optionalKey<Schema.String>;
    readonly dropped: Schema.optionalKey<Schema.Boolean>;
}>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems = {
    readonly "rule"?: string;
    readonly "where"?: string;
    readonly "what"?: string;
};
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems: Schema.Struct<{
    readonly rule: Schema.optionalKey<Schema.String>;
    readonly where: Schema.optionalKey<Schema.String>;
    readonly what: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems = {
    readonly "rule"?: string;
    readonly "where"?: string;
    readonly "problem"?: string;
};
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems: Schema.Struct<{
    readonly rule: Schema.optionalKey<Schema.String>;
    readonly where: Schema.optionalKey<Schema.String>;
    readonly problem: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizer = {
    readonly "applied"?: boolean;
    readonly "changes"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerChangesItems>;
    readonly "dropped"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerDroppedItems>;
    readonly "remaining"?: globalThis.ReadonlyArray<SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizerRemainingItems>;
    readonly "warning"?: string;
};
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizer: Schema.Struct<{
    readonly applied: Schema.optionalKey<Schema.Boolean>;
    readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rule: Schema.optionalKey<Schema.String>;
        readonly where: Schema.optionalKey<Schema.String>;
        readonly what: Schema.optionalKey<Schema.String>;
        readonly dropped: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rule: Schema.optionalKey<Schema.String>;
        readonly where: Schema.optionalKey<Schema.String>;
        readonly what: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rule: Schema.optionalKey<Schema.String>;
        readonly where: Schema.optionalKey<Schema.String>;
        readonly problem: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly warning: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionLost = {
    readonly "texts"?: globalThis.ReadonlyArray<string>;
    readonly "links"?: globalThis.ReadonlyArray<string>;
    readonly "images"?: globalThis.ReadonlyArray<string>;
    readonly "tags"?: globalThis.ReadonlyArray<string>;
};
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionLost: Schema.Struct<{
    readonly texts: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly links: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly images: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason = "mobile" | "dark-mode" | "pseudo-class" | "font" | "other-at-rule";
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems = {
    readonly "reason": SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItemsReason;
    readonly "count": number;
    readonly "examples": globalThis.ReadonlyArray<string>;
};
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems: Schema.Struct<{
    readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
    readonly count: Schema.Int;
    readonly examples: Schema.$Array<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules = {
    readonly "notCopied": globalThis.ReadonlyArray<SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRulesNotCopiedItems>;
    readonly "warning"?: string;
};
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules: Schema.Struct<{
    readonly notCopied: Schema.$Array<Schema.Struct<{
        readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
        readonly count: Schema.Int;
        readonly examples: Schema.$Array<Schema.String>;
    }>>;
    readonly warning: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKept = {
    readonly "styleRules": SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKeptStyleRules;
    readonly "hidden": globalThis.ReadonlyArray<string>;
    readonly "outlookOnly": globalThis.ReadonlyArray<string>;
};
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKept: Schema.Struct<{
    readonly styleRules: Schema.Struct<{
        readonly notCopied: Schema.$Array<Schema.Struct<{
            readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
            readonly count: Schema.Int;
            readonly examples: Schema.$Array<Schema.String>;
        }>>;
        readonly warning: Schema.optionalKey<Schema.String>;
    }>;
    readonly hidden: Schema.$Array<Schema.String>;
    readonly outlookOnly: Schema.$Array<Schema.String>;
}>;
export type SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversion = {
    readonly "normalizer"?: SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNormalizer | null;
    readonly "lost"?: SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionLost;
    readonly "notKept"?: SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversionNotKept;
};
export declare const SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversion: Schema.Struct<{
    readonly normalizer: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly applied: Schema.optionalKey<Schema.Boolean>;
        readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly what: Schema.optionalKey<Schema.String>;
            readonly dropped: Schema.optionalKey<Schema.Boolean>;
        }>>>;
        readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly what: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly problem: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly warning: Schema.optionalKey<Schema.String>;
    }>, Schema.Null]>>;
    readonly lost: Schema.optionalKey<Schema.Struct<{
        readonly texts: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly links: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly images: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>>;
    readonly notKept: Schema.optionalKey<Schema.Struct<{
        readonly styleRules: Schema.Struct<{
            readonly notCopied: Schema.$Array<Schema.Struct<{
                readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                readonly count: Schema.Int;
                readonly examples: Schema.$Array<Schema.String>;
            }>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>;
        readonly hidden: Schema.$Array<Schema.String>;
        readonly outlookOnly: Schema.$Array<Schema.String>;
    }>>;
}>;
export type Email_editor_updateTemplate_Response_200 = {
    readonly "id": number;
    readonly "thumbnailUrl"?: string;
    readonly "sender"?: SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaSender;
    readonly "conversion"?: SmtpTemplateUserTemplatesTemplateIdPutResponsesContentApplicationJsonSchemaConversion;
};
export declare const Email_editor_updateTemplate_Response_200: Schema.Struct<{
    readonly id: Schema.Int;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
    }>>;
    readonly conversion: Schema.optionalKey<Schema.Struct<{
        readonly normalizer: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly applied: Schema.optionalKey<Schema.Boolean>;
            readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
                readonly dropped: Schema.optionalKey<Schema.Boolean>;
            }>>>;
            readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly problem: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>, Schema.Null]>>;
        readonly lost: Schema.optionalKey<Schema.Struct<{
            readonly texts: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly links: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly images: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>>;
        readonly notKept: Schema.optionalKey<Schema.Struct<{
            readonly styleRules: Schema.Struct<{
                readonly notCopied: Schema.$Array<Schema.Struct<{
                    readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                    readonly count: Schema.Int;
                    readonly examples: Schema.$Array<Schema.String>;
                }>>;
                readonly warning: Schema.optionalKey<Schema.String>;
            }>;
            readonly hidden: Schema.$Array<Schema.String>;
            readonly outlookOnly: Schema.$Array<Schema.String>;
        }>>;
    }>>;
}>;
export type SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat = "json" | "yaml";
export declare const SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat: Schema.Literals<readonly ["json", "yaml"]>;
export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaFormat = "json" | "yaml";
export declare const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaFormat: Schema.Literals<readonly ["json", "yaml"]>;
export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerChangesItems = {
    readonly "rule"?: string;
    readonly "where"?: string;
    readonly "what"?: string;
    readonly "dropped"?: boolean;
};
export declare const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerChangesItems: Schema.Struct<{
    readonly rule: Schema.optionalKey<Schema.String>;
    readonly where: Schema.optionalKey<Schema.String>;
    readonly what: Schema.optionalKey<Schema.String>;
    readonly dropped: Schema.optionalKey<Schema.Boolean>;
}>;
export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerDroppedItems = {
    readonly "rule"?: string;
    readonly "where"?: string;
    readonly "what"?: string;
};
export declare const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerDroppedItems: Schema.Struct<{
    readonly rule: Schema.optionalKey<Schema.String>;
    readonly where: Schema.optionalKey<Schema.String>;
    readonly what: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerRemainingItems = {
    readonly "rule"?: string;
    readonly "where"?: string;
    readonly "problem"?: string;
};
export declare const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerRemainingItems: Schema.Struct<{
    readonly rule: Schema.optionalKey<Schema.String>;
    readonly where: Schema.optionalKey<Schema.String>;
    readonly problem: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizer = {
    readonly "applied"?: boolean;
    readonly "changes"?: globalThis.ReadonlyArray<SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerChangesItems>;
    readonly "dropped"?: globalThis.ReadonlyArray<SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerDroppedItems>;
    readonly "remaining"?: globalThis.ReadonlyArray<SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizerRemainingItems>;
    readonly "warning"?: string;
};
export declare const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizer: Schema.Struct<{
    readonly applied: Schema.optionalKey<Schema.Boolean>;
    readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rule: Schema.optionalKey<Schema.String>;
        readonly where: Schema.optionalKey<Schema.String>;
        readonly what: Schema.optionalKey<Schema.String>;
        readonly dropped: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rule: Schema.optionalKey<Schema.String>;
        readonly where: Schema.optionalKey<Schema.String>;
        readonly what: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rule: Schema.optionalKey<Schema.String>;
        readonly where: Schema.optionalKey<Schema.String>;
        readonly problem: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly warning: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItemsReason = "mobile" | "dark-mode" | "pseudo-class" | "font" | "other-at-rule";
export declare const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItemsReason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItems = {
    readonly "reason": SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItemsReason;
    readonly "count": number;
    readonly "examples": globalThis.ReadonlyArray<string>;
};
export declare const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItems: Schema.Struct<{
    readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
    readonly count: Schema.Int;
    readonly examples: Schema.$Array<Schema.String>;
}>;
export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRules = {
    readonly "notCopied": globalThis.ReadonlyArray<SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRulesNotCopiedItems>;
    readonly "warning"?: string;
};
export declare const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRules: Schema.Struct<{
    readonly notCopied: Schema.$Array<Schema.Struct<{
        readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
        readonly count: Schema.Int;
        readonly examples: Schema.$Array<Schema.String>;
    }>>;
    readonly warning: Schema.optionalKey<Schema.String>;
}>;
export type SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKept = {
    readonly "styleRules": SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKeptStyleRules;
    readonly "hidden": globalThis.ReadonlyArray<string>;
    readonly "outlookOnly": globalThis.ReadonlyArray<string>;
};
export declare const SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKept: Schema.Struct<{
    readonly styleRules: Schema.Struct<{
        readonly notCopied: Schema.$Array<Schema.Struct<{
            readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
            readonly count: Schema.Int;
            readonly examples: Schema.$Array<Schema.String>;
        }>>;
        readonly warning: Schema.optionalKey<Schema.String>;
    }>;
    readonly hidden: Schema.$Array<Schema.String>;
    readonly outlookOnly: Schema.$Array<Schema.String>;
}>;
export type Email_editor_convertHtml_Response_200 = {
    readonly "format"?: SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaFormat;
    readonly "design"?: Schema.Json;
    readonly "normalizer"?: SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNormalizer;
    readonly "notKept"?: SmtpTemplateConvertHtmlPostResponsesContentApplicationJsonSchemaNotKept;
};
export declare const Email_editor_convertHtml_Response_200: Schema.Struct<{
    readonly format: Schema.optionalKey<Schema.Literals<readonly ["json", "yaml"]>>;
    readonly design: Schema.optionalKey<Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly normalizer: Schema.optionalKey<Schema.Struct<{
        readonly applied: Schema.optionalKey<Schema.Boolean>;
        readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly what: Schema.optionalKey<Schema.String>;
            readonly dropped: Schema.optionalKey<Schema.Boolean>;
        }>>>;
        readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly what: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly problem: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly warning: Schema.optionalKey<Schema.String>;
    }>>;
    readonly notKept: Schema.optionalKey<Schema.Struct<{
        readonly styleRules: Schema.Struct<{
            readonly notCopied: Schema.$Array<Schema.Struct<{
                readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                readonly count: Schema.Int;
                readonly examples: Schema.$Array<Schema.String>;
            }>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>;
        readonly hidden: Schema.$Array<Schema.String>;
        readonly outlookOnly: Schema.$Array<Schema.String>;
    }>>;
}>;
export type SmtpBlockedContactsGetParametersSort = "asc" | "desc";
export declare const SmtpBlockedContactsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReasonCode = "unsubscribedViaMA" | "unsubscribedViaEmail" | "adminBlocked" | "unsubscribedViaApi" | "hardBounce" | "contactFlaggedAsSpam";
export declare const SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReasonCode: Schema.Literals<readonly ["unsubscribedViaMA", "unsubscribedViaEmail", "adminBlocked", "unsubscribedViaApi", "hardBounce", "contactFlaggedAsSpam"]>;
export type SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReason = {
    readonly "code"?: SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReasonCode;
    readonly "message"?: string;
};
export declare const SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReason: Schema.Struct<{
    readonly code: Schema.optionalKey<Schema.Literals<readonly ["unsubscribedViaMA", "unsubscribedViaEmail", "adminBlocked", "unsubscribedViaApi", "hardBounce", "contactFlaggedAsSpam"]>>;
    readonly message: Schema.optionalKey<Schema.String>;
}>;
export type SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItems = {
    readonly "blockedAt": string;
    readonly "email": string;
    readonly "reason": SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItemsReason;
    readonly "senderEmail": string | null;
};
export declare const SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItems: Schema.Struct<{
    readonly blockedAt: Schema.String;
    readonly email: Schema.String;
    readonly reason: Schema.Struct<{
        readonly code: Schema.optionalKey<Schema.Literals<readonly ["unsubscribedViaMA", "unsubscribedViaEmail", "adminBlocked", "unsubscribedViaApi", "hardBounce", "contactFlaggedAsSpam"]>>;
        readonly message: Schema.optionalKey<Schema.String>;
    }>;
    readonly senderEmail: Schema.Union<readonly [Schema.String, Schema.Null]>;
}>;
export type Transactional_emails_getTransacBlockedContacts_Response_200 = {
    readonly "contacts"?: globalThis.ReadonlyArray<SmtpBlockedContactsGetResponsesContentApplicationJsonSchemaContactsItems>;
    readonly "count"?: number;
};
export declare const Transactional_emails_getTransacBlockedContacts_Response_200: Schema.Struct<{
    readonly contacts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly blockedAt: Schema.String;
        readonly email: Schema.String;
        readonly reason: Schema.Struct<{
            readonly code: Schema.optionalKey<Schema.Literals<readonly ["unsubscribedViaMA", "unsubscribedViaEmail", "adminBlocked", "unsubscribedViaApi", "hardBounce", "contactFlaggedAsSpam"]>>;
            readonly message: Schema.optionalKey<Schema.String>;
        }>;
        readonly senderEmail: Schema.Union<readonly [Schema.String, Schema.Null]>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>;
export type Transactional_emails_getBlockedDomains_Response_200 = {
    readonly "domains": globalThis.ReadonlyArray<string>;
};
export declare const Transactional_emails_getBlockedDomains_Response_200: Schema.Struct<{
    readonly domains: Schema.$Array<Schema.String>;
}>;
export type Transactional_emails_blockNewDomain_Response_201 = {
    readonly [x: string]: Schema.Json;
};
export declare const Transactional_emails_blockNewDomain_Response_201: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type InboundEventsGetParametersSort = "asc" | "desc";
export declare const InboundEventsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type InboundEventsGetResponsesContentApplicationJsonSchemaEventsItems = {
    readonly "date": string;
    readonly "recipient": string;
    readonly "sender": string;
    readonly "uuid": string;
};
export declare const InboundEventsGetResponsesContentApplicationJsonSchemaEventsItems: Schema.Struct<{
    readonly date: Schema.String;
    readonly recipient: Schema.String;
    readonly sender: Schema.String;
    readonly uuid: Schema.String;
}>;
export type Inbound_Parsing_getInboundEmailEvents_Response_200 = {
    readonly "events"?: globalThis.ReadonlyArray<InboundEventsGetResponsesContentApplicationJsonSchemaEventsItems>;
};
export declare const Inbound_Parsing_getInboundEmailEvents_Response_200: Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.String;
        readonly recipient: Schema.String;
        readonly sender: Schema.String;
        readonly uuid: Schema.String;
    }>>>;
}>;
export type InboundEventsUuidGetResponsesContentApplicationJsonSchemaAttachmentsItems = {
    readonly "contentId"?: string;
    readonly "contentLength"?: number;
    readonly "contentType"?: string;
    readonly "name"?: string;
};
export declare const InboundEventsUuidGetResponsesContentApplicationJsonSchemaAttachmentsItems: Schema.Struct<{
    readonly contentId: Schema.optionalKey<Schema.String>;
    readonly contentLength: Schema.optionalKey<Schema.Int>;
    readonly contentType: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItemsType = "received" | "processed" | "webhookFailed" | "webhookDelivered";
export declare const InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItemsType: Schema.Literals<readonly ["received", "processed", "webhookFailed", "webhookDelivered"]>;
export type InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItems = {
    readonly "date"?: string;
    readonly "type"?: InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItemsType;
};
export declare const InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItems: Schema.Struct<{
    readonly date: Schema.optionalKey<Schema.String>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["received", "processed", "webhookFailed", "webhookDelivered"]>>;
}>;
export type Inbound_Parsing_getInboundEmailEventsByUuid_Response_200 = {
    readonly "attachments"?: globalThis.ReadonlyArray<InboundEventsUuidGetResponsesContentApplicationJsonSchemaAttachmentsItems>;
    readonly "deliveredAt"?: string | null;
    readonly "logs"?: globalThis.ReadonlyArray<InboundEventsUuidGetResponsesContentApplicationJsonSchemaLogsItems>;
    readonly "messageId"?: string;
    readonly "receivedAt"?: string;
    readonly "recipient"?: string;
    readonly "sender"?: string;
    readonly "subject"?: string;
};
export declare const Inbound_Parsing_getInboundEmailEventsByUuid_Response_200: Schema.Struct<{
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contentId: Schema.optionalKey<Schema.String>;
        readonly contentLength: Schema.optionalKey<Schema.Int>;
        readonly contentType: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly deliveredAt: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly logs: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.optionalKey<Schema.String>;
        readonly type: Schema.optionalKey<Schema.Literals<readonly ["received", "processed", "webhookFailed", "webhookDelivered"]>>;
    }>>>;
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly receivedAt: Schema.optionalKey<Schema.String>;
    readonly recipient: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
}>;
export type TransactionalEmailsSendTransacEmailRequestJson = {
    readonly "attachment"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaAttachmentItems>;
    readonly "batchId"?: string;
    readonly "bcc"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaBccItems>;
    readonly "cc"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaCcItems>;
    readonly "headers"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "htmlContent"?: string;
    readonly "messageVersions"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaMessageVersionsItems>;
    readonly "params"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "replyTo"?: SmtpEmailPostRequestBodyContentApplicationJsonSchemaReplyTo;
    readonly "scheduledAt"?: string;
    readonly "sender"?: SmtpEmailPostRequestBodyContentApplicationJsonSchemaSender;
    readonly "subject"?: string;
    readonly "tags"?: globalThis.ReadonlyArray<string>;
    readonly "templateId"?: number;
    readonly "textContent"?: string;
    readonly "to"?: globalThis.ReadonlyArray<SmtpEmailPostRequestBodyContentApplicationJsonSchemaToItems>;
};
export declare const TransactionalEmailsSendTransacEmailRequestJson: Schema.Struct<{
    readonly attachment: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly content: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly batchId: Schema.optionalKey<Schema.String>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly headers: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly messageVersions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
            readonly email: Schema.String;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
        }>>>;
        readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
            readonly email: Schema.String;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
        }>>>;
        readonly htmlContent: Schema.optionalKey<Schema.String>;
        readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly replyTo: Schema.optionalKey<Schema.Struct<{
            readonly email: Schema.String;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly textContent: Schema.optionalKey<Schema.String>;
        readonly to: Schema.$Array<Schema.Struct<{
            readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
            readonly email: Schema.String;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
        }>>;
    }>>>;
    readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly templateId: Schema.optionalKey<Schema.Number>;
    readonly textContent: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
    }>>>;
}>;
export type TransactionalEmailsSendTransacEmail201 = Transactional_emails_sendTransacEmail_Response_201;
export declare const TransactionalEmailsSendTransacEmail201: Schema.Struct<{
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly messageIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type TransactionalEmailsGetTransacEmailsListQuery = {
    readonly "email"?: string;
    readonly "templateId"?: number;
    readonly "messageId"?: string;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "sort"?: SmtpEmailsGetParametersSort;
    readonly "limit"?: number;
    readonly "offset"?: number;
};
export declare const TransactionalEmailsGetTransacEmailsListQuery: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly templateId: Schema.optionalKey<Schema.Number>;
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpEmailsGetParametersSort, SmtpEmailsGetParametersSort, never, never>>>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>;
export type TransactionalEmailsGetTransacEmailsList200 = Transactional_emails_getTransacEmailsList_Response_200;
export declare const TransactionalEmailsGetTransacEmailsList200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly transactionalEmails: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.String;
        readonly email: Schema.String;
        readonly from: Schema.optionalKey<Schema.String>;
        readonly messageId: Schema.String;
        readonly subject: Schema.String;
        readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly templateId: Schema.optionalKey<Schema.Number>;
        readonly uuid: Schema.String;
    }>>>;
}>;
export type TransactionalEmailsGetTransacEmailContentPathParams = {
    readonly "uuid": string;
};
export declare const TransactionalEmailsGetTransacEmailContentPathParams: Schema.Struct<{
    readonly uuid: Schema.String;
}>;
export type TransactionalEmailsGetTransacEmailContent200 = Transactional_emails_getTransacEmailContent_Response_200;
export declare const TransactionalEmailsGetTransacEmailContent200: Schema.Struct<{
    readonly attachmentCount: Schema.optionalKey<Schema.Number>;
    readonly body: Schema.optionalKey<Schema.String>;
    readonly date: Schema.String;
    readonly email: Schema.String;
    readonly events: Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly time: Schema.String;
    }>>;
    readonly subject: Schema.String;
    readonly templateId: Schema.optionalKey<Schema.Number>;
}>;
export type TransactionalEmailsDeleteScheduledEmailByIdPathParams = {
    readonly "identifier": string;
};
export declare const TransactionalEmailsDeleteScheduledEmailByIdPathParams: Schema.Struct<{
    readonly identifier: Schema.String;
}>;
export type TransactionalEmailsDeleteScheduledEmailById204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TransactionalEmailsDeleteScheduledEmailById204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TransactionalEmailsGetScheduledEmailByIdPathParams = {
    readonly "identifier": string;
};
export declare const TransactionalEmailsGetScheduledEmailByIdPathParams: Schema.Struct<{
    readonly identifier: Schema.String;
}>;
export type TransactionalEmailsGetScheduledEmailByIdQuery = {
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "sort"?: SmtpEmailStatusIdentifierGetParametersSort;
    readonly "status"?: SmtpEmailStatusIdentifierGetParametersStatus;
    readonly "limit"?: number;
    readonly "offset"?: number;
};
export declare const TransactionalEmailsGetScheduledEmailByIdQuery: Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpEmailStatusIdentifierGetParametersSort, SmtpEmailStatusIdentifierGetParametersSort, never, never>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["processed", "inProgress", "queued"]>>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>;
export type TransactionalEmailsGetScheduledEmailById200 = Transactional_emails_getScheduledEmailById_Response_200;
export declare const TransactionalEmailsGetScheduledEmailById200: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type TransactionalEmailsDeleteHardbouncesRequestJson = {
    readonly "contactEmail"?: string;
    readonly "endDate"?: string;
    readonly "startDate"?: string;
};
export declare const TransactionalEmailsDeleteHardbouncesRequestJson: Schema.Struct<{
    readonly contactEmail: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly startDate: Schema.optionalKey<Schema.String>;
}>;
export type TransactionalEmailsDeleteHardbounces200 = Transactional_emails_deleteHardbounces_Response_200;
export declare const TransactionalEmailsDeleteHardbounces200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TransactionalEmailsGetSmtpReportQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "days"?: number;
    readonly "tag"?: string;
    readonly "sort"?: SmtpStatisticsReportsGetParametersSort;
};
export declare const TransactionalEmailsGetSmtpReportQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpStatisticsReportsGetParametersSort, SmtpStatisticsReportsGetParametersSort, never, never>>>;
}>;
export type TransactionalEmailsGetSmtpReport200 = Transactional_emails_getSmtpReport_Response_200;
export declare const TransactionalEmailsGetSmtpReport200: Schema.Struct<{
    readonly reports: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly blocked: Schema.Number;
        readonly clicks: Schema.Number;
        readonly date: Schema.String;
        readonly delivered: Schema.Number;
        readonly hardBounces: Schema.Number;
        readonly invalid: Schema.Number;
        readonly opens: Schema.Number;
        readonly requests: Schema.Number;
        readonly softBounces: Schema.Number;
        readonly spamReports: Schema.Number;
        readonly uniqueClicks: Schema.Number;
        readonly uniqueOpens: Schema.Number;
        readonly unsubscribed: Schema.Number;
    }>>>;
}>;
export type TransactionalEmailsGetEmailEventReportQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "days"?: number;
    readonly "email"?: string;
    readonly "event"?: SmtpStatisticsEventsGetParametersEvent;
    readonly "tags"?: string;
    readonly "messageId"?: string;
    readonly "templateId"?: number;
    readonly "sort"?: SmtpStatisticsEventsGetParametersSort;
};
export declare const TransactionalEmailsGetEmailEventReportQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly event: Schema.optionalKey<Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "spam", "requests", "opened", "clicks", "invalid", "deferred", "blocked", "unsubscribed", "error", "loadedByProxy"]>>;
    readonly tags: Schema.optionalKey<Schema.String>;
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly templateId: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpStatisticsEventsGetParametersSort, SmtpStatisticsEventsGetParametersSort, never, never>>>;
}>;
export type TransactionalEmailsGetEmailEventReport200 = Transactional_emails_getEmailEventReport_Response_200;
export declare const TransactionalEmailsGetEmailEventReport200: Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.String;
        readonly email: Schema.String;
        readonly event: Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "spam", "requests", "opened", "clicks", "invalid", "deferred", "blocked", "unsubscribed", "error", "loadedByProxy"]>;
        readonly from: Schema.optionalKey<Schema.String>;
        readonly ip: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly messageId: Schema.String;
        readonly reason: Schema.optionalKey<Schema.String>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly tag: Schema.optionalKey<Schema.String>;
        readonly templateId: Schema.optionalKey<Schema.Number>;
    }>>>;
}>;
export type TransactionalEmailsGetAggregatedSmtpReportQuery = {
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "days"?: number;
    readonly "tag"?: string;
};
export declare const TransactionalEmailsGetAggregatedSmtpReportQuery: Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly tag: Schema.optionalKey<Schema.String>;
}>;
export type TransactionalEmailsGetAggregatedSmtpReport200 = Transactional_emails_getAggregatedSmtpReport_Response_200;
export declare const TransactionalEmailsGetAggregatedSmtpReport200: Schema.Struct<{
    readonly blocked: Schema.optionalKey<Schema.Number>;
    readonly clicks: Schema.optionalKey<Schema.Number>;
    readonly delivered: Schema.optionalKey<Schema.Number>;
    readonly hardBounces: Schema.optionalKey<Schema.Number>;
    readonly invalid: Schema.optionalKey<Schema.Number>;
    readonly opens: Schema.optionalKey<Schema.Number>;
    readonly range: Schema.optionalKey<Schema.String>;
    readonly requests: Schema.optionalKey<Schema.Number>;
    readonly softBounces: Schema.optionalKey<Schema.Number>;
    readonly spamReports: Schema.optionalKey<Schema.Number>;
    readonly uniqueClicks: Schema.optionalKey<Schema.Number>;
    readonly uniqueOpens: Schema.optionalKey<Schema.Number>;
    readonly unsubscribed: Schema.optionalKey<Schema.Number>;
}>;
export type TransactionalEmailsDeleteAnSmtpTransactionalLogPathParams = {
    readonly "identifier": string;
};
export declare const TransactionalEmailsDeleteAnSmtpTransactionalLogPathParams: Schema.Struct<{
    readonly identifier: Schema.String;
}>;
export type TransactionalEmailsDeleteAnSmtpTransactionalLogQuery = {
    readonly "from_date"?: string;
    readonly "to_date"?: string;
};
export declare const TransactionalEmailsDeleteAnSmtpTransactionalLogQuery: Schema.Struct<{
    readonly from_date: Schema.optionalKey<Schema.String>;
    readonly to_date: Schema.optionalKey<Schema.String>;
}>;
export type TransactionalEmailsDeleteAnSmtpTransactionalLog204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TransactionalEmailsDeleteAnSmtpTransactionalLog204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TransactionalEmailsGetSmtpTemplatesQuery = {
    readonly "templateStatus"?: boolean;
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: SmtpTemplatesGetParametersSort;
    readonly "editorType"?: SmtpTemplatesGetParametersEditorType;
};
export declare const TransactionalEmailsGetSmtpTemplatesQuery: Schema.Struct<{
    readonly templateStatus: Schema.optionalKey<Schema.Boolean>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpTemplatesGetParametersSort, SmtpTemplatesGetParametersSort, never, never>>>;
    readonly editorType: Schema.optionalKey<Schema.Literal<"richTextEditor">>;
}>;
export type TransactionalEmailsGetSmtpTemplates200 = Transactional_emails_getSmtpTemplates_Response_200;
export declare const TransactionalEmailsGetSmtpTemplates200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly templates: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.String;
        readonly doiTemplate: Schema.optionalKey<Schema.Boolean>;
        readonly htmlContent: Schema.String;
        readonly id: Schema.Number;
        readonly isActive: Schema.Boolean;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly replyTo: Schema.String;
        readonly sender: Schema.Struct<{
            readonly email: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>;
        readonly subject: Schema.String;
        readonly tag: Schema.String;
        readonly testSent: Schema.Boolean;
        readonly toField: Schema.String;
        readonly customTemplateId: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type TransactionalEmailsCreateSmtpTemplateRequestJson = {
    readonly "attachmentUrl"?: string;
    readonly "htmlContent"?: string;
    readonly "htmlUrl"?: string;
    readonly "isActive"?: boolean;
    readonly "replyTo"?: string;
    readonly "sender": SmtpTemplatesPostRequestBodyContentApplicationJsonSchemaSender;
    readonly "subject": string;
    readonly "tag"?: string;
    readonly "templateName": string;
    readonly "toField"?: string;
};
export declare const TransactionalEmailsCreateSmtpTemplateRequestJson: Schema.Struct<{
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly htmlUrl: Schema.optionalKey<Schema.String>;
    readonly isActive: Schema.optionalKey<Schema.Boolean>;
    readonly replyTo: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly subject: Schema.String;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly templateName: Schema.String;
    readonly toField: Schema.optionalKey<Schema.String>;
}>;
export type TransactionalEmailsCreateSmtpTemplate201 = Transactional_emails_createSmtpTemplate_Response_201;
export declare const TransactionalEmailsCreateSmtpTemplate201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type TransactionalEmailsGetSmtpTemplatePathParams = {
    readonly "templateId": SmtpTemplatesTemplateIdGetParametersTemplateId;
};
export declare const TransactionalEmailsGetSmtpTemplatePathParams: Schema.Struct<{
    readonly templateId: Schema.Union<readonly [Schema.Number, Schema.String]>;
}>;
export type TransactionalEmailsGetSmtpTemplate200 = GetSmtpTemplateOverview;
export declare const TransactionalEmailsGetSmtpTemplate200: Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly doiTemplate: Schema.optionalKey<Schema.Boolean>;
    readonly htmlContent: Schema.String;
    readonly id: Schema.Number;
    readonly isActive: Schema.Boolean;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly replyTo: Schema.String;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly subject: Schema.String;
    readonly tag: Schema.String;
    readonly testSent: Schema.Boolean;
    readonly toField: Schema.String;
    readonly customTemplateId: Schema.optionalKey<Schema.String>;
}>;
export type TransactionalEmailsUpdateSmtpTemplatePathParams = {
    readonly "templateId": SmtpTemplatesTemplateIdPutParametersTemplateId;
};
export declare const TransactionalEmailsUpdateSmtpTemplatePathParams: Schema.Struct<{
    readonly templateId: Schema.Union<readonly [Schema.Number, Schema.String]>;
}>;
export type TransactionalEmailsUpdateSmtpTemplateRequestJson = {
    readonly "attachmentUrl"?: string;
    readonly "htmlContent"?: string;
    readonly "htmlUrl"?: string;
    readonly "isActive"?: boolean;
    readonly "replyTo"?: string;
    readonly "sender"?: SmtpTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaSender;
    readonly "subject"?: string;
    readonly "tag"?: string;
    readonly "templateName"?: string;
    readonly "toField"?: string;
};
export declare const TransactionalEmailsUpdateSmtpTemplateRequestJson: Schema.Struct<{
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly htmlUrl: Schema.optionalKey<Schema.String>;
    readonly isActive: Schema.optionalKey<Schema.Boolean>;
    readonly replyTo: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly templateName: Schema.optionalKey<Schema.String>;
    readonly toField: Schema.optionalKey<Schema.String>;
}>;
export type TransactionalEmailsUpdateSmtpTemplate204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TransactionalEmailsUpdateSmtpTemplate204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TransactionalEmailsDeleteSmtpTemplatePathParams = {
    readonly "templateId": number;
};
export declare const TransactionalEmailsDeleteSmtpTemplatePathParams: Schema.Struct<{
    readonly templateId: Schema.Number;
}>;
export type TransactionalEmailsDeleteSmtpTemplate204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TransactionalEmailsDeleteSmtpTemplate204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TransactionalEmailsSendTestTemplatePathParams = {
    readonly "templateId": number;
};
export declare const TransactionalEmailsSendTestTemplatePathParams: Schema.Struct<{
    readonly templateId: Schema.Number;
}>;
export type TransactionalEmailsSendTestTemplateRequestJson = SendTestEmail;
export declare const TransactionalEmailsSendTestTemplateRequestJson: Schema.Struct<{
    readonly emailTo: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type TransactionalEmailsSendTestTemplate204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TransactionalEmailsSendTestTemplate204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TransactionalEmailsPostPreviewSmtpEmailTemplatesRequestJson = Transactional_emails_postPreviewSmtpEmailTemplates_Request;
export declare const TransactionalEmailsPostPreviewSmtpEmailTemplatesRequestJson: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type TransactionalEmailsPostPreviewSmtpEmailTemplates200 = Transactional_emails_postPreviewSmtpEmailTemplates_Response_200;
export declare const TransactionalEmailsPostPreviewSmtpEmailTemplates200: Schema.Struct<{
    readonly fromEmail: Schema.optionalKey<Schema.String>;
    readonly fromName: Schema.optionalKey<Schema.String>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly usedFeedNames: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type EmailEditorCreateTemplateRequestJson = {
    readonly "name": string;
    readonly "type"?: SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaType;
    readonly "subject"?: string;
    readonly "previewText"?: string;
    readonly "senderId"?: number;
    readonly "senderName"?: string;
    readonly "locale"?: SmtpTemplateUserTemplatesPostRequestBodyContentApplicationJsonSchemaLocale;
    readonly "newsletterContent"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "html"?: string;
    readonly "normalize"?: boolean;
};
export declare const EmailEditorCreateTemplateRequestJson: Schema.Struct<{
    readonly name: Schema.String;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["template", "automation_template"]>>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly senderId: Schema.optionalKey<Schema.Number>;
    readonly senderName: Schema.optionalKey<Schema.String>;
    readonly locale: Schema.optionalKey<Schema.Literals<readonly ["en", "fr", "de", "it", "pt"]>>;
    readonly newsletterContent: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly normalize: Schema.optionalKey<Schema.Boolean>;
}>;
export type EmailEditorCreateTemplate200 = Email_editor_createTemplate_Response_200;
export declare const EmailEditorCreateTemplate200: Schema.Struct<{
    readonly id: Schema.Int;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
    }>>;
    readonly conversion: Schema.optionalKey<Schema.Struct<{
        readonly normalizer: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly applied: Schema.optionalKey<Schema.Boolean>;
            readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
                readonly dropped: Schema.optionalKey<Schema.Boolean>;
            }>>>;
            readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly problem: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>, Schema.Null]>>;
        readonly lost: Schema.optionalKey<Schema.Struct<{
            readonly texts: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly links: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly images: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>>;
        readonly notKept: Schema.optionalKey<Schema.Struct<{
            readonly styleRules: Schema.Struct<{
                readonly notCopied: Schema.$Array<Schema.Struct<{
                    readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                    readonly count: Schema.Int;
                    readonly examples: Schema.$Array<Schema.String>;
                }>>;
                readonly warning: Schema.optionalKey<Schema.String>;
            }>;
            readonly hidden: Schema.$Array<Schema.String>;
            readonly outlookOnly: Schema.$Array<Schema.String>;
        }>>;
    }>>;
}>;
export type EmailEditorUpdateTemplatePathParams = {
    readonly "templateId": number;
};
export declare const EmailEditorUpdateTemplatePathParams: Schema.Struct<{
    readonly templateId: Schema.Number;
}>;
export type EmailEditorUpdateTemplateRequestJson = {
    readonly "name"?: string;
    readonly "subject"?: string;
    readonly "previewText"?: string;
    readonly "senderId"?: number;
    readonly "senderName"?: string;
    readonly "locale"?: SmtpTemplateUserTemplatesTemplateIdPutRequestBodyContentApplicationJsonSchemaLocale;
    readonly "newsletterContent"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "html"?: string;
    readonly "normalize"?: boolean;
};
export declare const EmailEditorUpdateTemplateRequestJson: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly senderId: Schema.optionalKey<Schema.Number>;
    readonly senderName: Schema.optionalKey<Schema.String>;
    readonly locale: Schema.optionalKey<Schema.Literals<readonly ["en", "fr", "de", "it", "pt"]>>;
    readonly newsletterContent: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly normalize: Schema.optionalKey<Schema.Boolean>;
}>;
export type EmailEditorUpdateTemplate200 = Email_editor_updateTemplate_Response_200;
export declare const EmailEditorUpdateTemplate200: Schema.Struct<{
    readonly id: Schema.Int;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
    }>>;
    readonly conversion: Schema.optionalKey<Schema.Struct<{
        readonly normalizer: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly applied: Schema.optionalKey<Schema.Boolean>;
            readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
                readonly dropped: Schema.optionalKey<Schema.Boolean>;
            }>>>;
            readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly problem: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>, Schema.Null]>>;
        readonly lost: Schema.optionalKey<Schema.Struct<{
            readonly texts: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly links: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly images: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>>;
        readonly notKept: Schema.optionalKey<Schema.Struct<{
            readonly styleRules: Schema.Struct<{
                readonly notCopied: Schema.$Array<Schema.Struct<{
                    readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                    readonly count: Schema.Int;
                    readonly examples: Schema.$Array<Schema.String>;
                }>>;
                readonly warning: Schema.optionalKey<Schema.String>;
            }>;
            readonly hidden: Schema.$Array<Schema.String>;
            readonly outlookOnly: Schema.$Array<Schema.String>;
        }>>;
    }>>;
}>;
export type EmailEditorConvertHtmlRequestJson = {
    readonly "html": string;
    readonly "normalize"?: boolean;
    readonly "format"?: SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat;
    readonly "subject"?: string;
    readonly "name"?: string;
};
export declare const EmailEditorConvertHtmlRequestJson: Schema.Struct<{
    readonly html: Schema.String;
    readonly normalize: Schema.optionalKey<Schema.Boolean>;
    readonly format: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat, SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat, never, never>>>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type EmailEditorConvertHtml200 = Email_editor_convertHtml_Response_200;
export declare const EmailEditorConvertHtml200: Schema.Struct<{
    readonly format: Schema.optionalKey<Schema.Literals<readonly ["json", "yaml"]>>;
    readonly design: Schema.optionalKey<Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly normalizer: Schema.optionalKey<Schema.Struct<{
        readonly applied: Schema.optionalKey<Schema.Boolean>;
        readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly what: Schema.optionalKey<Schema.String>;
            readonly dropped: Schema.optionalKey<Schema.Boolean>;
        }>>>;
        readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly what: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly problem: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly warning: Schema.optionalKey<Schema.String>;
    }>>;
    readonly notKept: Schema.optionalKey<Schema.Struct<{
        readonly styleRules: Schema.Struct<{
            readonly notCopied: Schema.$Array<Schema.Struct<{
                readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                readonly count: Schema.Int;
                readonly examples: Schema.$Array<Schema.String>;
            }>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>;
        readonly hidden: Schema.$Array<Schema.String>;
        readonly outlookOnly: Schema.$Array<Schema.String>;
    }>>;
}>;
export type TransactionalEmailsGetTransacBlockedContactsQuery = {
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "senders"?: globalThis.ReadonlyArray<string>;
    readonly "sort"?: SmtpBlockedContactsGetParametersSort;
};
export declare const TransactionalEmailsGetTransacBlockedContactsQuery: Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly senders: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpBlockedContactsGetParametersSort, SmtpBlockedContactsGetParametersSort, never, never>>>;
}>;
export type TransactionalEmailsGetTransacBlockedContacts200 = Transactional_emails_getTransacBlockedContacts_Response_200;
export declare const TransactionalEmailsGetTransacBlockedContacts200: Schema.Struct<{
    readonly contacts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly blockedAt: Schema.String;
        readonly email: Schema.String;
        readonly reason: Schema.Struct<{
            readonly code: Schema.optionalKey<Schema.Literals<readonly ["unsubscribedViaMA", "unsubscribedViaEmail", "adminBlocked", "unsubscribedViaApi", "hardBounce", "contactFlaggedAsSpam"]>>;
            readonly message: Schema.optionalKey<Schema.String>;
        }>;
        readonly senderEmail: Schema.Union<readonly [Schema.String, Schema.Null]>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>;
export type TransactionalEmailsUnblockOrResubscribeATransactionalContactPathParams = {
    readonly "email": string;
};
export declare const TransactionalEmailsUnblockOrResubscribeATransactionalContactPathParams: Schema.Struct<{
    readonly email: Schema.String;
}>;
export type TransactionalEmailsUnblockOrResubscribeATransactionalContact204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TransactionalEmailsUnblockOrResubscribeATransactionalContact204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TransactionalEmailsGetBlockedDomains200 = Transactional_emails_getBlockedDomains_Response_200;
export declare const TransactionalEmailsGetBlockedDomains200: Schema.Struct<{
    readonly domains: Schema.$Array<Schema.String>;
}>;
export type TransactionalEmailsBlockNewDomainRequestJson = {
    readonly "domain": string;
};
export declare const TransactionalEmailsBlockNewDomainRequestJson: Schema.Struct<{
    readonly domain: Schema.String;
}>;
export type TransactionalEmailsBlockNewDomain201 = Transactional_emails_blockNewDomain_Response_201;
export declare const TransactionalEmailsBlockNewDomain201: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TransactionalEmailsDeleteBlockedDomainPathParams = {
    readonly "domain": string;
};
export declare const TransactionalEmailsDeleteBlockedDomainPathParams: Schema.Struct<{
    readonly domain: Schema.String;
}>;
export type TransactionalEmailsDeleteBlockedDomain204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TransactionalEmailsDeleteBlockedDomain204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type InboundParsingGetInboundEmailEventsQuery = {
    readonly "sender"?: string;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: InboundEventsGetParametersSort;
};
export declare const InboundParsingGetInboundEmailEventsQuery: Schema.Struct<{
    readonly sender: Schema.optionalKey<Schema.String>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<InboundEventsGetParametersSort, InboundEventsGetParametersSort, never, never>>>;
}>;
export type InboundParsingGetInboundEmailEvents200 = Inbound_Parsing_getInboundEmailEvents_Response_200;
export declare const InboundParsingGetInboundEmailEvents200: Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.String;
        readonly recipient: Schema.String;
        readonly sender: Schema.String;
        readonly uuid: Schema.String;
    }>>>;
}>;
export type InboundParsingGetInboundEmailEventsByUuidPathParams = {
    readonly "uuid": string;
};
export declare const InboundParsingGetInboundEmailEventsByUuidPathParams: Schema.Struct<{
    readonly uuid: Schema.String;
}>;
export type InboundParsingGetInboundEmailEventsByUuid200 = Inbound_Parsing_getInboundEmailEventsByUuid_Response_200;
export declare const InboundParsingGetInboundEmailEventsByUuid200: Schema.Struct<{
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contentId: Schema.optionalKey<Schema.String>;
        readonly contentLength: Schema.optionalKey<Schema.Int>;
        readonly contentType: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly deliveredAt: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly logs: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.optionalKey<Schema.String>;
        readonly type: Schema.optionalKey<Schema.Literals<readonly ["received", "processed", "webhookFailed", "webhookDelivered"]>>;
    }>>>;
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly receivedAt: Schema.optionalKey<Schema.String>;
    readonly recipient: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
}>;
export type InboundParsingGetInboundEmailAttachmentPathParams = {
    readonly "downloadToken": string;
};
export declare const InboundParsingGetInboundEmailAttachmentPathParams: Schema.Struct<{
    readonly downloadToken: Schema.String;
}>;
export type InboundParsingGetInboundEmailAttachment200Binary = globalThis.Uint8Array;
export declare const InboundParsingGetInboundEmailAttachment200Binary: Schema.Uint8Array;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const TransactionalEmailsGroup_base: HttpApiGroup.HttpApiGroup<"transactionalEmails", HttpApiEndpoint.HttpApiEndpoint<"blockNewDomain", "POST", "/smtp/blockedDomains", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly domain: Schema.String;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createSmtpTemplate", "POST", "/smtp/templates", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly htmlUrl: Schema.optionalKey<Schema.String>;
    readonly isActive: Schema.optionalKey<Schema.Boolean>;
    readonly replyTo: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly subject: Schema.String;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly templateName: Schema.String;
    readonly toField: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteAnSmtpTransactionalLog", "DELETE", "/smtp/log/:identifier", Schema.toCodecStringTree<Schema.Struct<{
    readonly identifier: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly from_date: Schema.optionalKey<Schema.String>;
    readonly to_date: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteBlockedDomain", "DELETE", "/smtp/blockedDomains/:domain", Schema.toCodecStringTree<Schema.Struct<{
    readonly domain: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteHardbounces", "POST", "/smtp/deleteHardbounces", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly contactEmail: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly startDate: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteScheduledEmailById", "DELETE", "/smtp/email/:identifier", Schema.toCodecStringTree<Schema.Struct<{
    readonly identifier: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteSmtpTemplate", "DELETE", "/smtp/templates/:templateId", Schema.toCodecStringTree<Schema.Struct<{
    readonly templateId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAggregatedSmtpReport", "GET", "/smtp/statistics/aggregatedReport", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly tag: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly blocked: Schema.optionalKey<Schema.Number>;
    readonly clicks: Schema.optionalKey<Schema.Number>;
    readonly delivered: Schema.optionalKey<Schema.Number>;
    readonly hardBounces: Schema.optionalKey<Schema.Number>;
    readonly invalid: Schema.optionalKey<Schema.Number>;
    readonly opens: Schema.optionalKey<Schema.Number>;
    readonly range: Schema.optionalKey<Schema.String>;
    readonly requests: Schema.optionalKey<Schema.Number>;
    readonly softBounces: Schema.optionalKey<Schema.Number>;
    readonly spamReports: Schema.optionalKey<Schema.Number>;
    readonly uniqueClicks: Schema.optionalKey<Schema.Number>;
    readonly uniqueOpens: Schema.optionalKey<Schema.Number>;
    readonly unsubscribed: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getBlockedDomains", "GET", "/smtp/blockedDomains", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly domains: Schema.$Array<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getEmailEventReport", "GET", "/smtp/statistics/events", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly event: Schema.optionalKey<Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "spam", "requests", "opened", "clicks", "invalid", "deferred", "blocked", "unsubscribed", "error", "loadedByProxy"]>>;
    readonly tags: Schema.optionalKey<Schema.String>;
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly templateId: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpStatisticsEventsGetParametersSort, SmtpStatisticsEventsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.String;
        readonly email: Schema.String;
        readonly event: Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "spam", "requests", "opened", "clicks", "invalid", "deferred", "blocked", "unsubscribed", "error", "loadedByProxy"]>;
        readonly from: Schema.optionalKey<Schema.String>;
        readonly ip: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly messageId: Schema.String;
        readonly reason: Schema.optionalKey<Schema.String>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly tag: Schema.optionalKey<Schema.String>;
        readonly templateId: Schema.optionalKey<Schema.Number>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getScheduledEmailById", "GET", "/smtp/emailStatus/:identifier", Schema.toCodecStringTree<Schema.Struct<{
    readonly identifier: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpEmailStatusIdentifierGetParametersSort, SmtpEmailStatusIdentifierGetParametersSort, never, never>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["processed", "inProgress", "queued"]>>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSmtpReport", "GET", "/smtp/statistics/reports", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpStatisticsReportsGetParametersSort, SmtpStatisticsReportsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly reports: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly blocked: Schema.Number;
        readonly clicks: Schema.Number;
        readonly date: Schema.String;
        readonly delivered: Schema.Number;
        readonly hardBounces: Schema.Number;
        readonly invalid: Schema.Number;
        readonly opens: Schema.Number;
        readonly requests: Schema.Number;
        readonly softBounces: Schema.Number;
        readonly spamReports: Schema.Number;
        readonly uniqueClicks: Schema.Number;
        readonly uniqueOpens: Schema.Number;
        readonly unsubscribed: Schema.Number;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSmtpTemplate", "GET", "/smtp/templates/:templateId", Schema.toCodecStringTree<Schema.Struct<{
    readonly templateId: Schema.Union<readonly [Schema.Number, Schema.String]>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly doiTemplate: Schema.optionalKey<Schema.Boolean>;
    readonly htmlContent: Schema.String;
    readonly id: Schema.Number;
    readonly isActive: Schema.Boolean;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly replyTo: Schema.String;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly subject: Schema.String;
    readonly tag: Schema.String;
    readonly testSent: Schema.Boolean;
    readonly toField: Schema.String;
    readonly customTemplateId: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSmtpTemplates", "GET", "/smtp/templates", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly templateStatus: Schema.optionalKey<Schema.Boolean>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpTemplatesGetParametersSort, SmtpTemplatesGetParametersSort, never, never>>>;
    readonly editorType: Schema.optionalKey<Schema.Literal<"richTextEditor">>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly templates: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.String;
        readonly doiTemplate: Schema.optionalKey<Schema.Boolean>;
        readonly htmlContent: Schema.String;
        readonly id: Schema.Number;
        readonly isActive: Schema.Boolean;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly replyTo: Schema.String;
        readonly sender: Schema.Struct<{
            readonly email: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>;
        readonly subject: Schema.String;
        readonly tag: Schema.String;
        readonly testSent: Schema.Boolean;
        readonly toField: Schema.String;
        readonly customTemplateId: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getTransacBlockedContacts", "GET", "/smtp/blockedContacts", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly senders: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpBlockedContactsGetParametersSort, SmtpBlockedContactsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly contacts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly blockedAt: Schema.String;
        readonly email: Schema.String;
        readonly reason: Schema.Struct<{
            readonly code: Schema.optionalKey<Schema.Literals<readonly ["unsubscribedViaMA", "unsubscribedViaEmail", "adminBlocked", "unsubscribedViaApi", "hardBounce", "contactFlaggedAsSpam"]>>;
            readonly message: Schema.optionalKey<Schema.String>;
        }>;
        readonly senderEmail: Schema.Union<readonly [Schema.String, Schema.Null]>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getTransacEmailContent", "GET", "/smtp/emails/:uuid", Schema.toCodecStringTree<Schema.Struct<{
    readonly uuid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attachmentCount: Schema.optionalKey<Schema.Number>;
    readonly body: Schema.optionalKey<Schema.String>;
    readonly date: Schema.String;
    readonly email: Schema.String;
    readonly events: Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly time: Schema.String;
    }>>;
    readonly subject: Schema.String;
    readonly templateId: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getTransacEmailsList", "GET", "/smtp/emails", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly templateId: Schema.optionalKey<Schema.Number>;
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpEmailsGetParametersSort, SmtpEmailsGetParametersSort, never, never>>>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly transactionalEmails: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.String;
        readonly email: Schema.String;
        readonly from: Schema.optionalKey<Schema.String>;
        readonly messageId: Schema.String;
        readonly subject: Schema.String;
        readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly templateId: Schema.optionalKey<Schema.Number>;
        readonly uuid: Schema.String;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"postPreviewSmtpEmailTemplates", "POST", "/smtp/template/preview", never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly fromEmail: Schema.optionalKey<Schema.String>;
    readonly fromName: Schema.optionalKey<Schema.String>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly usedFeedNames: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendTestTemplate", "POST", "/smtp/templates/:templateId/sendTest", Schema.toCodecStringTree<Schema.Struct<{
    readonly templateId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly emailTo: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendTransacEmail", "POST", "/smtp/email", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attachment: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly content: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly batchId: Schema.optionalKey<Schema.String>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly headers: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly messageVersions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
            readonly email: Schema.String;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
        }>>>;
        readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
            readonly email: Schema.String;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
        }>>>;
        readonly htmlContent: Schema.optionalKey<Schema.String>;
        readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly replyTo: Schema.optionalKey<Schema.Struct<{
            readonly email: Schema.String;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly textContent: Schema.optionalKey<Schema.String>;
        readonly to: Schema.$Array<Schema.Struct<{
            readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
            readonly email: Schema.String;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
        }>>;
    }>>>;
    readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly templateId: Schema.optionalKey<Schema.Number>;
    readonly textContent: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
        readonly email: Schema.String;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly removeTrackingPixel: Schema.optionalKey<Schema.Boolean>;
    }>>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly messageIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"unblockOrResubscribeATransactionalContact", "DELETE", "/smtp/blockedContacts/:email", Schema.toCodecStringTree<Schema.Struct<{
    readonly email: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateSmtpTemplate", "PUT", "/smtp/templates/:templateId", Schema.toCodecStringTree<Schema.Struct<{
    readonly templateId: Schema.Union<readonly [Schema.Number, Schema.String]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly htmlUrl: Schema.optionalKey<Schema.String>;
    readonly isActive: Schema.optionalKey<Schema.Boolean>;
    readonly replyTo: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly templateName: Schema.optionalKey<Schema.String>;
    readonly toField: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class TransactionalEmailsGroup extends TransactionalEmailsGroup_base {
}
declare const EmailEditorGroup_base: HttpApiGroup.HttpApiGroup<"emailEditor", HttpApiEndpoint.HttpApiEndpoint<"convertHtml", "POST", "/smtp/template/convert-html", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly html: Schema.String;
    readonly normalize: Schema.optionalKey<Schema.Boolean>;
    readonly format: Schema.optionalKey<Schema.suspend<Schema.Codec<SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat, SmtpTemplateConvertHtmlPostRequestBodyContentApplicationJsonSchemaFormat, never, never>>>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly format: Schema.optionalKey<Schema.Literals<readonly ["json", "yaml"]>>;
    readonly design: Schema.optionalKey<Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly normalizer: Schema.optionalKey<Schema.Struct<{
        readonly applied: Schema.optionalKey<Schema.Boolean>;
        readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly what: Schema.optionalKey<Schema.String>;
            readonly dropped: Schema.optionalKey<Schema.Boolean>;
        }>>>;
        readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly what: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly rule: Schema.optionalKey<Schema.String>;
            readonly where: Schema.optionalKey<Schema.String>;
            readonly problem: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly warning: Schema.optionalKey<Schema.String>;
    }>>;
    readonly notKept: Schema.optionalKey<Schema.Struct<{
        readonly styleRules: Schema.Struct<{
            readonly notCopied: Schema.$Array<Schema.Struct<{
                readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                readonly count: Schema.Int;
                readonly examples: Schema.$Array<Schema.String>;
            }>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>;
        readonly hidden: Schema.$Array<Schema.String>;
        readonly outlookOnly: Schema.$Array<Schema.String>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createTemplate", "POST", "/smtp/template/user-templates", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["template", "automation_template"]>>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly senderId: Schema.optionalKey<Schema.Number>;
    readonly senderName: Schema.optionalKey<Schema.String>;
    readonly locale: Schema.optionalKey<Schema.Literals<readonly ["en", "fr", "de", "it", "pt"]>>;
    readonly newsletterContent: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly normalize: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Int;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
    }>>;
    readonly conversion: Schema.optionalKey<Schema.Struct<{
        readonly normalizer: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly applied: Schema.optionalKey<Schema.Boolean>;
            readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
                readonly dropped: Schema.optionalKey<Schema.Boolean>;
            }>>>;
            readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly problem: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>, Schema.Null]>>;
        readonly lost: Schema.optionalKey<Schema.Struct<{
            readonly texts: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly links: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly images: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>>;
        readonly notKept: Schema.optionalKey<Schema.Struct<{
            readonly styleRules: Schema.Struct<{
                readonly notCopied: Schema.$Array<Schema.Struct<{
                    readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                    readonly count: Schema.Int;
                    readonly examples: Schema.$Array<Schema.String>;
                }>>;
                readonly warning: Schema.optionalKey<Schema.String>;
            }>;
            readonly hidden: Schema.$Array<Schema.String>;
            readonly outlookOnly: Schema.$Array<Schema.String>;
        }>>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateTemplate", "PUT", "/smtp/template/user-templates/:templateId", Schema.toCodecStringTree<Schema.Struct<{
    readonly templateId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly senderId: Schema.optionalKey<Schema.Number>;
    readonly senderName: Schema.optionalKey<Schema.String>;
    readonly locale: Schema.optionalKey<Schema.Literals<readonly ["en", "fr", "de", "it", "pt"]>>;
    readonly newsletterContent: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly normalize: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Int;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
    }>>;
    readonly conversion: Schema.optionalKey<Schema.Struct<{
        readonly normalizer: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly applied: Schema.optionalKey<Schema.Boolean>;
            readonly changes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
                readonly dropped: Schema.optionalKey<Schema.Boolean>;
            }>>>;
            readonly dropped: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly what: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly remaining: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly rule: Schema.optionalKey<Schema.String>;
                readonly where: Schema.optionalKey<Schema.String>;
                readonly problem: Schema.optionalKey<Schema.String>;
            }>>>;
            readonly warning: Schema.optionalKey<Schema.String>;
        }>, Schema.Null]>>;
        readonly lost: Schema.optionalKey<Schema.Struct<{
            readonly texts: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly links: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly images: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>>;
        readonly notKept: Schema.optionalKey<Schema.Struct<{
            readonly styleRules: Schema.Struct<{
                readonly notCopied: Schema.$Array<Schema.Struct<{
                    readonly reason: Schema.Literals<readonly ["mobile", "dark-mode", "pseudo-class", "font", "other-at-rule"]>;
                    readonly count: Schema.Int;
                    readonly examples: Schema.$Array<Schema.String>;
                }>>;
                readonly warning: Schema.optionalKey<Schema.String>;
            }>;
            readonly hidden: Schema.$Array<Schema.String>;
            readonly outlookOnly: Schema.$Array<Schema.String>;
        }>>;
    }>>;
}>>, never, never, never>, false>;
declare class EmailEditorGroup extends EmailEditorGroup_base {
}
declare const InboundParsingGroup_base: HttpApiGroup.HttpApiGroup<"inboundParsing", HttpApiEndpoint.HttpApiEndpoint<"getInboundEmailAttachment", "GET", "/inbound/attachments/:downloadToken", Schema.toCodecStringTree<Schema.Struct<{
    readonly downloadToken: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Uint8Array>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getInboundEmailEvents", "GET", "/inbound/events", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly sender: Schema.optionalKey<Schema.String>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<InboundEventsGetParametersSort, InboundEventsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.String;
        readonly recipient: Schema.String;
        readonly sender: Schema.String;
        readonly uuid: Schema.String;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getInboundEmailEventsByUuid", "GET", "/inbound/events/:uuid", Schema.toCodecStringTree<Schema.Struct<{
    readonly uuid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contentId: Schema.optionalKey<Schema.String>;
        readonly contentLength: Schema.optionalKey<Schema.Int>;
        readonly contentType: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly deliveredAt: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly logs: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.optionalKey<Schema.String>;
        readonly type: Schema.optionalKey<Schema.Literals<readonly ["received", "processed", "webhookFailed", "webhookDelivered"]>>;
    }>>>;
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly receivedAt: Schema.optionalKey<Schema.String>;
    readonly recipient: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
}>>, never, never, never>, false>;
declare class InboundParsingGroup extends InboundParsingGroup_base {
}
declare const EmailApi_base: HttpApi.HttpApi<"EmailApi", typeof TransactionalEmailsGroup | typeof EmailEditorGroup | typeof InboundParsingGroup>;
export declare class EmailApi extends EmailApi_base {
}
export {};
