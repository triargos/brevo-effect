import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type ObjectsObjectTypeBatchUpsertPostRequestBodyContentApplicationJsonSchemaRecordsItems = Schema.Json;
export declare const ObjectsObjectTypeBatchUpsertPostRequestBodyContentApplicationJsonSchemaRecordsItems: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type Custom_Objects_upsertrecords_Response_202 = {
    readonly "message"?: string;
    readonly "processId"?: number;
};
export declare const Custom_Objects_upsertrecords_Response_202: Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
    readonly processId: Schema.optionalKey<Schema.Number>;
}>;
export type ObjectsObjectTypeRecordsGetParametersSort = "asc" | "desc";
export declare const ObjectsObjectTypeRecordsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type ObjectsObjectTypeRecordsGetParametersAssociation = "true" | "false";
export declare const ObjectsObjectTypeRecordsGetParametersAssociation: Schema.Literals<readonly ["true", "false"]>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf0Identifiers = {
    readonly "id"?: number;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf0Identifiers: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Int>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems0 = {
    readonly "identifiers"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf0Identifiers;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems0: Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
    }>>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf1Identifiers = {
    readonly "id"?: number;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf1Identifiers: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Int>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems1 = {
    readonly "identifiers"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItemsOneOf1Identifiers;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems1: Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
    }>>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems = ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems0 | ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems1;
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems: Schema.Union<readonly [Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
    }>>;
}>, Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
    }>>;
}>]>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems0 = {
    readonly "object_type"?: string;
    readonly "records"?: globalThis.ReadonlyArray<ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf0RecordsItems>;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems0: Schema.Struct<{
    readonly object_type: Schema.optionalKey<Schema.String>;
    readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
    }>, Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
    }>]>>>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf0Identifiers = {
    readonly "id"?: number;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf0Identifiers: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Int>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems0 = {
    readonly "identifiers"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf0Identifiers;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems0: Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
    }>>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf1Identifiers = {
    readonly "id"?: number;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf1Identifiers: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Int>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems1 = {
    readonly "identifiers"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItemsOneOf1Identifiers;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems1: Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
    }>>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems = ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems0 | ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems1;
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems: Schema.Union<readonly [Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
    }>>;
}>, Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
    }>>;
}>]>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems1 = {
    readonly "object_type"?: string;
    readonly "records"?: globalThis.ReadonlyArray<ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItemsOneOf1RecordsItems>;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems1: Schema.Struct<{
    readonly object_type: Schema.optionalKey<Schema.String>;
    readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
    }>, Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
    }>]>>>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems = ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems0 | ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems1;
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems: Schema.Union<readonly [Schema.Struct<{
    readonly object_type: Schema.optionalKey<Schema.String>;
    readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
    }>, Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
    }>]>>>;
}>, Schema.Struct<{
    readonly object_type: Schema.optionalKey<Schema.String>;
    readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
    }>, Schema.Struct<{
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
    }>]>>>;
}>]>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAttributes = {
    readonly [x: string]: Schema.Json;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAttributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsIdentifiers = {
    readonly "ext_id"?: string;
    readonly "id"?: number;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsIdentifiers: Schema.Struct<{
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Int>;
}>;
export type ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItems = {
    readonly "associations"?: globalThis.ReadonlyArray<ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAssociationsItems>;
    readonly "attributes"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsAttributes;
    readonly "createdAt"?: string;
    readonly "identifiers"?: ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItemsIdentifiers;
    readonly "updatedAt"?: string;
};
export declare const ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItems: Schema.Struct<{
    readonly associations: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly object_type: Schema.optionalKey<Schema.String>;
        readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly identifiers: Schema.optionalKey<Schema.Struct<{
                readonly id: Schema.optionalKey<Schema.Int>;
            }>>;
        }>, Schema.Struct<{
            readonly identifiers: Schema.optionalKey<Schema.Struct<{
                readonly id: Schema.optionalKey<Schema.Int>;
            }>>;
        }>]>>>;
    }>, Schema.Struct<{
        readonly object_type: Schema.optionalKey<Schema.String>;
        readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly identifiers: Schema.optionalKey<Schema.Struct<{
                readonly id: Schema.optionalKey<Schema.Int>;
            }>>;
        }>, Schema.Struct<{
            readonly identifiers: Schema.optionalKey<Schema.Struct<{
                readonly id: Schema.optionalKey<Schema.Int>;
            }>>;
        }>]>>>;
    }>]>>>;
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Custom_Objects_getrecords_Response_200 = {
    readonly "count"?: number;
    readonly "records"?: globalThis.ReadonlyArray<ObjectsObjectTypeRecordsGetResponsesContentApplicationJsonSchemaRecordsItems>;
};
export declare const Custom_Objects_getrecords_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly records: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly associations: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly object_type: Schema.optionalKey<Schema.String>;
            readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>, Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>]>>>;
        }>, Schema.Struct<{
            readonly object_type: Schema.optionalKey<Schema.String>;
            readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>, Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>]>>>;
        }>]>>>;
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type ObjectsObjectTypeBatchDeletePostRequestBodyContentApplicationJsonSchemaIdentifiers = Schema.Json | Schema.Json;
export declare const ObjectsObjectTypeBatchDeletePostRequestBodyContentApplicationJsonSchemaIdentifiers: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type Custom_Objects_batchDeleteObjectRecords_Response_202 = {
    readonly "processId"?: number;
    readonly "message"?: string;
};
export declare const Custom_Objects_batchDeleteObjectRecords_Response_202: Schema.Struct<{
    readonly processId: Schema.optionalKey<Schema.Number>;
    readonly message: Schema.optionalKey<Schema.String>;
}>;
export type ObjectsObjectTypeAssociatedRecordsGetParametersIdentifierType = "object_id" | "ext_id" | "contact_id" | "email_id" | "phone_id" | "whatsapp_id" | "landline_number_id";
export declare const ObjectsObjectTypeAssociatedRecordsGetParametersIdentifierType: Schema.Literals<readonly ["object_id", "ext_id", "contact_id", "email_id", "phone_id", "whatsapp_id", "landline_number_id"]>;
export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsSource = {
    readonly "id"?: number;
    readonly "identifier"?: string;
};
export declare const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsSource: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly identifier: Schema.optionalKey<Schema.String>;
}>;
export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObjectAttributes = {
    readonly [x: string]: Schema.Json;
};
export declare const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObjectAttributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObject = {
    readonly "attributes"?: ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObjectAttributes;
    readonly "created_at"?: string;
    readonly "ext_id"?: string;
    readonly "id"?: number;
    readonly "updated_at"?: string;
};
export declare const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObject: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly created_at: Schema.optionalKey<Schema.String>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly updated_at: Schema.optionalKey<Schema.String>;
}>;
export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItems = {
    readonly "source"?: ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsSource;
    readonly "object"?: ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItemsObject;
    readonly "type"?: string;
};
export declare const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItems: Schema.Struct<{
    readonly source: Schema.optionalKey<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly identifier: Schema.optionalKey<Schema.String>;
    }>>;
    readonly object: Schema.optionalKey<Schema.Struct<{
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly created_at: Schema.optionalKey<Schema.String>;
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly updated_at: Schema.optionalKey<Schema.String>;
    }>>;
    readonly type: Schema.optionalKey<Schema.String>;
}>;
export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItemsCode = "not_found" | "invalid_identifier" | "duplicate_identifier";
export declare const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItemsCode: Schema.Literals<readonly ["not_found", "invalid_identifier", "duplicate_identifier"]>;
export type ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItems = {
    readonly "identifier"?: string;
    readonly "code"?: ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItemsCode;
    readonly "message"?: string;
};
export declare const ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItems: Schema.Struct<{
    readonly identifier: Schema.optionalKey<Schema.String>;
    readonly code: Schema.optionalKey<Schema.Literals<readonly ["not_found", "invalid_identifier", "duplicate_identifier"]>>;
    readonly message: Schema.optionalKey<Schema.String>;
}>;
export type Custom_Objects_getAssociatedRecords_Response_200 = {
    readonly "has_more"?: boolean;
    readonly "items"?: globalThis.ReadonlyArray<ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaItemsItems>;
    readonly "offset"?: number;
    readonly "errors"?: globalThis.ReadonlyArray<ObjectsObjectTypeAssociatedRecordsGetResponsesContentApplicationJsonSchemaErrorsItems>;
};
export declare const Custom_Objects_getAssociatedRecords_Response_200: Schema.Struct<{
    readonly has_more: Schema.optionalKey<Schema.Boolean>;
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly source: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly identifier: Schema.optionalKey<Schema.String>;
        }>>;
        readonly object: Schema.optionalKey<Schema.Struct<{
            readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
            readonly created_at: Schema.optionalKey<Schema.String>;
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly updated_at: Schema.optionalKey<Schema.String>;
        }>>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly errors: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly identifier: Schema.optionalKey<Schema.String>;
        readonly code: Schema.optionalKey<Schema.Literals<readonly ["not_found", "invalid_identifier", "duplicate_identifier"]>>;
        readonly message: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type CustomObjectsUpsertrecordsPathParams = {
    readonly "object_type": string;
};
export declare const CustomObjectsUpsertrecordsPathParams: Schema.Struct<{
    readonly object_type: Schema.String;
}>;
export type CustomObjectsUpsertrecordsRequestJson = {
    readonly "records": globalThis.ReadonlyArray<ObjectsObjectTypeBatchUpsertPostRequestBodyContentApplicationJsonSchemaRecordsItems>;
};
export declare const CustomObjectsUpsertrecordsRequestJson: Schema.Struct<{
    readonly records: Schema.$Array<Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>]>>;
}>;
export type CustomObjectsUpsertrecords202 = Custom_Objects_upsertrecords_Response_202;
export declare const CustomObjectsUpsertrecords202: Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
    readonly processId: Schema.optionalKey<Schema.Number>;
}>;
export type CustomObjectsGetrecordsPathParams = {
    readonly "object_type": string;
};
export declare const CustomObjectsGetrecordsPathParams: Schema.Struct<{
    readonly object_type: Schema.String;
}>;
export type CustomObjectsGetrecordsQuery = {
    readonly "limit": number;
    readonly "page_num": number;
    readonly "sort"?: ObjectsObjectTypeRecordsGetParametersSort;
    readonly "association"?: ObjectsObjectTypeRecordsGetParametersAssociation;
};
export declare const CustomObjectsGetrecordsQuery: Schema.Struct<{
    readonly limit: Schema.Number;
    readonly page_num: Schema.Number;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ObjectsObjectTypeRecordsGetParametersSort, ObjectsObjectTypeRecordsGetParametersSort, never, never>>>;
    readonly association: Schema.optionalKey<Schema.Literals<readonly ["true", "false"]>>;
}>;
export type CustomObjectsGetrecords200 = Custom_Objects_getrecords_Response_200;
export declare const CustomObjectsGetrecords200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly records: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly associations: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly object_type: Schema.optionalKey<Schema.String>;
            readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>, Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>]>>>;
        }>, Schema.Struct<{
            readonly object_type: Schema.optionalKey<Schema.String>;
            readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>, Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>]>>>;
        }>]>>>;
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type CustomObjectsBatchDeleteObjectRecordsPathParams = {
    readonly "object_type": string;
};
export declare const CustomObjectsBatchDeleteObjectRecordsPathParams: Schema.Struct<{
    readonly object_type: Schema.String;
}>;
export type CustomObjectsBatchDeleteObjectRecordsRequestJson = {
    readonly "identifiers"?: ObjectsObjectTypeBatchDeletePostRequestBodyContentApplicationJsonSchemaIdentifiers;
};
export declare const CustomObjectsBatchDeleteObjectRecordsRequestJson: Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>>;
}>;
export type CustomObjectsBatchDeleteObjectRecords202 = Custom_Objects_batchDeleteObjectRecords_Response_202;
export declare const CustomObjectsBatchDeleteObjectRecords202: Schema.Struct<{
    readonly processId: Schema.optionalKey<Schema.Number>;
    readonly message: Schema.optionalKey<Schema.String>;
}>;
export type CustomObjectsGetAssociatedRecordsPathParams = {
    readonly "object_type": string;
};
export declare const CustomObjectsGetAssociatedRecordsPathParams: Schema.Struct<{
    readonly object_type: Schema.String;
}>;
export type CustomObjectsGetAssociatedRecordsQuery = {
    readonly "id"?: number;
    readonly "ext_id"?: string;
    readonly "email"?: string;
    readonly "sms"?: string;
    readonly "identifier_type"?: ObjectsObjectTypeAssociatedRecordsGetParametersIdentifierType;
    readonly "identifier"?: globalThis.ReadonlyArray<string>;
    readonly "type"?: globalThis.ReadonlyArray<string>;
    readonly "limit"?: number;
    readonly "offset"?: number;
};
export declare const CustomObjectsGetAssociatedRecordsQuery: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly sms: Schema.optionalKey<Schema.String>;
    readonly identifier_type: Schema.optionalKey<Schema.Literals<readonly ["object_id", "ext_id", "contact_id", "email_id", "phone_id", "whatsapp_id", "landline_number_id"]>>;
    readonly identifier: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly type: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>;
