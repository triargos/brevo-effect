import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type SendTransacSmsTag = string | globalThis.ReadonlyArray<string>;
export declare const SendTransacSmsTag: Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>;
export type SendTransacSmsType = "transactional" | "marketing";
export declare const SendTransacSmsType: Schema.Literals<readonly ["transactional", "marketing"]>;
export type SendTransacSms = {
    readonly "organisationPrefix"?: string;
    readonly "recipient": string;
    readonly "sender": string;
    readonly "tag"?: SendTransacSmsTag;
    readonly "type"?: SendTransacSmsType;
    readonly "unicodeEnabled"?: boolean;
    readonly "webUrl"?: string;
    readonly "params"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "templateId"?: number;
    readonly "content"?: string;
};
export declare const SendTransacSms: Schema.Struct<{
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly recipient: Schema.String;
    readonly sender: Schema.String;
    readonly tag: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>>;
    readonly type: Schema.optionalKey<Schema.suspend<Schema.Codec<SendTransacSmsType, SendTransacSmsType, never, never>>>;
    readonly unicodeEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly webUrl: Schema.optionalKey<Schema.String>;
    readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly templateId: Schema.optionalKey<Schema.Int>;
    readonly content: Schema.optionalKey<Schema.String>;
}>;
export type Transactional_SMS_sendAsyncTransactionalSms_Response_201 = {
    readonly "messageId": number;
};
export declare const Transactional_SMS_sendAsyncTransactionalSms_Response_201: Schema.Struct<{
    readonly messageId: Schema.Number;
}>;
export type Transactional_SMS_getTransacAggregatedSmsReport_Response_200 = {
    readonly "accepted"?: number;
    readonly "blocked"?: number;
    readonly "delivered"?: number;
    readonly "hardBounces"?: number;
    readonly "range"?: string;
    readonly "rejected"?: number;
    readonly "replied"?: number;
    readonly "requests"?: number;
    readonly "skipped"?: number;
    readonly "softBounces"?: number;
    readonly "unsubscribed"?: number;
};
export declare const Transactional_SMS_getTransacAggregatedSmsReport_Response_200: Schema.Struct<{
    readonly accepted: Schema.optionalKey<Schema.Number>;
    readonly blocked: Schema.optionalKey<Schema.Number>;
    readonly delivered: Schema.optionalKey<Schema.Number>;
    readonly hardBounces: Schema.optionalKey<Schema.Number>;
    readonly range: Schema.optionalKey<Schema.String>;
    readonly rejected: Schema.optionalKey<Schema.Number>;
    readonly replied: Schema.optionalKey<Schema.Number>;
    readonly requests: Schema.optionalKey<Schema.Number>;
    readonly skipped: Schema.optionalKey<Schema.Number>;
    readonly softBounces: Schema.optionalKey<Schema.Number>;
    readonly unsubscribed: Schema.optionalKey<Schema.Number>;
}>;
export type TransactionalSmsStatisticsReportsGetParametersSort = "asc" | "desc";
export declare const TransactionalSmsStatisticsReportsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type TransactionalSmsStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems = {
    readonly "accepted"?: number;
    readonly "blocked"?: number;
    readonly "date"?: string;
    readonly "delivered"?: number;
    readonly "hardBounces"?: number;
    readonly "rejected"?: number;
    readonly "replied"?: number;
    readonly "requests"?: number;
    readonly "skipped"?: number;
    readonly "softBounces"?: number;
    readonly "unsubscribed"?: number;
};
export declare const TransactionalSmsStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems: Schema.Struct<{
    readonly accepted: Schema.optionalKey<Schema.Number>;
    readonly blocked: Schema.optionalKey<Schema.Number>;
    readonly date: Schema.optionalKey<Schema.String>;
    readonly delivered: Schema.optionalKey<Schema.Number>;
    readonly hardBounces: Schema.optionalKey<Schema.Number>;
    readonly rejected: Schema.optionalKey<Schema.Number>;
    readonly replied: Schema.optionalKey<Schema.Number>;
    readonly requests: Schema.optionalKey<Schema.Number>;
    readonly skipped: Schema.optionalKey<Schema.Number>;
    readonly softBounces: Schema.optionalKey<Schema.Number>;
    readonly unsubscribed: Schema.optionalKey<Schema.Number>;
}>;
export type Transactional_SMS_getTransacSmsReport_Response_200 = {
    readonly "reports"?: globalThis.ReadonlyArray<TransactionalSmsStatisticsReportsGetResponsesContentApplicationJsonSchemaReportsItems>;
};
export declare const Transactional_SMS_getTransacSmsReport_Response_200: Schema.Struct<{
    readonly reports: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly accepted: Schema.optionalKey<Schema.Number>;
        readonly blocked: Schema.optionalKey<Schema.Number>;
        readonly date: Schema.optionalKey<Schema.String>;
        readonly delivered: Schema.optionalKey<Schema.Number>;
        readonly hardBounces: Schema.optionalKey<Schema.Number>;
        readonly rejected: Schema.optionalKey<Schema.Number>;
        readonly replied: Schema.optionalKey<Schema.Number>;
        readonly requests: Schema.optionalKey<Schema.Number>;
        readonly skipped: Schema.optionalKey<Schema.Number>;
        readonly softBounces: Schema.optionalKey<Schema.Number>;
        readonly unsubscribed: Schema.optionalKey<Schema.Number>;
    }>>>;
}>;
export type TransactionalSmsStatisticsEventsGetParametersEvent = "bounces" | "hardBounces" | "softBounces" | "delivered" | "sent" | "accepted" | "unsubscription" | "replies" | "blocked" | "rejected" | "skipped";
export declare const TransactionalSmsStatisticsEventsGetParametersEvent: Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "sent", "accepted", "unsubscription", "replies", "blocked", "rejected", "skipped"]>;
export type TransactionalSmsStatisticsEventsGetParametersSort = "asc" | "desc";
export declare const TransactionalSmsStatisticsEventsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent = "bounces" | "hardBounces" | "softBounces" | "delivered" | "sent" | "accepted" | "unsubscription" | "replies" | "blocked" | "rejected" | "skipped";
export declare const TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent: Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "sent", "accepted", "unsubscription", "replies", "blocked", "rejected", "skipped"]>;
export type TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems = {
    readonly "date"?: string;
    readonly "event"?: TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent;
    readonly "messageId"?: string;
    readonly "phoneNumber"?: string;
    readonly "reason"?: string;
    readonly "reply"?: string;
    readonly "tag"?: string;
};
export declare const TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems: Schema.Struct<{
    readonly date: Schema.optionalKey<Schema.String>;
    readonly event: Schema.optionalKey<Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "sent", "accepted", "unsubscription", "replies", "blocked", "rejected", "skipped"]>>;
    readonly messageId: Schema.optionalKey<Schema.String>;
    readonly phoneNumber: Schema.optionalKey<Schema.String>;
    readonly reason: Schema.optionalKey<Schema.String>;
    readonly reply: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
}>;
export type Transactional_SMS_getSmsEvents_Response_200 = {
    readonly "events"?: globalThis.ReadonlyArray<TransactionalSmsStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems>;
};
export declare const Transactional_SMS_getSmsEvents_Response_200: Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.optionalKey<Schema.String>;
        readonly event: Schema.optionalKey<Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "sent", "accepted", "unsubscription", "replies", "blocked", "rejected", "skipped"]>>;
        readonly messageId: Schema.optionalKey<Schema.String>;
        readonly phoneNumber: Schema.optionalKey<Schema.String>;
        readonly reason: Schema.optionalKey<Schema.String>;
        readonly reply: Schema.optionalKey<Schema.String>;
        readonly tag: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type TransactionalSmsSendAsyncTransactionalSmsRequestJson = SendTransacSms;
