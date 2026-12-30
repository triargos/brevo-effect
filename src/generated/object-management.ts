import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type ObjectsObjectTypeBatchUpsertPostRequestBodyContentApplicationJsonSchemaRecordsItems = Schema.Json

export const ObjectsObjectTypeBatchUpsertPostRequestBodyContentApplicationJsonSchemaRecordsItems = Schema.Union([Schema.Json.annotate({ "expected": "JSON value" })], { mode: "oneOf" }).annotate({ "identifier": "ObjectsObjectTypeBatchUpsertPostRequestBodyContentApplicationJsonSchemaRecordsItems" })

export type Custom_Objects_upsertrecords_Response_202 = { readonly "message"?: string, readonly "processId"?: number }

export const Custom_Objects_upsertrecords_Response_202 = Schema.Struct({ "message": Schema.optionalKey(Schema.String), "processId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "Custom_Objects_upsertrecords_Response_202" })

export type ObjectsObjectTypeRecordsGetParametersSort = "asc" | "desc"

export const ObjectsObjectTypeRecordsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "ObjectsObjectTypeRecordsGetParametersSort" })

export type ObjectsObjectTypeRecordsGetParametersAssociation = "true" | "false"

export const ObjectsObjectTypeRecordsGetParametersAssociation = Schema.Literals(["true", "false"]).annotate({ "identifier": "ObjectsObjectTypeRecordsGetParametersAssociation" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf0Identifiers = { readonly "id"?: number }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf0Identifiers = Schema.Struct({ "id": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf0Identifiers" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems0 = { readonly "identifiers"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf0Identifiers }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems0 = Schema.Struct({ "identifiers": Schema.optionalKey(ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf0Identifiers) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems0" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf1Identifiers = { readonly "id"?: number }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf1Identifiers = Schema.Struct({ "id": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf1Identifiers" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems1 = { readonly "identifiers"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf1Identifiers }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems1 = Schema.Struct({ "identifiers": Schema.optionalKey(ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf1Identifiers) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems1" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems = ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems0 | ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems1

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems = Schema.Union([ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems0, ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems1], { mode: "oneOf" }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems0 = { readonly "object_type"?: string, readonly "records"?: globalThis.ReadonlyArray<ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems> }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems0 = Schema.Struct({ "object_type": Schema.optionalKey(Schema.String), "records": Schema.optionalKey(Schema.Array(ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems)) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems0" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf0Identifiers = { readonly "id"?: number }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf0Identifiers = Schema.Struct({ "id": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf0Identifiers" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems0 = { readonly "identifiers"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf0Identifiers }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems0 = Schema.Struct({ "identifiers": Schema.optionalKey(ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf0Identifiers) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems0" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf1Identifiers = { readonly "id"?: number }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf1Identifiers = Schema.Struct({ "id": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf1Identifiers" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems1 = { readonly "identifiers"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf1Identifiers }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems1 = Schema.Struct({ "identifiers": Schema.optionalKey(ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf1Identifiers) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems1" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems = ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems0 | ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems1

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems = Schema.Union([ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems0, ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems1], { mode: "oneOf" }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems1 = { readonly "object_type"?: string, readonly "records"?: globalThis.ReadonlyArray<ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems> }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems1 = Schema.Struct({ "object_type": Schema.optionalKey(Schema.String), "records": Schema.optionalKey(Schema.Array(ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems)) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems1" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems = ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems0 | ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems1

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems = Schema.Union([ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems0, ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems1], { mode: "oneOf" }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAttributes = { readonly [x: string]: Schema.Json }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAttributes = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAttributes" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsIdentifiers = { readonly "ext_id"?: string, readonly "id"?: number }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsIdentifiers = Schema.Struct({ "ext_id": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsIdentifiers" })

export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItems = { readonly "associations"?: globalThis.ReadonlyArray<ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems>, readonly "attributes"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAttributes, readonly "createdAt"?: string, readonly "identifiers"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsIdentifiers, readonly "updatedAt"?: string }

export const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItems = Schema.Struct({ "associations": Schema.optionalKey(Schema.Array(ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems)), "attributes": Schema.optionalKey(ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAttributes), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "identifiers": Schema.optionalKey(ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsIdentifiers), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItems" })

export type Custom_Objects_getrecords_Response_200 = { readonly "count"?: number, readonly "records"?: globalThis.ReadonlyArray<ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItems> }

export const Custom_Objects_getrecords_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "records": Schema.optionalKey(Schema.Array(ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItems)) }).annotate({ "identifier": "Custom_Objects_getrecords_Response_200" })

export type ObjectsObjectTypeBatchDeletePostRequestBodyContentApplicationJsonSchemaIdentifiers = Schema.Json | Schema.Json

export const ObjectsObjectTypeBatchDeletePostRequestBodyContentApplicationJsonSchemaIdentifiers = Schema.Union([Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" })], { mode: "oneOf" }).annotate({ "identifier": "ObjectsObjectTypeBatchDeletePostRequestBodyContentApplicationJsonSchemaIdentifiers" })

export type Custom_Objects_batchDeleteObjectRecords_Response_202 = { readonly "processId"?: number, readonly "message"?: string }

export const Custom_Objects_batchDeleteObjectRecords_Response_202 = Schema.Struct({ "processId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "message": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Custom_Objects_batchDeleteObjectRecords_Response_202" })

export type ObjectsObjectTypeAssociatedRecordsGetParametersIdentifierType = "object_id" | "ext_id" | "contact_id" | "email_id" | "phone_id" | "whatsapp_id" | "landline_number_id"

export const ObjectsObjectTypeAssociatedRecordsGetParametersIdentifierType = Schema.Literals(["object_id", "ext_id", "contact_id", "email_id", "phone_id", "whatsapp_id", "landline_number_id"]).annotate({ "identifier": "ObjectsObjectTypeAssociatedRecordsGetParametersIdentifierType" })

export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsSource = { readonly "id"?: number, readonly "identifier"?: string }

export const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsSource = Schema.Struct({ "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "identifier": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsSource" })

export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObjectAttributes = { readonly [x: string]: Schema.Json }

export const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObjectAttributes = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObjectAttributes" })

export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObject = { readonly "attributes"?: ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObjectAttributes, readonly "created_at"?: string, readonly "ext_id"?: string, readonly "id"?: number, readonly "updated_at"?: string }

export const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObject = Schema.Struct({ "attributes": Schema.optionalKey(ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObjectAttributes), "created_at": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "ext_id": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "updated_at": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObject" })

export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItems = { readonly "source"?: ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsSource, readonly "object"?: ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObject, readonly "type"?: string }

export const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItems = Schema.Struct({ "source": Schema.optionalKey(ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsSource), "object": Schema.optionalKey(ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObject), "type": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItems" })

export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItemsCode = "not_found" | "invalid_identifier" | "duplicate_identifier"

export const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItemsCode = Schema.Literals(["not_found", "invalid_identifier", "duplicate_identifier"]).annotate({ "identifier": "ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItemsCode" })

export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItems = { readonly "identifier"?: string, readonly "code"?: ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItemsCode, readonly "message"?: string }

export const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItems = Schema.Struct({ "identifier": Schema.optionalKey(Schema.String), "code": Schema.optionalKey(ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItemsCode), "message": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItems" })

export type Custom_Objects_getAssociatedRecords_Response_200 = { readonly "has_more"?: boolean, readonly "items"?: globalThis.ReadonlyArray<ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItems>, readonly "offset"?: number, readonly "errors"?: globalThis.ReadonlyArray<ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItems> }

export const Custom_Objects_getAssociatedRecords_Response_200 = Schema.Struct({ "has_more": Schema.optionalKey(Schema.Boolean), "items": Schema.optionalKey(Schema.Array(ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItems)), "offset": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "errors": Schema.optionalKey(Schema.Array(ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItems)) }).annotate({ "identifier": "Custom_Objects_getAssociatedRecords_Response_200" })

export type CustomObjectsUpsertrecordsPathParams = { readonly "object_type": string }

export const CustomObjectsUpsertrecordsPathParams = Schema.Struct({ "object_type": Schema.String })

export type CustomObjectsUpsertrecordsRequestJson = { readonly "records": globalThis.ReadonlyArray<ObjectsObjectTypeBatchUpsertPostRequestBodyContentApplicationJsonSchemaRecordsItems> }

export const CustomObjectsUpsertrecordsRequestJson = Schema.Struct({ "records": Schema.Array(ObjectsObjectTypeBatchUpsertPostRequestBodyContentApplicationJsonSchemaRecordsItems) })

export type CustomObjectsUpsertrecords202 = Custom_Objects_upsertrecords_Response_202

export const CustomObjectsUpsertrecords202 = Custom_Objects_upsertrecords_Response_202

export type CustomObjectsGetrecordsPathParams = { readonly "object_type": string }

export const CustomObjectsGetrecordsPathParams = Schema.Struct({ "object_type": Schema.String })

export type CustomObjectsGetrecordsQuery = { readonly "limit": number, readonly "page_num": number, readonly "sort"?: ObjectsObjectTypeRecordsGetParametersSort, readonly "association"?: ObjectsObjectTypeRecordsGetParametersAssociation }

export const CustomObjectsGetrecordsQuery = Schema.Struct({ "limit": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(1000).annotate({ "expected": "a value less than or equal to 1000" })), "page_num": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<ObjectsObjectTypeRecordsGetParametersSort> => ObjectsObjectTypeRecordsGetParametersSort).annotate({ "default": "desc" })), "association": Schema.optionalKey(ObjectsObjectTypeRecordsGetParametersAssociation) })

export type CustomObjectsGetrecords200 = Custom_Objects_getrecords_Response_200

export const CustomObjectsGetrecords200 = Custom_Objects_getrecords_Response_200

export type CustomObjectsBatchDeleteObjectRecordsPathParams = { readonly "object_type": string }

export const CustomObjectsBatchDeleteObjectRecordsPathParams = Schema.Struct({ "object_type": Schema.String })

export type CustomObjectsBatchDeleteObjectRecordsRequestJson = { readonly "identifiers"?: ObjectsObjectTypeBatchDeletePostRequestBodyContentApplicationJsonSchemaIdentifiers }

export const CustomObjectsBatchDeleteObjectRecordsRequestJson = Schema.Struct({ "identifiers": Schema.optionalKey(ObjectsObjectTypeBatchDeletePostRequestBodyContentApplicationJsonSchemaIdentifiers) })

export type CustomObjectsBatchDeleteObjectRecords202 = Custom_Objects_batchDeleteObjectRecords_Response_202

export const CustomObjectsBatchDeleteObjectRecords202 = Custom_Objects_batchDeleteObjectRecords_Response_202

export type CustomObjectsGetAssociatedRecordsPathParams = { readonly "object_type": string }

export const CustomObjectsGetAssociatedRecordsPathParams = Schema.Struct({ "object_type": Schema.String })

export type CustomObjectsGetAssociatedRecordsQuery = { readonly "id"?: number, readonly "ext_id"?: string, readonly "email"?: string, readonly "sms"?: string, readonly "identifier_type"?: ObjectsObjectTypeAssociatedRecordsGetParametersIdentifierType, readonly "identifier"?: globalThis.ReadonlyArray<string>, readonly "type"?: globalThis.ReadonlyArray<string>, readonly "limit"?: number, readonly "offset"?: number }

export const CustomObjectsGetAssociatedRecordsQuery = Schema.Struct({ "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))), "ext_id": Schema.optionalKey(Schema.String), "email": Schema.optionalKey(Schema.String), "sms": Schema.optionalKey(Schema.String), "identifier_type": Schema.optionalKey(ObjectsObjectTypeAssociatedRecordsGetParametersIdentifierType), "identifier": Schema.optionalKey(Schema.Array(Schema.String)), "type": Schema.optionalKey(Schema.Array(Schema.String)), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 20, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))) })

export type CustomObjectsGetAssociatedRecords200 = Custom_Objects_getAssociatedRecords_Response_200

export const CustomObjectsGetAssociatedRecords200 = Custom_Objects_getAssociatedRecords_Response_200

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class CustomObjectsGroup extends HttpApiGroup.make("customObjects")
  .add(HttpApiEndpoint.post("upsertrecords", "/objects/:object_type/batch/upsert", { params: CustomObjectsUpsertrecordsPathParams, payload: CustomObjectsUpsertrecordsRequestJson, success: CustomObjectsUpsertrecords202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "customObjects.upsertrecords")
      .annotate(OpenApi.Summary, "Create/Update object records in bulk"), 
    HttpApiEndpoint.get("getrecords", "/objects/:object_type/records", { params: CustomObjectsGetrecordsPathParams, query: CustomObjectsGetrecordsQuery, success: CustomObjectsGetrecords200 })
      .annotate(OpenApi.Identifier, "customObjects.getrecords")
      .annotate(OpenApi.Summary, "Get the list of object records and total records count for an object."), 
    HttpApiEndpoint.post("batchDeleteObjectRecords", "/objects/:object_type/batch/delete", { params: CustomObjectsBatchDeleteObjectRecordsPathParams, payload: CustomObjectsBatchDeleteObjectRecordsRequestJson, success: CustomObjectsBatchDeleteObjectRecords202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "customObjects.batchDeleteObjectRecords")
      .annotate(OpenApi.Summary, "Delete multiple object records (up to 1000) asynchronously"), 
    HttpApiEndpoint.get("getAssociatedRecords", "/objects/:object_type/associated-records", { params: CustomObjectsGetAssociatedRecordsPathParams, query: CustomObjectsGetAssociatedRecordsQuery, success: CustomObjectsGetAssociatedRecords200 })
      .annotate(OpenApi.Identifier, "customObjects.getAssociatedRecords")
      .annotate(OpenApi.Summary, "Get the records associated with an object record")) {}

export class ObjectManagement extends HttpApi.make("ObjectManagement")
  .annotate(OpenApi.Title, "Object Management")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(CustomObjectsGroup) {}