export type CustomObjectsGetAssociatedRecords200 = Custom_Objects_getAssociatedRecords_Response_200;
export declare const CustomObjectsGetAssociatedRecords200: Schema.Struct<{
    readonly has_more: Schema.optionalKey<Schema.Boolean>;
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly source: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly identifier: Schema.optionalKey<Schema.String>;
        }>>;
        readonly object: Schema.optionalKey<Schema.Struct<{
            readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
            readonly created_at: Schema.optionalKey<Schema.String>;
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly updated_at: Schema.optionalKey<Schema.String>;
        }>>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly errors: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly identifier: Schema.optionalKey<Schema.String>;
        readonly code: Schema.optionalKey<Schema.Literals<readonly ["not_found", "invalid_identifier", "duplicate_identifier"]>>;
        readonly message: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const CustomObjectsGroup_base: HttpApiGroup.HttpApiGroup<"customObjects", HttpApiEndpoint.HttpApiEndpoint<"batchDeleteObjectRecords", "POST", "/objects/:object_type/batch/delete", Schema.toCodecStringTree<Schema.Struct<{
    readonly object_type: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly identifiers: Schema.optionalKey<Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly processId: Schema.optionalKey<Schema.Number>;
    readonly message: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAssociatedRecords", "GET", "/objects/:object_type/associated-records", Schema.toCodecStringTree<Schema.Struct<{
    readonly object_type: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly sms: Schema.optionalKey<Schema.String>;
    readonly identifier_type: Schema.optionalKey<Schema.Literals<readonly ["object_id", "ext_id", "contact_id", "email_id", "phone_id", "whatsapp_id", "landline_number_id"]>>;
    readonly identifier: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly type: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly has_more: Schema.optionalKey<Schema.Boolean>;
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly source: Schema.optionalKey<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly identifier: Schema.optionalKey<Schema.String>;
        }>>;
        readonly object: Schema.optionalKey<Schema.Struct<{
            readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
            readonly created_at: Schema.optionalKey<Schema.String>;
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly updated_at: Schema.optionalKey<Schema.String>;
        }>>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly errors: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly identifier: Schema.optionalKey<Schema.String>;
        readonly code: Schema.optionalKey<Schema.Literals<readonly ["not_found", "invalid_identifier", "duplicate_identifier"]>>;
        readonly message: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getrecords", "GET", "/objects/:object_type/records", Schema.toCodecStringTree<Schema.Struct<{
    readonly object_type: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.Number;
    readonly page_num: Schema.Number;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ObjectsObjectTypeRecordsGetParametersSort, ObjectsObjectTypeRecordsGetParametersSort, never, never>>>;
    readonly association: Schema.optionalKey<Schema.Literals<readonly ["true", "false"]>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly records: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly associations: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly object_type: Schema.optionalKey<Schema.String>;
            readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>, Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>]>>>;
        }>, Schema.Struct<{
            readonly object_type: Schema.optionalKey<Schema.String>;
            readonly records: Schema.optionalKey<Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>, Schema.Struct<{
                readonly identifiers: Schema.optionalKey<Schema.Struct<{
                    readonly id: Schema.optionalKey<Schema.Int>;
                }>>;
            }>]>>>;
        }>]>>>;
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Int>;
        }>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"upsertrecords", "POST", "/objects/:object_type/batch/upsert", Schema.toCodecStringTree<Schema.Struct<{
    readonly object_type: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly records: Schema.$Array<Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
    readonly processId: Schema.optionalKey<Schema.Number>;
}>>, never, never, never>, false>;
declare class CustomObjectsGroup extends CustomObjectsGroup_base {
}
declare const ObjectManagement_base: HttpApi.HttpApi<"ObjectManagement", typeof CustomObjectsGroup>;
export declare class ObjectManagement extends ObjectManagement_base {
}
export {};