export declare const TransactionalSmsSendAsyncTransactionalSmsRequestJson: Schema.Struct<{
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly recipient: Schema.String;
    readonly sender: Schema.String;
    readonly tag: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>>;
    readonly type: Schema.optionalKey<Schema.suspend<Schema.Codec<SendTransacSmsType, SendTransacSmsType, never, never>>>;
    readonly unicodeEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly webUrl: Schema.optionalKey<Schema.String>;
    readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly templateId: Schema.optionalKey<Schema.Int>;
    readonly content: Schema.optionalKey<Schema.String>;
}>;
export type TransactionalSmsSendAsyncTransactionalSms201 = Transactional_SMS_sendAsyncTransactionalSms_Response_201;
export declare const TransactionalSmsSendAsyncTransactionalSms201: Schema.Struct<{
    readonly messageId: Schema.Number;
}>;
export type TransactionalSmsGetTransacAggregatedSmsReportQuery = {
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "days"?: number;
    readonly "tag"?: string;
};
export declare const TransactionalSmsGetTransacAggregatedSmsReportQuery: Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly tag: Schema.optionalKey<Schema.String>;
}>;
export type TransactionalSmsGetTransacAggregatedSmsReport200 = Transactional_SMS_getTransacAggregatedSmsReport_Response_200;
export declare const TransactionalSmsGetTransacAggregatedSmsReport200: Schema.Struct<{
    readonly accepted: Schema.optionalKey<Schema.Number>;
    readonly blocked: Schema.optionalKey<Schema.Number>;
    readonly delivered: Schema.optionalKey<Schema.Number>;
    readonly hardBounces: Schema.optionalKey<Schema.Number>;
    readonly range: Schema.optionalKey<Schema.String>;
    readonly rejected: Schema.optionalKey<Schema.Number>;
    readonly replied: Schema.optionalKey<Schema.Number>;
    readonly requests: Schema.optionalKey<Schema.Number>;
    readonly skipped: Schema.optionalKey<Schema.Number>;
    readonly softBounces: Schema.optionalKey<Schema.Number>;
    readonly unsubscribed: Schema.optionalKey<Schema.Number>;
}>;
export type TransactionalSmsGetTransacSmsReportQuery = {
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "days"?: number;
    readonly "tag"?: string;
    readonly "sort"?: TransactionalSmsStatisticsReportsGetParametersSort;
};
export declare const TransactionalSmsGetTransacSmsReportQuery: Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<TransactionalSmsStatisticsReportsGetParametersSort, TransactionalSmsStatisticsReportsGetParametersSort, never, never>>>;
}>;
export type TransactionalSmsGetTransacSmsReport200 = Transactional_SMS_getTransacSmsReport_Response_200;
export declare const TransactionalSmsGetTransacSmsReport200: Schema.Struct<{
    readonly reports: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly accepted: Schema.optionalKey<Schema.Number>;
        readonly blocked: Schema.optionalKey<Schema.Number>;
        readonly date: Schema.optionalKey<Schema.String>;
        readonly delivered: Schema.optionalKey<Schema.Number>;
        readonly hardBounces: Schema.optionalKey<Schema.Number>;
        readonly rejected: Schema.optionalKey<Schema.Number>;
        readonly replied: Schema.optionalKey<Schema.Number>;
        readonly requests: Schema.optionalKey<Schema.Number>;
        readonly skipped: Schema.optionalKey<Schema.Number>;
        readonly softBounces: Schema.optionalKey<Schema.Number>;
        readonly unsubscribed: Schema.optionalKey<Schema.Number>;
    }>>>;
}>;
export type TransactionalSmsGetSmsEventsQuery = {
    readonly "limit"?: number;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "offset"?: number;
    readonly "days"?: number;
    readonly "phoneNumber"?: string;
    readonly "event"?: TransactionalSmsStatisticsEventsGetParametersEvent;
    readonly "tags"?: string;
    readonly "sort"?: TransactionalSmsStatisticsEventsGetParametersSort;
};
export declare const TransactionalSmsGetSmsEventsQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly phoneNumber: Schema.optionalKey<Schema.String>;
    readonly event: Schema.optionalKey<Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "sent", "accepted", "unsubscription", "replies", "blocked", "rejected", "skipped"]>>;
    readonly tags: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<TransactionalSmsStatisticsEventsGetParametersSort, TransactionalSmsStatisticsEventsGetParametersSort, never, never>>>;
}>;
export type TransactionalSmsGetSmsEvents200 = Transactional_SMS_getSmsEvents_Response_200;
export declare const TransactionalSmsGetSmsEvents200: Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.optionalKey<Schema.String>;
        readonly event: Schema.optionalKey<Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "sent", "accepted", "unsubscription", "replies", "blocked", "rejected", "skipped"]>>;
        readonly messageId: Schema.optionalKey<Schema.String>;
        readonly phoneNumber: Schema.optionalKey<Schema.String>;
        readonly reason: Schema.optionalKey<Schema.String>;
        readonly reply: Schema.optionalKey<Schema.String>;
        readonly tag: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const TransactionalSmsGroup_base: HttpApiGroup.HttpApiGroup<"transactionalSms", HttpApiEndpoint.HttpApiEndpoint<"getSmsEvents", "GET", "/transactionalSMS/statistics/events", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly phoneNumber: Schema.optionalKey<Schema.String>;
    readonly event: Schema.optionalKey<Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "sent", "accepted", "unsubscription", "replies", "blocked", "rejected", "skipped"]>>;
    readonly tags: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<TransactionalSmsStatisticsEventsGetParametersSort, TransactionalSmsStatisticsEventsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly date: Schema.optionalKey<Schema.String>;
        readonly event: Schema.optionalKey<Schema.Literals<readonly ["bounces", "hardBounces", "softBounces", "delivered", "sent", "accepted", "unsubscription", "replies", "blocked", "rejected", "skipped"]>>;
        readonly messageId: Schema.optionalKey<Schema.String>;
        readonly phoneNumber: Schema.optionalKey<Schema.String>;
        readonly reason: Schema.optionalKey<Schema.String>;
        readonly reply: Schema.optionalKey<Schema.String>;
        readonly tag: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getTransacAggregatedSmsReport", "GET", "/transactionalSMS/statistics/aggregatedReport", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly tag: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly accepted: Schema.optionalKey<Schema.Number>;
    readonly blocked: Schema.optionalKey<Schema.Number>;
    readonly delivered: Schema.optionalKey<Schema.Number>;
    readonly hardBounces: Schema.optionalKey<Schema.Number>;
    readonly range: Schema.optionalKey<Schema.String>;
    readonly rejected: Schema.optionalKey<Schema.Number>;
    readonly replied: Schema.optionalKey<Schema.Number>;
    readonly requests: Schema.optionalKey<Schema.Number>;
    readonly skipped: Schema.optionalKey<Schema.Number>;
    readonly softBounces: Schema.optionalKey<Schema.Number>;
    readonly unsubscribed: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getTransacSmsReport", "GET", "/transactionalSMS/statistics/reports", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<TransactionalSmsStatisticsReportsGetParametersSort, TransactionalSmsStatisticsReportsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly reports: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly accepted: Schema.optionalKey<Schema.Number>;
        readonly blocked: Schema.optionalKey<Schema.Number>;
        readonly date: Schema.optionalKey<Schema.String>;
        readonly delivered: Schema.optionalKey<Schema.Number>;
        readonly hardBounces: Schema.optionalKey<Schema.Number>;
        readonly rejected: Schema.optionalKey<Schema.Number>;
        readonly replied: Schema.optionalKey<Schema.Number>;
        readonly requests: Schema.optionalKey<Schema.Number>;
        readonly skipped: Schema.optionalKey<Schema.Number>;
        readonly softBounces: Schema.optionalKey<Schema.Number>;
        readonly unsubscribed: Schema.optionalKey<Schema.Number>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendAsyncTransactionalSms", "POST", "/transactionalSMS/send", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly recipient: Schema.String;
    readonly sender: Schema.String;
    readonly tag: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>>;
    readonly type: Schema.optionalKey<Schema.suspend<Schema.Codec<SendTransacSmsType, SendTransacSmsType, never, never>>>;
    readonly unicodeEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly webUrl: Schema.optionalKey<Schema.String>;
    readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly templateId: Schema.optionalKey<Schema.Int>;
    readonly content: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly messageId: Schema.Number;
}>>, never, never, never>, false>;
declare class TransactionalSmsGroup extends TransactionalSmsGroup_base {
}
declare const TransactionalSms_base: HttpApi.HttpApi<"TransactionalSms", typeof TransactionalSmsGroup>;
export declare class TransactionalSms extends TransactionalSms_base {
}
export {};
