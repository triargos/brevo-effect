import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type Transactional_WhatsApp_sendWhatsappMessage_Request = Schema.Json | Schema.Json;
export declare const Transactional_WhatsApp_sendWhatsappMessage_Request: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type Transactional_WhatsApp_sendWhatsappMessage_Response_201 = {
    readonly "messageId": string;
};
export declare const Transactional_WhatsApp_sendWhatsappMessage_Response_201: Schema.Struct<{
    readonly messageId: Schema.String;
}>;
export type WhatsappStatisticsEventsGetParametersEvent = "sent" | "delivered" | "read" | "error" | "unsubscribe" | "reply" | "soft-bounce";
export declare const WhatsappStatisticsEventsGetParametersEvent: Schema.Literals<readonly ["sent", "delivered", "read", "error", "unsubscribe", "reply", "soft-bounce"]>;
export type WhatsappStatisticsEventsGetParametersSort = "asc" | "desc";
export declare const WhatsappStatisticsEventsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent = "sent" | "delivered" | "read" | "error" | "unsubscribe" | "reply" | "soft-bounce";
export declare const WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent: Schema.Literals<readonly ["sent", "delivered", "read", "error", "unsubscribe", "reply", "soft-bounce"]>;
export type WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems = {
    readonly "body"?: string;
    readonly "contactNumber": string;
    readonly "date": string;
    readonly "event": WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItemsEvent;
    readonly "mediaUrl"?: string;
    readonly "messageId": string;
    readonly "reason"?: string;
    readonly "senderNumber": string;
};
export declare const WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems: Schema.Struct<{
    readonly body: Schema.optionalKey<Schema.String>;
    readonly contactNumber: Schema.String;
    readonly date: Schema.String;
    readonly event: Schema.Literals<readonly ["sent", "delivered", "read", "error", "unsubscribe", "reply", "soft-bounce"]>;
    readonly mediaUrl: Schema.optionalKey<Schema.String>;
    readonly messageId: Schema.String;
    readonly reason: Schema.optionalKey<Schema.String>;
    readonly senderNumber: Schema.String;
}>;
export type Transactional_WhatsApp_getWhatsappEventReport_Response_200 = {
    readonly "events"?: globalThis.ReadonlyArray<WhatsappStatisticsEventsGetResponsesContentApplicationJsonSchemaEventsItems>;
};
export declare const Transactional_WhatsApp_getWhatsappEventReport_Response_200: Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly body: Schema.optionalKey<Schema.String>;
        readonly contactNumber: Schema.String;
        readonly date: Schema.String;
        readonly event: Schema.Literals<readonly ["sent", "delivered", "read", "error", "unsubscribe", "reply", "soft-bounce"]>;
        readonly mediaUrl: Schema.optionalKey<Schema.String>;
        readonly messageId: Schema.String;
        readonly reason: Schema.optionalKey<Schema.String>;
        readonly senderNumber: Schema.String;
    }>>>;
}>;
export type TransactionalWhatsAppSendWhatsappMessageRequestJson = Transactional_WhatsApp_sendWhatsappMessage_Request;
export declare const TransactionalWhatsAppSendWhatsappMessageRequestJson: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type TransactionalWhatsAppSendWhatsappMessage201 = Transactional_WhatsApp_sendWhatsappMessage_Response_201;
export declare const TransactionalWhatsAppSendWhatsappMessage201: Schema.Struct<{
    readonly messageId: Schema.String;
}>;
export type TransactionalWhatsAppGetWhatsappEventReportQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "days"?: number;
    readonly "contactNumber"?: string;
    readonly "event"?: WhatsappStatisticsEventsGetParametersEvent;
    readonly "sort"?: WhatsappStatisticsEventsGetParametersSort;
};
export declare const TransactionalWhatsAppGetWhatsappEventReportQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly contactNumber: Schema.optionalKey<Schema.String>;
    readonly event: Schema.optionalKey<Schema.Literals<readonly ["sent", "delivered", "read", "error", "unsubscribe", "reply", "soft-bounce"]>>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<WhatsappStatisticsEventsGetParametersSort, WhatsappStatisticsEventsGetParametersSort, never, never>>>;
}>;
export type TransactionalWhatsAppGetWhatsappEventReport200 = Transactional_WhatsApp_getWhatsappEventReport_Response_200;
export declare const TransactionalWhatsAppGetWhatsappEventReport200: Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly body: Schema.optionalKey<Schema.String>;
        readonly contactNumber: Schema.String;
        readonly date: Schema.String;
        readonly event: Schema.Literals<readonly ["sent", "delivered", "read", "error", "unsubscribe", "reply", "soft-bounce"]>;
        readonly mediaUrl: Schema.optionalKey<Schema.String>;
        readonly messageId: Schema.String;
        readonly reason: Schema.optionalKey<Schema.String>;
        readonly senderNumber: Schema.String;
    }>>>;
}>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const TransactionalWhatsAppGroup_base: HttpApiGroup.HttpApiGroup<"transactionalWhatsApp", HttpApiEndpoint.HttpApiEndpoint<"getWhatsappEventReport", "GET", "/whatsapp/statistics/events", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly days: Schema.optionalKey<Schema.Number>;
    readonly contactNumber: Schema.optionalKey<Schema.String>;
    readonly event: Schema.optionalKey<Schema.Literals<readonly ["sent", "delivered", "read", "error", "unsubscribe", "reply", "soft-bounce"]>>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<WhatsappStatisticsEventsGetParametersSort, WhatsappStatisticsEventsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly body: Schema.optionalKey<Schema.String>;
        readonly contactNumber: Schema.String;
        readonly date: Schema.String;
        readonly event: Schema.Literals<readonly ["sent", "delivered", "read", "error", "unsubscribe", "reply", "soft-bounce"]>;
        readonly mediaUrl: Schema.optionalKey<Schema.String>;
        readonly messageId: Schema.String;
        readonly reason: Schema.optionalKey<Schema.String>;
        readonly senderNumber: Schema.String;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendWhatsappMessage", "POST", "/whatsapp/sendMessage", never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly messageId: Schema.String;
}>>, never, never, never>, false>;
declare class TransactionalWhatsAppGroup extends TransactionalWhatsAppGroup_base {
}
declare const TransactionalWhatsapp_base: HttpApi.HttpApi<"TransactionalWhatsapp", typeof TransactionalWhatsAppGroup>;
export declare class TransactionalWhatsapp extends TransactionalWhatsapp_base {
}
export {};
