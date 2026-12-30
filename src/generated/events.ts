import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type GetEventsListEventsItems = { readonly "contact_id"?: number, readonly "event_date"?: string, readonly "event_name"?: string, readonly "event_filter_id"?: string, readonly "object_type"?: string, readonly "event_properties"?: { readonly [x: string]: Schema.Json }, readonly "contact_properties"?: { readonly [x: string]: Schema.Json } }

export const GetEventsListEventsItems = Schema.Struct({ "contact_id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "event_date": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "event_name": Schema.optionalKey(Schema.String), "event_filter_id": Schema.optionalKey(Schema.String), "object_type": Schema.optionalKey(Schema.String), "event_properties": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "contact_properties": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))) }).annotate({ "identifier": "GetEventsListEventsItems" })

export type GetEventsList = { readonly "events"?: globalThis.ReadonlyArray<GetEventsListEventsItems>, readonly "count": number }

export const GetEventsList = Schema.Struct({ "events": Schema.optionalKey(Schema.Array(GetEventsListEventsItems)), "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "getEventsList" })

export type EventsPostRequestBodyContentApplicationJsonSchemaContactProperties = string | number | boolean

export const EventsPostRequestBodyContentApplicationJsonSchemaContactProperties = Schema.Union([Schema.String, Schema.Int, Schema.Boolean], { mode: "oneOf" }).annotate({ "identifier": "EventsPostRequestBodyContentApplicationJsonSchemaContactProperties" })

export type EventsPostRequestBodyContentApplicationJsonSchemaEventProperties = string | number | boolean | { readonly [x: string]: Schema.Json } | globalThis.ReadonlyArray<Schema.Json>

export const EventsPostRequestBodyContentApplicationJsonSchemaEventProperties = Schema.Union([Schema.String, Schema.Int, Schema.Boolean, Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })), Schema.Array(Schema.Json.annotate({ "expected": "JSON value" }))], { mode: "oneOf" }).annotate({ "identifier": "EventsPostRequestBodyContentApplicationJsonSchemaEventProperties" })

export type EventsPostRequestBodyContentApplicationJsonSchemaIdentifiers = { readonly "contact_id"?: number, readonly "email_id"?: string, readonly "ext_id"?: string, readonly "landline_number_id"?: string, readonly "phone_id"?: string, readonly "whatsapp_id"?: string }

export const EventsPostRequestBodyContentApplicationJsonSchemaIdentifiers = Schema.Struct({ "contact_id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "email_id": Schema.optionalKey(Schema.String), "ext_id": Schema.optionalKey(Schema.String), "landline_number_id": Schema.optionalKey(Schema.String), "phone_id": Schema.optionalKey(Schema.String), "whatsapp_id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EventsPostRequestBodyContentApplicationJsonSchemaIdentifiers" })

export type EventsPostRequestBodyContentApplicationJsonSchemaObjectIdentifiers = { readonly "ext_id"?: string, readonly "id"?: string }

export const EventsPostRequestBodyContentApplicationJsonSchemaObjectIdentifiers = Schema.Struct({ "ext_id": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EventsPostRequestBodyContentApplicationJsonSchemaObjectIdentifiers" })

export type EventsPostRequestBodyContentApplicationJsonSchemaObject = { readonly "identifiers"?: EventsPostRequestBodyContentApplicationJsonSchemaObjectIdentifiers, readonly "type"?: string }

export const EventsPostRequestBodyContentApplicationJsonSchemaObject = Schema.Struct({ "identifiers": Schema.optionalKey(EventsPostRequestBodyContentApplicationJsonSchemaObjectIdentifiers), "type": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EventsPostRequestBodyContentApplicationJsonSchemaObject" })

export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsContactProperties = string | number

export const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsContactProperties = Schema.Union([Schema.String, Schema.Int], { mode: "oneOf" }).annotate({ "identifier": "EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsContactProperties" })

export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsEventProperties = string | number | { readonly [x: string]: Schema.Json } | globalThis.ReadonlyArray<Schema.Json>

export const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsEventProperties = Schema.Union([Schema.String, Schema.Int, Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })), Schema.Array(Schema.Json.annotate({ "expected": "JSON value" }))], { mode: "oneOf" }).annotate({ "identifier": "EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsEventProperties" })

export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsIdentifiers = { readonly "contact_id"?: number, readonly "email_id"?: string, readonly "ext_id"?: string, readonly "landline_number_id"?: string, readonly "phone_id"?: string, readonly "whatsapp_id"?: string }

export const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsIdentifiers = Schema.Struct({ "contact_id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "email_id": Schema.optionalKey(Schema.String), "ext_id": Schema.optionalKey(Schema.String), "landline_number_id": Schema.optionalKey(Schema.String), "phone_id": Schema.optionalKey(Schema.String), "whatsapp_id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsIdentifiers" })

export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObjectIdentifiers = { readonly "ext_id"?: string, readonly "id"?: string }

export const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObjectIdentifiers = Schema.Struct({ "ext_id": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObjectIdentifiers" })

export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObject = { readonly "identifiers"?: EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObjectIdentifiers, readonly "type"?: string }

export const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObject = Schema.Struct({ "identifiers": Schema.optionalKey(EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObjectIdentifiers), "type": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObject" })

export type EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItems = { readonly "contact_properties"?: { readonly [x: string]: EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsContactProperties }, readonly "event_date"?: string, readonly "event_name": string, readonly "event_properties"?: { readonly [x: string]: EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsEventProperties }, readonly "identifiers": EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsIdentifiers, readonly "object"?: EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObject }

export const EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItems = Schema.Struct({ "contact_properties": Schema.optionalKey(Schema.Record(Schema.String, EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsContactProperties)), "event_date": Schema.optionalKey(Schema.String), "event_name": Schema.String, "event_properties": Schema.optionalKey(Schema.Record(Schema.String, EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsEventProperties)), "identifiers": EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsIdentifiers, "object": Schema.optionalKey(EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItemsObject) }).annotate({ "identifier": "EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItems" })

export type BatchAcceptedResponse = { readonly "message": string, readonly "count": number }

export const BatchAcceptedResponse = Schema.Struct({ "message": Schema.String, "count": Schema.Int }).annotate({ "identifier": "batchAcceptedResponse" })

export type EventGetEventsQuery = { readonly "contact_id"?: globalThis.ReadonlyArray<number>, readonly "event_name"?: globalThis.ReadonlyArray<string>, readonly "object_type"?: globalThis.ReadonlyArray<string>, readonly "startDate"?: string, readonly "endDate"?: string, readonly "limit"?: number, readonly "offset"?: number }

export const EventGetEventsQuery = Schema.Struct({ "contact_id": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "event_name": Schema.optionalKey(Schema.Array(Schema.String)), "object_type": Schema.optionalKey(Schema.Array(Schema.String)), "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 100 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(10000).annotate({ "expected": "a value less than or equal to 10000" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))) })

export type EventGetEvents200 = GetEventsList

export const EventGetEvents200 = GetEventsList

export type EventCreateEventRequestJson = { readonly "contact_properties"?: { readonly [x: string]: EventsPostRequestBodyContentApplicationJsonSchemaContactProperties }, readonly "event_date"?: string, readonly "event_name": string, readonly "event_properties"?: { readonly [x: string]: EventsPostRequestBodyContentApplicationJsonSchemaEventProperties }, readonly "identifiers": EventsPostRequestBodyContentApplicationJsonSchemaIdentifiers, readonly "object"?: EventsPostRequestBodyContentApplicationJsonSchemaObject }

export const EventCreateEventRequestJson = Schema.Struct({ "contact_properties": Schema.optionalKey(Schema.Record(Schema.String, EventsPostRequestBodyContentApplicationJsonSchemaContactProperties)), "event_date": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "event_name": Schema.String.check(Schema.isMaxCodePoints(255).annotate({ "expected": "a string with at most 255 code points" })), "event_properties": Schema.optionalKey(Schema.Record(Schema.String, EventsPostRequestBodyContentApplicationJsonSchemaEventProperties)), "identifiers": EventsPostRequestBodyContentApplicationJsonSchemaIdentifiers, "object": Schema.optionalKey(EventsPostRequestBodyContentApplicationJsonSchemaObject) })

export type EventCreateEvent204 = { readonly [x: string]: Schema.Json }

export const EventCreateEvent204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EventCreateBatchEventsRequestJson = { readonly "events": globalThis.ReadonlyArray<EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItems> }

export const EventCreateBatchEventsRequestJson = Schema.Struct({ "events": Schema.Array(EventsBatchPostRequestBodyContentApplicationJsonSchemaEventsItems) })

export type EventCreateBatchEvents202 = BatchAcceptedResponse

export const EventCreateBatchEvents202 = BatchAcceptedResponse

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class EventGroup extends HttpApiGroup.make("event")
  .add(HttpApiEndpoint.get("getEvents", "/events", { query: EventGetEventsQuery, success: EventGetEvents200 })
      .annotate(OpenApi.Identifier, "event.getEvents")
      .annotate(OpenApi.Summary, "Get events"), 
    HttpApiEndpoint.post("createEvent", "/events", { payload: EventCreateEventRequestJson, success: EventCreateEvent204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "event.createEvent")
      .annotate(OpenApi.Summary, "Create an event"), 
    HttpApiEndpoint.post("createBatchEvents", "/events/batch", { payload: EventCreateBatchEventsRequestJson, success: EventCreateBatchEvents202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "event.createBatchEvents")
      .annotate(OpenApi.Summary, "Create events in batch")) {}

export class Events extends HttpApi.make("Events")
  .annotate(OpenApi.Title, "Events")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(EventGroup) {}
