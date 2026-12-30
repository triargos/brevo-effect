import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type GetEventsListEventsItems = {
    readonly "contact_id"?: number;
    readonly "event_date"?: string;
    readonly "event_name"?: string;
    readonly "event_filter_id"?: string;
    readonly "object_type"?: string;
    readonly "event_properties"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "contact_properties"?: {
        readonly [x: string]: Schema.Json;
    };
};
export declare const GetEventsListEventsItems: Schema.Struct<{
    readonly contact_id: Schema.optionalKey<Schema.Number>;
    readonly event_date: Schema.optionalKey<Schema.String>;
    readonly event_name: Schema.optionalKey<Schema.String>;
    readonly event_filter_id: Schema.optionalKey<Schema.String>;
    readonly object_type: Schema.optionalKey<Schema.String>;
    readonly event_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly contact_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
}>;
export type GetEventsList = {
    readonly "events"?: globalThis.ReadonlyArray<GetEventsListEventsItems>;
    readonly "count": number;
};
export declare const GetEventsList: Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contact_id: Schema.optionalKey<Schema.Number>;
        readonly event_date: Schema.optionalKey<Schema.String>;
        readonly event_name: Schema.optionalKey<Schema.String>;
        readonly event_filter_id: Schema.optionalKey<Schema.String>;
        readonly object_type: Schema.optionalKey<Schema.String>;
        readonly event_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly contact_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    }>>>;
    readonly count: Schema.Number;
}>;
export type EventsPostRequestBodyContentApplicationJsonSchemaContactProperties = string | number | boolean;
export declare const EventsPostRequestBodyContentApplicationJsonSchemaContactProperties: Schema.Union<readonly [Schema.String, Schema.Int, Schema.Boolean]>;
export type EventsPostRequestBodyContentApplicationJsonSchemaEventProperties = string | number | boolean | {
    readonly [x: string]: Schema.Json;
} | globalThis.ReadonlyArray<Schema.Json>;
export declare const EventsPostRequestBodyContentApplicationJsonSchemaEventProperties: Schema.Union<readonly [Schema.String, Schema.Int, Schema.Boolean, Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>, Schema.$Array<Schema.Codec<Schema.Json, Schema.Json, never, never>>]>;
export type EventsPostRequestBodyContentApplicationJsonSchemaIdentifiers = {
    readonly "contact_id"?: number;
    readonly "email_id"?: string;
    readonly "ext_id"?: string;
    readonly "landline_number_id"?: string;
    readonly "phone_id"?: string;
    readonly "whatsapp_id"?: string;
};
export declare const EventsPostRequestBodyContentApplicationJsonSchemaIdentifiers: Schema.Struct<{
    readonly contact_id: Schema.optionalKey<Schema.Number>;
    readonly email_id: Schema.optionalKey<Schema.String>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly landline_number_id: Schema.optionalKey<Schema.String>;
    readonly phone_id: Schema.optionalKey<Schema.String>;
    readonly whatsapp_id: Schema.optionalKey<Schema.String>;
}>;
export type EventsPostRequestBodyContentApplicationJsonSchemaObjectIdentifiers = {
    readonly "ext_id"?: string;
    readonly "id"?: string;
};
export declare const EventsPostRequestBodyContentApplicationJsonSchemaObjectIdentifiers: Schema.Struct<{
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type EventsPostRequestBodyContentApplicationJsonSchemaObject = {
    readonly "identifiers"?: EventsPostRequestBodyContentApplicationJsonSchemaObjectIdentifiers;
    readonly "type"?: string;
};
export declare const EventsPostRequestBodyContentApplicationJsonSchemaObject: Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
    }>>;
    readonly type: Schema.optionalKey<Schema.String>;
}>;
export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsContactProperties = string | number;
export declare const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsContactProperties: Schema.Union<readonly [Schema.String, Schema.Int]>;
export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsEventProperties = string | number | {
    readonly [x: string]: Schema.Json;
} | globalThis.ReadonlyArray<Schema.Json>;
export declare const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsEventProperties: Schema.Union<readonly [Schema.String, Schema.Int, Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>, Schema.$Array<Schema.Codec<Schema.Json, Schema.Json, never, never>>]>;
export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsIdentifiers = {
    readonly "contact_id"?: number;
    readonly "email_id"?: string;
    readonly "ext_id"?: string;
    readonly "landline_number_id"?: string;
    readonly "phone_id"?: string;
    readonly "whatsapp_id"?: string;
};
export declare const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsIdentifiers: Schema.Struct<{
    readonly contact_id: Schema.optionalKey<Schema.Number>;
    readonly email_id: Schema.optionalKey<Schema.String>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly landline_number_id: Schema.optionalKey<Schema.String>;
    readonly phone_id: Schema.optionalKey<Schema.String>;
    readonly whatsapp_id: Schema.optionalKey<Schema.String>;
}>;
export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObjectIdentifiers = {
    readonly "ext_id"?: string;
    readonly "id"?: string;
};
export declare const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObjectIdentifiers: Schema.Struct<{
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObject = {
    readonly "identifiers"?: EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObjectIdentifiers;
    readonly "type"?: string;
};
export declare const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObject: Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
    }>>;
    readonly type: Schema.optionalKey<Schema.String>;
}>;
export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItems = {
    readonly "contact_properties"?: {
        readonly [x: string]: EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsContactProperties;
    };
    readonly "event_date"?: string;
    readonly "event_name": string;
    readonly "event_properties"?: {
        readonly [x: string]: EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsEventProperties;
    };
    readonly "identifiers": EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsIdentifiers;
    readonly "object"?: EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObject;
};
export declare const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItems: Schema.Struct<{
    readonly contact_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int]>>>;
    readonly event_date: Schema.optionalKey<Schema.String>;
    readonly event_name: Schema.String;
    readonly event_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int, Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>, Schema.$Array<Schema.Codec<Schema.Json, Schema.Json, never, never>>]>>>;
    readonly identifiers: Schema.Struct<{
        readonly contact_id: Schema.optionalKey<Schema.Number>;
        readonly email_id: Schema.optionalKey<Schema.String>;
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly landline_number_id: Schema.optionalKey<Schema.String>;
        readonly phone_id: Schema.optionalKey<Schema.String>;
        readonly whatsapp_id: Schema.optionalKey<Schema.String>;
    }>;
    readonly object: Schema.optionalKey<Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.String>;
        }>>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type BatchAcceptedResponse = {
    readonly "message": string;
    readonly "count": number;
};
export declare const BatchAcceptedResponse: Schema.Struct<{
    readonly message: Schema.String;
    readonly count: Schema.Int;
}>;
export type EventGetEventsQuery = {
    readonly "contact_id"?: globalThis.ReadonlyArray<number>;
    readonly "event_name"?: globalThis.ReadonlyArray<string>;
    readonly "object_type"?: globalThis.ReadonlyArray<string>;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "limit"?: number;
    readonly "offset"?: number;
};
export declare const EventGetEventsQuery: Schema.Struct<{
    readonly contact_id: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly event_name: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly object_type: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>;
export type EventGetEvents200 = GetEventsList;
export declare const EventGetEvents200: Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contact_id: Schema.optionalKey<Schema.Number>;
        readonly event_date: Schema.optionalKey<Schema.String>;
        readonly event_name: Schema.optionalKey<Schema.String>;
        readonly event_filter_id: Schema.optionalKey<Schema.String>;
        readonly object_type: Schema.optionalKey<Schema.String>;
        readonly event_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly contact_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    }>>>;
    readonly count: Schema.Number;
}>;
export type EventCreateEventRequestJson = {
    readonly "contact_properties"?: {
        readonly [x: string]: EventsPostRequestBodyContentApplicationJsonSchemaContactProperties;
    };
    readonly "event_date"?: string;
    readonly "event_name": string;
    readonly "event_properties"?: {
        readonly [x: string]: EventsPostRequestBodyContentApplicationJsonSchemaEventProperties;
    };
    readonly "identifiers": EventsPostRequestBodyContentApplicationJsonSchemaIdentifiers;
    readonly "object"?: EventsPostRequestBodyContentApplicationJsonSchemaObject;
};
export declare const EventCreateEventRequestJson: Schema.Struct<{
    readonly contact_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int, Schema.Boolean]>>>;
    readonly event_date: Schema.optionalKey<Schema.String>;
    readonly event_name: Schema.String;
    readonly event_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int, Schema.Boolean, Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>, Schema.$Array<Schema.Codec<Schema.Json, Schema.Json, never, never>>]>>>;
    readonly identifiers: Schema.Struct<{
        readonly contact_id: Schema.optionalKey<Schema.Number>;
        readonly email_id: Schema.optionalKey<Schema.String>;
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly landline_number_id: Schema.optionalKey<Schema.String>;
        readonly phone_id: Schema.optionalKey<Schema.String>;
        readonly whatsapp_id: Schema.optionalKey<Schema.String>;
    }>;
    readonly object: Schema.optionalKey<Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.String>;
        }>>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type EventCreateEvent204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EventCreateEvent204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EventCreateBatchEventsRequestJson = {
    readonly "events": globalThis.ReadonlyArray<EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItems>;
};
export declare const EventCreateBatchEventsRequestJson: Schema.Struct<{
    readonly events: Schema.$Array<Schema.Struct<{
        readonly contact_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int]>>>;
        readonly event_date: Schema.optionalKey<Schema.String>;
        readonly event_name: Schema.String;
        readonly event_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int, Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>, Schema.$Array<Schema.Codec<Schema.Json, Schema.Json, never, never>>]>>>;
        readonly identifiers: Schema.Struct<{
            readonly contact_id: Schema.optionalKey<Schema.Number>;
            readonly email_id: Schema.optionalKey<Schema.String>;
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly landline_number_id: Schema.optionalKey<Schema.String>;
            readonly phone_id: Schema.optionalKey<Schema.String>;
            readonly whatsapp_id: Schema.optionalKey<Schema.String>;
        }>;
        readonly object: Schema.optionalKey<Schema.Struct<{
            readonly identifiers: Schema.optionalKey<Schema.Struct<{
                readonly ext_id: Schema.optionalKey<Schema.String>;
                readonly id: Schema.optionalKey<Schema.String>;
            }>>;
            readonly type: Schema.optionalKey<Schema.String>;
        }>>;
    }>>;
}>;
export type EventCreateBatchEvents202 = BatchAcceptedResponse;
export declare const EventCreateBatchEvents202: Schema.Struct<{
    readonly message: Schema.String;
    readonly count: Schema.Int;
}>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const EventGroup_base: HttpApiGroup.HttpApiGroup<"event", HttpApiEndpoint.HttpApiEndpoint<"createBatchEvents", "POST", "/events/batch", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly events: Schema.$Array<Schema.Struct<{
        readonly contact_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int]>>>;
        readonly event_date: Schema.optionalKey<Schema.String>;
        readonly event_name: Schema.String;
        readonly event_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int, Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>, Schema.$Array<Schema.Codec<Schema.Json, Schema.Json, never, never>>]>>>;
        readonly identifiers: Schema.Struct<{
            readonly contact_id: Schema.optionalKey<Schema.Number>;
            readonly email_id: Schema.optionalKey<Schema.String>;
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly landline_number_id: Schema.optionalKey<Schema.String>;
            readonly phone_id: Schema.optionalKey<Schema.String>;
            readonly whatsapp_id: Schema.optionalKey<Schema.String>;
        }>;
        readonly object: Schema.optionalKey<Schema.Struct<{
            readonly identifiers: Schema.optionalKey<Schema.Struct<{
                readonly ext_id: Schema.optionalKey<Schema.String>;
                readonly id: Schema.optionalKey<Schema.String>;
            }>>;
            readonly type: Schema.optionalKey<Schema.String>;
        }>>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly message: Schema.String;
    readonly count: Schema.Int;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createEvent", "POST", "/events", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly contact_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int, Schema.Boolean]>>>;
    readonly event_date: Schema.optionalKey<Schema.String>;
    readonly event_name: Schema.String;
    readonly event_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int, Schema.Boolean, Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>, Schema.$Array<Schema.Codec<Schema.Json, Schema.Json, never, never>>]>>>;
    readonly identifiers: Schema.Struct<{
        readonly contact_id: Schema.optionalKey<Schema.Number>;
        readonly email_id: Schema.optionalKey<Schema.String>;
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly landline_number_id: Schema.optionalKey<Schema.String>;
        readonly phone_id: Schema.optionalKey<Schema.String>;
        readonly whatsapp_id: Schema.optionalKey<Schema.String>;
    }>;
    readonly object: Schema.optionalKey<Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.String>;
        }>>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getEvents", "GET", "/events", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly contact_id: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly event_name: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly object_type: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contact_id: Schema.optionalKey<Schema.Number>;
        readonly event_date: Schema.optionalKey<Schema.String>;
        readonly event_name: Schema.optionalKey<Schema.String>;
        readonly event_filter_id: Schema.optionalKey<Schema.String>;
        readonly object_type: Schema.optionalKey<Schema.String>;
        readonly event_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly contact_properties: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    }>>>;
    readonly count: Schema.Number;
}>>, never, never, never>, false>;
declare class EventGroup extends EventGroup_base {
}
declare const Events_base: HttpApi.HttpApi<"Events", typeof EventGroup>;
export declare class Events extends Events_base {
}
export {};
