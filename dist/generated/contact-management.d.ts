import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type ContactsAttributesAttributeCategoryAttributeNamePutParametersAttributeCategory = "category" | "calculated" | "global" | "normal";
export declare const ContactsAttributesAttributeCategoryAttributeNamePutParametersAttributeCategory: Schema.Literals<readonly ["category", "calculated", "global", "normal"]>;
export type ContactsAttributesAttributeCategoryAttributeNamePutRequestBodyContentApplicationJsonSchemaEnumerationItems = {
    readonly "label": string;
    readonly "value": number;
};
export declare const ContactsAttributesAttributeCategoryAttributeNamePutRequestBodyContentApplicationJsonSchemaEnumerationItems: Schema.Struct<{
    readonly label: Schema.String;
    readonly value: Schema.Int;
}>;
export type ContactsAttributesAttributeCategoryAttributeNamePostParametersAttributeCategory = "normal" | "transactional" | "category" | "calculated" | "global";
export declare const ContactsAttributesAttributeCategoryAttributeNamePostParametersAttributeCategory: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
export type ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaEnumerationItems = {
    readonly "label": string;
    readonly "value": number;
};
export declare const ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaEnumerationItems: Schema.Struct<{
    readonly label: Schema.String;
    readonly value: Schema.Int;
}>;
export type ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaType = "text" | "date" | "float" | "boolean" | "id" | "category" | "multiple-choice" | "user";
export declare const ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaType: Schema.Literals<readonly ["text", "date", "float", "boolean", "id", "category", "multiple-choice", "user"]>;
export type Contacts_createAttribute_Response_201 = {
    readonly [x: string]: Schema.Json;
};
export declare const Contacts_createAttribute_Response_201: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsAttributesAttributeCategoryAttributeNameDeleteParametersAttributeCategory = "normal" | "transactional" | "category" | "calculated" | "global";
export declare const ContactsAttributesAttributeCategoryAttributeNameDeleteParametersAttributeCategory: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
export type ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsCategory = "normal" | "transactional" | "category" | "calculated" | "global";
export declare const ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsCategory: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
export type ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsEnumerationItems = {
    readonly "label": string;
    readonly "value": number;
    readonly "valueStr": string;
};
export declare const ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsEnumerationItems: Schema.Struct<{
    readonly label: Schema.String;
    readonly value: Schema.Number;
    readonly valueStr: Schema.String;
}>;
export type ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsType = "text" | "date" | "float" | "id" | "boolean" | "multiple-choice" | "user";
export declare const ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsType: Schema.Literals<readonly ["text", "date", "float", "id", "boolean", "multiple-choice", "user"]>;
export type ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItems = {
    readonly "calculatedValue"?: string;
    readonly "category": ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsCategory;
    readonly "enumeration"?: globalThis.ReadonlyArray<ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsEnumerationItems>;
    readonly "multiCategoryOptions"?: globalThis.ReadonlyArray<string>;
    readonly "name": string;
    readonly "type"?: ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsType;
};
export declare const ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItems: Schema.Struct<{
    readonly calculatedValue: Schema.optionalKey<Schema.String>;
    readonly category: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
    readonly enumeration: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly label: Schema.String;
        readonly value: Schema.Number;
        readonly valueStr: Schema.String;
    }>>>;
    readonly multiCategoryOptions: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly name: Schema.String;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["text", "date", "float", "id", "boolean", "multiple-choice", "user"]>>;
}>;
export type Contacts_getAttributes_Response_200 = {
    readonly "attributes": globalThis.ReadonlyArray<ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItems>;
};
export declare const Contacts_getAttributes_Response_200: Schema.Struct<{
    readonly attributes: Schema.$Array<Schema.Struct<{
        readonly calculatedValue: Schema.optionalKey<Schema.String>;
        readonly category: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
        readonly enumeration: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly label: Schema.String;
            readonly value: Schema.Number;
            readonly valueStr: Schema.String;
        }>>>;
        readonly multiCategoryOptions: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly name: Schema.String;
        readonly type: Schema.optionalKey<Schema.Literals<readonly ["text", "date", "float", "id", "boolean", "multiple-choice", "user"]>>;
    }>>;
}>;
export type ContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionDeleteParametersAttributeType = "multiple-choice";
export declare const ContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionDeleteParametersAttributeType: Schema.Literal<"multiple-choice">;
export type ContactsListsGetParametersSort = "asc" | "desc";
export declare const ContactsListsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type ContactsListsGetResponsesContentApplicationJsonSchemaListsItems = {
    readonly "id": number;
    readonly "name": string;
    readonly "totalBlacklisted": number;
    readonly "totalSubscribers": number;
    readonly "uniqueSubscribers": number;
    readonly "folderId": number;
};
export declare const ContactsListsGetResponsesContentApplicationJsonSchemaListsItems: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly totalBlacklisted: Schema.Number;
    readonly totalSubscribers: Schema.Number;
    readonly uniqueSubscribers: Schema.Number;
    readonly folderId: Schema.Number;
}>;
export type Contacts_getLists_Response_200 = {
    readonly "count"?: number;
    readonly "lists"?: globalThis.ReadonlyArray<ContactsListsGetResponsesContentApplicationJsonSchemaListsItems>;
};
export declare const Contacts_getLists_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly lists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly totalBlacklisted: Schema.Number;
        readonly totalSubscribers: Schema.Number;
        readonly uniqueSubscribers: Schema.Number;
        readonly folderId: Schema.Number;
    }>>>;
}>;
export type Contacts_createList_Response_201 = {
    readonly "id": number;
};
export declare const Contacts_createList_Response_201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type GetCampaignStats = {
    readonly "appleMppOpens": number | null;
    readonly "clickers": number | null;
    readonly "complaints": number | null;
    readonly "deferred"?: number;
    readonly "delivered": number | null;
    readonly "estimatedViews"?: number;
    readonly "hardBounces": number | null;
    readonly "listId"?: number;
    readonly "opensRate": string | null;
    readonly "returnBounce"?: number;
    readonly "sent": number | null;
    readonly "softBounces": number | null;
    readonly "trackableViews": number | null;
    readonly "trackableViewsRate"?: string;
    readonly "uniqueClicks": number | null;
    readonly "uniqueViews": number | null;
    readonly "unsubscriptions": number | null;
    readonly "viewed": number | null;
};
export declare const GetCampaignStats: Schema.Struct<{
    readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly deferred: Schema.optionalKey<Schema.Number>;
    readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly estimatedViews: Schema.optionalKey<Schema.Number>;
    readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly listId: Schema.optionalKey<Schema.Number>;
    readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
    readonly returnBounce: Schema.optionalKey<Schema.Number>;
    readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
    readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
}>;
export type ContactsListsListIdGetResponsesContentApplicationJsonSchemaCampaignStatsItems = {
    readonly "campaignId": number;
    readonly "stats": GetCampaignStats;
};
export declare const ContactsListsListIdGetResponsesContentApplicationJsonSchemaCampaignStatsItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly stats: Schema.Struct<{
        readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly deferred: Schema.optionalKey<Schema.Number>;
        readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly estimatedViews: Schema.optionalKey<Schema.Number>;
        readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly listId: Schema.optionalKey<Schema.Number>;
        readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
        readonly returnBounce: Schema.optionalKey<Schema.Number>;
        readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
        readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    }>;
}>;
export type Contacts_getList_Response_200 = {
    readonly "id": number;
    readonly "name": string;
    readonly "totalBlacklisted": number;
    readonly "totalSubscribers": number;
    readonly "uniqueSubscribers": number;
    readonly "campaignStats"?: globalThis.ReadonlyArray<ContactsListsListIdGetResponsesContentApplicationJsonSchemaCampaignStatsItems>;
    readonly "createdAt": string;
    readonly "dynamicList"?: boolean;
    readonly "folderId": number;
};
export declare const Contacts_getList_Response_200: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly totalBlacklisted: Schema.Number;
    readonly totalSubscribers: Schema.Number;
    readonly uniqueSubscribers: Schema.Number;
    readonly campaignStats: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly stats: Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>;
    }>>>;
    readonly createdAt: Schema.String;
    readonly dynamicList: Schema.optionalKey<Schema.Boolean>;
    readonly folderId: Schema.Number;
}>;
export type ContactsListsListIdContactsGetParametersSort = "asc" | "desc";
export declare const ContactsListsListIdContactsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type GetContactDetailsAttributes = {
    readonly [x: string]: Schema.Json;
};
export declare const GetContactDetailsAttributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ConsentGroupItemStatus = "subscribed" | "unsubscribed";
export declare const ConsentGroupItemStatus: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
export type ConsentGroupItem = {
    readonly "id": number;
    readonly "status": ConsentGroupItemStatus;
};
export declare const ConsentGroupItem: Schema.Struct<{
    readonly id: Schema.Number;
    readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
}>;
export type GetContactDetails = {
    readonly "attributes": GetContactDetailsAttributes;
    readonly "createdAt": string;
    readonly "email"?: string;
    readonly "emailBlacklisted": boolean;
    readonly "id": number;
    readonly "listIds": globalThis.ReadonlyArray<number>;
    readonly "listUnsubscribed"?: globalThis.ReadonlyArray<number>;
    readonly "modifiedAt": string;
    readonly "smsBlacklisted": boolean;
    readonly "whatsappBlacklisted": boolean;
    readonly "consentGroups"?: globalThis.ReadonlyArray<ConsentGroupItem>;
};
export declare const GetContactDetails: Schema.Struct<{
    readonly attributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly createdAt: Schema.String;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly emailBlacklisted: Schema.Boolean;
    readonly id: Schema.Number;
    readonly listIds: Schema.$Array<Schema.Number>;
    readonly listUnsubscribed: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly modifiedAt: Schema.String;
    readonly smsBlacklisted: Schema.Boolean;
    readonly whatsappBlacklisted: Schema.Boolean;
    readonly consentGroups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
    }>>>;
}>;
export type GetContacts = {
    readonly "contacts": globalThis.ReadonlyArray<GetContactDetails>;
    readonly "count": number;
};
export declare const GetContacts: Schema.Struct<{
    readonly contacts: Schema.$Array<Schema.Struct<{
        readonly attributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
        readonly createdAt: Schema.String;
        readonly email: Schema.optionalKey<Schema.String>;
        readonly emailBlacklisted: Schema.Boolean;
        readonly id: Schema.Number;
        readonly listIds: Schema.$Array<Schema.Number>;
        readonly listUnsubscribed: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly modifiedAt: Schema.String;
        readonly smsBlacklisted: Schema.Boolean;
        readonly whatsappBlacklisted: Schema.Boolean;
        readonly consentGroups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.Number;
            readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
        }>>>;
    }>>;
    readonly count: Schema.Number;
}>;
export type Contacts_removeContactFromList_Request = Schema.Json | Schema.Json | Schema.Json | Schema.Json;
export declare const Contacts_removeContactFromList_Request: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type PostContactInfoContactsFailure = globalThis.ReadonlyArray<string> | globalThis.ReadonlyArray<number>;
export declare const PostContactInfoContactsFailure: Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>;
export type PostContactInfoContactsSuccess = globalThis.ReadonlyArray<string> | globalThis.ReadonlyArray<number>;
export declare const PostContactInfoContactsSuccess: Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>;
export type PostContactInfoContacts = {
    readonly "failure"?: PostContactInfoContactsFailure;
    readonly "processId"?: number;
    readonly "success"?: PostContactInfoContactsSuccess;
    readonly "total"?: number;
};
export declare const PostContactInfoContacts: Schema.Struct<{
    readonly failure: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
    readonly processId: Schema.optionalKey<Schema.Number>;
    readonly success: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
    readonly total: Schema.optionalKey<Schema.Number>;
}>;
export type PostContactInfo = {
    readonly "contacts": PostContactInfoContacts;
};
export declare const PostContactInfo: Schema.Struct<{
    readonly contacts: Schema.Struct<{
        readonly failure: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
        readonly processId: Schema.optionalKey<Schema.Number>;
        readonly success: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
        readonly total: Schema.optionalKey<Schema.Number>;
    }>;
}>;
export type Contacts_addContactToList_Request = Schema.Json | Schema.Json | Schema.Json;
export declare const Contacts_addContactToList_Request: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type ContactsFoldersGetParametersSort = "asc" | "desc";
export declare const ContactsFoldersGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type GetFolder = {
    readonly "id": number;
    readonly "name": string;
    readonly "totalBlacklisted": number;
    readonly "totalSubscribers": number;
    readonly "uniqueSubscribers": number;
};
export declare const GetFolder: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly totalBlacklisted: Schema.Number;
    readonly totalSubscribers: Schema.Number;
    readonly uniqueSubscribers: Schema.Number;
}>;
export type Contacts_getFolders_Response_200 = {
    readonly "count"?: number;
    readonly "folders"?: globalThis.ReadonlyArray<GetFolder>;
};
export declare const Contacts_getFolders_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly folders: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly totalBlacklisted: Schema.Number;
        readonly totalSubscribers: Schema.Number;
        readonly uniqueSubscribers: Schema.Number;
    }>>>;
}>;
export type CreateUpdateFolder = {
    readonly "name"?: string;
};
export declare const CreateUpdateFolder: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type Contacts_createFolder_Response_201 = {
    readonly "id": number;
};
export declare const Contacts_createFolder_Response_201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type ContactsFoldersFolderIdListsGetParametersSort = "asc" | "desc";
export declare const ContactsFoldersFolderIdListsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type GetList = {
    readonly "id": number;
    readonly "name": string;
    readonly "totalBlacklisted": number;
    readonly "totalSubscribers": number;
    readonly "uniqueSubscribers": number;
};
export declare const GetList: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly totalBlacklisted: Schema.Number;
    readonly totalSubscribers: Schema.Number;
    readonly uniqueSubscribers: Schema.Number;
}>;
export type Contacts_getFolderLists_Response_200 = {
    readonly "count"?: number;
    readonly "lists"?: globalThis.ReadonlyArray<GetList>;
};
export declare const Contacts_getFolderLists_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly lists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly totalBlacklisted: Schema.Number;
        readonly totalSubscribers: Schema.Number;
        readonly uniqueSubscribers: Schema.Number;
    }>>>;
}>;
export type ContactsGetParametersSort = "asc" | "desc";
export declare const ContactsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type ContactsPostRequestBodyContentApplicationJsonSchemaAttributes = number | number | string | boolean | globalThis.ReadonlyArray<string>;
export declare const ContactsPostRequestBodyContentApplicationJsonSchemaAttributes: Schema.Union<readonly [Schema.Number, Schema.Int, Schema.String, Schema.Boolean, Schema.$Array<Schema.String>]>;
export type Contacts_createContact_Response_201 = {
    readonly "id"?: number;
};
export declare const Contacts_createContact_Response_201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
}>;
export type ContactsDoubleOptinConfirmationPostRequestBodyContentApplicationJsonSchemaAttributes = number | string | boolean | globalThis.ReadonlyArray<string>;
export declare const ContactsDoubleOptinConfirmationPostRequestBodyContentApplicationJsonSchemaAttributes: Schema.Union<readonly [Schema.Number, Schema.String, Schema.Boolean, Schema.$Array<Schema.String>]>;
export type Contacts_createDoiContact_Response_201 = {
    readonly [x: string]: Schema.Json;
};
export declare const Contacts_createDoiContact_Response_201: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsIdentifierGetParametersIdentifier = string | number;
export declare const ContactsIdentifierGetParametersIdentifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
export type ContactsIdentifierGetParametersIdentifierType = "email_id" | "phone_id" | "contact_id" | "ext_id" | "whatsapp_id" | "landline_number_id";
export declare const ContactsIdentifierGetParametersIdentifierType: Schema.Literals<readonly ["email_id", "phone_id", "contact_id", "ext_id", "whatsapp_id", "landline_number_id"]>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaAttributes = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaAttributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItemsLinksItems = {
    readonly "count": number;
    readonly "eventTime": string;
    readonly "ip": string;
    readonly "url": string;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItemsLinksItems: Schema.Struct<{
    readonly count: Schema.Number;
    readonly eventTime: Schema.String;
    readonly ip: Schema.String;
    readonly url: Schema.String;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItems = {
    readonly "campaignId": number;
    readonly "links": globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItemsLinksItems>;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly links: Schema.$Array<Schema.Struct<{
        readonly count: Schema.Number;
        readonly eventTime: Schema.String;
        readonly ip: Schema.String;
        readonly url: Schema.String;
    }>>;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsComplaintsItems = {
    readonly "campaignId": number;
    readonly "eventTime": string;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsComplaintsItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly eventTime: Schema.String;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsDeliveredItems = {
    readonly "campaignId": number;
    readonly "eventTime": string;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsDeliveredItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly eventTime: Schema.String;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsHardBouncesItems = {
    readonly "campaignId": number;
    readonly "eventTime": string;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsHardBouncesItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly eventTime: Schema.String;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsMessagesSentItems = {
    readonly "campaignId": number;
    readonly "eventTime": string;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsMessagesSentItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly eventTime: Schema.String;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsOpenedItems = {
    readonly "campaignId": number;
    readonly "count": number;
    readonly "eventTime": string;
    readonly "ip": string;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsOpenedItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly count: Schema.Number;
    readonly eventTime: Schema.String;
    readonly ip: Schema.String;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsSoftBouncesItems = {
    readonly "campaignId": number;
    readonly "eventTime": string;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsSoftBouncesItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly eventTime: Schema.String;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsTransacAttributesItems = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsTransacAttributesItems: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsAdminUnsubscriptionItems = {
    readonly "eventTime": string;
    readonly "ip"?: string;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsAdminUnsubscriptionItems: Schema.Struct<{
    readonly eventTime: Schema.String;
    readonly ip: Schema.optionalKey<Schema.String>;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsUserUnsubscriptionItems = {
    readonly "campaignId": number | null;
    readonly "eventTime": string;
    readonly "ip"?: string;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsUserUnsubscriptionItems: Schema.Struct<{
    readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly eventTime: Schema.String;
    readonly ip: Schema.optionalKey<Schema.String>;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptions = {
    readonly "adminUnsubscription": globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsAdminUnsubscriptionItems>;
    readonly "userUnsubscription": globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsUserUnsubscriptionItems>;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptions: Schema.Struct<{
    readonly adminUnsubscription: Schema.$Array<Schema.Struct<{
        readonly eventTime: Schema.String;
        readonly ip: Schema.optionalKey<Schema.String>;
    }>>;
    readonly userUnsubscription: Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly eventTime: Schema.String;
        readonly ip: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatistics = {
    readonly "clicked"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItems>;
    readonly "complaints"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsComplaintsItems>;
    readonly "delivered"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsDeliveredItems>;
    readonly "hardBounces"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsHardBouncesItems>;
    readonly "messagesSent"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsMessagesSentItems>;
    readonly "opened"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsOpenedItems>;
    readonly "softBounces"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsSoftBouncesItems>;
    readonly "transacAttributes"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsTransacAttributesItems>;
    readonly "unsubscriptions"?: ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptions;
};
export declare const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatistics: Schema.Struct<{
    readonly clicked: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly links: Schema.$Array<Schema.Struct<{
            readonly count: Schema.Number;
            readonly eventTime: Schema.String;
            readonly ip: Schema.String;
            readonly url: Schema.String;
        }>>;
    }>>>;
    readonly complaints: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly delivered: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly hardBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly messagesSent: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly opened: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly count: Schema.Number;
        readonly eventTime: Schema.String;
        readonly ip: Schema.String;
    }>>>;
    readonly softBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly transacAttributes: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
    readonly unsubscriptions: Schema.optionalKey<Schema.Struct<{
        readonly adminUnsubscription: Schema.$Array<Schema.Struct<{
            readonly eventTime: Schema.String;
            readonly ip: Schema.optionalKey<Schema.String>;
        }>>;
        readonly userUnsubscription: Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly eventTime: Schema.String;
            readonly ip: Schema.optionalKey<Schema.String>;
        }>>;
    }>>;
}>;
export type Contacts_getContactInfo_Response_200 = {
    readonly "attributes": ContactsIdentifierGetResponsesContentApplicationJsonSchemaAttributes;
    readonly "createdAt": string;
    readonly "email"?: string;
    readonly "emailBlacklisted": boolean;
    readonly "id": number;
    readonly "listIds": globalThis.ReadonlyArray<number>;
    readonly "listUnsubscribed"?: globalThis.ReadonlyArray<number>;
    readonly "modifiedAt": string;
    readonly "smsBlacklisted": boolean;
    readonly "whatsappBlacklisted": boolean;
    readonly "consentGroups"?: globalThis.ReadonlyArray<ConsentGroupItem>;
    readonly "statistics": ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatistics;
};
export declare const Contacts_getContactInfo_Response_200: Schema.Struct<{
    readonly attributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly createdAt: Schema.String;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly emailBlacklisted: Schema.Boolean;
    readonly id: Schema.Number;
    readonly listIds: Schema.$Array<Schema.Number>;
    readonly listUnsubscribed: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly modifiedAt: Schema.String;
    readonly smsBlacklisted: Schema.Boolean;
    readonly whatsappBlacklisted: Schema.Boolean;
    readonly consentGroups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
    }>>>;
    readonly statistics: Schema.Struct<{
        readonly clicked: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly links: Schema.$Array<Schema.Struct<{
                readonly count: Schema.Number;
                readonly eventTime: Schema.String;
                readonly ip: Schema.String;
                readonly url: Schema.String;
            }>>;
        }>>>;
        readonly complaints: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly delivered: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly hardBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly messagesSent: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly opened: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly count: Schema.Number;
            readonly eventTime: Schema.String;
            readonly ip: Schema.String;
        }>>>;
        readonly softBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly transacAttributes: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
        readonly unsubscriptions: Schema.optionalKey<Schema.Struct<{
            readonly adminUnsubscription: Schema.$Array<Schema.Struct<{
                readonly eventTime: Schema.String;
                readonly ip: Schema.optionalKey<Schema.String>;
            }>>;
            readonly userUnsubscription: Schema.$Array<Schema.Struct<{
                readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly eventTime: Schema.String;
                readonly ip: Schema.optionalKey<Schema.String>;
            }>>;
        }>>;
    }>;
}>;
export type ContactsIdentifierPutParametersIdentifier = string | number;
export declare const ContactsIdentifierPutParametersIdentifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
export type ContactsIdentifierPutParametersIdentifierType = "email_id" | "contact_id" | "ext_id" | "phone_id" | "whatsapp_id" | "landline_number_id";
export declare const ContactsIdentifierPutParametersIdentifierType: Schema.Literals<readonly ["email_id", "contact_id", "ext_id", "phone_id", "whatsapp_id", "landline_number_id"]>;
export type ContactsIdentifierPutRequestBodyContentApplicationJsonSchemaAttributes = number | number | string | boolean | globalThis.ReadonlyArray<string>;
export declare const ContactsIdentifierPutRequestBodyContentApplicationJsonSchemaAttributes: Schema.Union<readonly [Schema.Number, Schema.Int, Schema.String, Schema.Boolean, Schema.$Array<Schema.String>]>;
export type ContactsIdentifierDeleteParametersIdentifier = string | number;
export declare const ContactsIdentifierDeleteParametersIdentifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
export type ContactsIdentifierDeleteParametersIdentifierType = "email_id" | "contact_id" | "ext_id" | "phone_id" | "whatsapp_id" | "landline_number_id";
export declare const ContactsIdentifierDeleteParametersIdentifierType: Schema.Literals<readonly ["email_id", "contact_id", "ext_id", "phone_id", "whatsapp_id", "landline_number_id"]>;
export type ContactsIdentifierCampaignStatsGetParametersIdentifier = string | number;
export declare const ContactsIdentifierCampaignStatsGetParametersIdentifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItemsLinksItems = {
    readonly "count": number;
    readonly "eventTime": string;
    readonly "ip": string;
    readonly "url": string;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItemsLinksItems: Schema.Struct<{
    readonly count: Schema.Number;
    readonly eventTime: Schema.String;
    readonly ip: Schema.String;
    readonly url: Schema.String;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItems = {
    readonly "campaignId": number;
    readonly "links": globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItemsLinksItems>;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly links: Schema.$Array<Schema.Struct<{
        readonly count: Schema.Number;
        readonly eventTime: Schema.String;
        readonly ip: Schema.String;
        readonly url: Schema.String;
    }>>;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaComplaintsItems = {
    readonly "campaignId": number;
    readonly "eventTime": string;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaComplaintsItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly eventTime: Schema.String;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaDeliveredItems = {
    readonly "campaignId": number;
    readonly "eventTime": string;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaDeliveredItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly eventTime: Schema.String;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaHardBouncesItems = {
    readonly "campaignId": number;
    readonly "eventTime": string;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaHardBouncesItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly eventTime: Schema.String;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaMessagesSentItems = {
    readonly "campaignId": number;
    readonly "eventTime": string;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaMessagesSentItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly eventTime: Schema.String;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaOpenedItems = {
    readonly "campaignId": number;
    readonly "count": number;
    readonly "eventTime": string;
    readonly "ip": string;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaOpenedItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly count: Schema.Number;
    readonly eventTime: Schema.String;
    readonly ip: Schema.String;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaSoftBouncesItems = {
    readonly "campaignId": number;
    readonly "eventTime": string;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaSoftBouncesItems: Schema.Struct<{
    readonly campaignId: Schema.Number;
    readonly eventTime: Schema.String;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaTransacAttributesItems = {
    readonly "orderDate": string;
    readonly "orderId": number;
    readonly "orderPrice": string;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaTransacAttributesItems: Schema.Struct<{
    readonly orderDate: Schema.String;
    readonly orderId: Schema.Number;
    readonly orderPrice: Schema.String;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsAdminUnsubscriptionItems = {
    readonly "eventTime": string;
    readonly "ip"?: string;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsAdminUnsubscriptionItems: Schema.Struct<{
    readonly eventTime: Schema.String;
    readonly ip: Schema.optionalKey<Schema.String>;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsUserUnsubscriptionItems = {
    readonly "campaignId": number | null;
    readonly "eventTime": string;
    readonly "ip"?: string;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsUserUnsubscriptionItems: Schema.Struct<{
    readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly eventTime: Schema.String;
    readonly ip: Schema.optionalKey<Schema.String>;
}>;
export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptions = {
    readonly "adminUnsubscription": globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsAdminUnsubscriptionItems>;
    readonly "userUnsubscription": globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsUserUnsubscriptionItems>;
};
export declare const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptions: Schema.Struct<{
    readonly adminUnsubscription: Schema.$Array<Schema.Struct<{
        readonly eventTime: Schema.String;
        readonly ip: Schema.optionalKey<Schema.String>;
    }>>;
    readonly userUnsubscription: Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly eventTime: Schema.String;
        readonly ip: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type Contacts_getContactStats_Response_200 = {
    readonly "clicked"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItems>;
    readonly "complaints"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaComplaintsItems>;
    readonly "delivered"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaDeliveredItems>;
    readonly "hardBounces"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaHardBouncesItems>;
    readonly "messagesSent"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaMessagesSentItems>;
    readonly "opened"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaOpenedItems>;
    readonly "softBounces"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaSoftBouncesItems>;
    readonly "transacAttributes"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaTransacAttributesItems>;
    readonly "unsubscriptions"?: ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptions;
};
export declare const Contacts_getContactStats_Response_200: Schema.Struct<{
    readonly clicked: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly links: Schema.$Array<Schema.Struct<{
            readonly count: Schema.Number;
            readonly eventTime: Schema.String;
            readonly ip: Schema.String;
            readonly url: Schema.String;
        }>>;
    }>>>;
    readonly complaints: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly delivered: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly hardBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly messagesSent: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly opened: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly count: Schema.Number;
        readonly eventTime: Schema.String;
        readonly ip: Schema.String;
    }>>>;
    readonly softBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly transacAttributes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly orderDate: Schema.String;
        readonly orderId: Schema.Number;
        readonly orderPrice: Schema.String;
    }>>>;
    readonly unsubscriptions: Schema.optionalKey<Schema.Struct<{
        readonly adminUnsubscription: Schema.$Array<Schema.Struct<{
            readonly eventTime: Schema.String;
            readonly ip: Schema.optionalKey<Schema.String>;
        }>>;
        readonly userUnsubscription: Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly eventTime: Schema.String;
            readonly ip: Schema.optionalKey<Schema.String>;
        }>>;
    }>>;
}>;
export type ContactsSegmentsGetParametersSort = "asc" | "desc";
export declare const ContactsSegmentsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type ContactsSegmentsGetResponsesContentApplicationJsonSchemaSegmentsItems = {
    readonly "categoryName": string;
    readonly "id": number;
    readonly "segmentName": string;
    readonly "updatedAt"?: string;
};
export declare const ContactsSegmentsGetResponsesContentApplicationJsonSchemaSegmentsItems: Schema.Struct<{
    readonly categoryName: Schema.String;
    readonly id: Schema.Number;
    readonly segmentName: Schema.String;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Contacts_getSegments_Response_200 = {
    readonly "count"?: number;
    readonly "segments"?: globalThis.ReadonlyArray<ContactsSegmentsGetResponsesContentApplicationJsonSchemaSegmentsItems>;
};
export declare const Contacts_getSegments_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly segments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly categoryName: Schema.String;
        readonly id: Schema.Number;
        readonly segmentName: Schema.String;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForContacts = "allContacts" | "subscribed" | "unsubscribed" | "unsubscribedPerList";
export declare const ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForContacts: Schema.Literals<readonly ["allContacts", "subscribed", "unsubscribed", "unsubscribedPerList"]>;
export type ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForEmailCampaigns = "openers" | "nonOpeners" | "clickers" | "nonClickers" | "unsubscribed" | "hardBounces" | "softBounces";
export declare const ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForEmailCampaigns: Schema.Literals<readonly ["openers", "nonOpeners", "clickers", "nonClickers", "unsubscribed", "hardBounces", "softBounces"]>;
export type ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForSmsCampaigns = "hardBounces" | "softBounces" | "unsubscribed";
export declare const ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForSmsCampaigns: Schema.Literals<readonly ["hardBounces", "softBounces", "unsubscribed"]>;
export type ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilter = {
    readonly "actionForContacts"?: ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForContacts;
    readonly "actionForEmailCampaigns"?: ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForEmailCampaigns;
    readonly "actionForSmsCampaigns"?: ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForSmsCampaigns;
    readonly "createdSince"?: string;
    readonly "emailCampaignId"?: number;
    readonly "listId"?: number;
    readonly "modifiedSince"?: string;
    readonly "segmentId"?: number;
    readonly "smsCampaignId"?: number;
};
export declare const ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilter: Schema.Struct<{
    readonly actionForContacts: Schema.optionalKey<Schema.Literals<readonly ["allContacts", "subscribed", "unsubscribed", "unsubscribedPerList"]>>;
    readonly actionForEmailCampaigns: Schema.optionalKey<Schema.Literals<readonly ["openers", "nonOpeners", "clickers", "nonClickers", "unsubscribed", "hardBounces", "softBounces"]>>;
    readonly actionForSmsCampaigns: Schema.optionalKey<Schema.Literals<readonly ["hardBounces", "softBounces", "unsubscribed"]>>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly emailCampaignId: Schema.optionalKey<Schema.Number>;
    readonly listId: Schema.optionalKey<Schema.Number>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly segmentId: Schema.optionalKey<Schema.Number>;
    readonly smsCampaignId: Schema.optionalKey<Schema.Number>;
}>;
export type Contacts_requestContactExport_Response_202 = {
    readonly "processId": number;
};
export declare const Contacts_requestContactExport_Response_202: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type ContactsImportPostRequestBodyContentApplicationJsonSchemaJsonBodyItems = {
    readonly "attributes"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "email"?: string;
};
export declare const ContactsImportPostRequestBodyContentApplicationJsonSchemaJsonBodyItems: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly email: Schema.optionalKey<Schema.String>;
}>;
export type ContactsImportPostRequestBodyContentApplicationJsonSchemaNewList = {
    readonly "folderId"?: number;
    readonly "listName"?: string;
};
export declare const ContactsImportPostRequestBodyContentApplicationJsonSchemaNewList: Schema.Struct<{
    readonly folderId: Schema.optionalKey<Schema.Number>;
    readonly listName: Schema.optionalKey<Schema.String>;
}>;
export type Contacts_importContacts_Response_202 = {
    readonly "processId": number;
};
export declare const Contacts_importContacts_Response_202: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type ContactsConsentGroupsGetParametersSignupMode = "manual" | "automatic";
export declare const ContactsConsentGroupsGetParametersSignupMode: Schema.Literals<readonly ["manual", "automatic"]>;
export type ConsentGroupSignupMode = "manual" | "automatic";
export declare const ConsentGroupSignupMode: Schema.Literals<readonly ["manual", "automatic"]>;
export type ConsentGroup = {
    readonly "id": number;
    readonly "name": string;
    readonly "description"?: string;
    readonly "signupMode": ConsentGroupSignupMode;
    readonly "contactsCount": number;
    readonly "isDefault": boolean;
    readonly "createdAt": string;
    readonly "updatedAt": string;
};
export declare const ConsentGroup: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
    readonly contactsCount: Schema.Number;
    readonly isDefault: Schema.Boolean;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
}>;
export type ConsentGroupsListResponse = {
    readonly "consentGroups": globalThis.ReadonlyArray<ConsentGroup>;
    readonly "total": number;
    readonly "limit": number;
    readonly "offset": number;
};
export declare const ConsentGroupsListResponse: Schema.Struct<{
    readonly consentGroups: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
        readonly contactsCount: Schema.Number;
        readonly isDefault: Schema.Boolean;
        readonly createdAt: Schema.String;
        readonly updatedAt: Schema.String;
    }>>;
    readonly total: Schema.Number;
    readonly limit: Schema.Number;
    readonly offset: Schema.Number;
}>;
export type CreateConsentGroupRequestSignupMode = "manual" | "automatic";
export declare const CreateConsentGroupRequestSignupMode: Schema.Literals<readonly ["manual", "automatic"]>;
export type CreateConsentGroupRequest = {
    readonly "name": string;
    readonly "description"?: string;
    readonly "signupMode": CreateConsentGroupRequestSignupMode;
    readonly "listIds"?: globalThis.ReadonlyArray<number>;
};
export declare const CreateConsentGroupRequest: Schema.Struct<{
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type UpdateConsentGroupRequestSignupMode = "manual" | "automatic";
export declare const UpdateConsentGroupRequestSignupMode: Schema.Literals<readonly ["manual", "automatic"]>;
export type UpdateConsentGroupRequest = {
    readonly "name"?: string;
    readonly "description"?: string;
    readonly "signupMode"?: UpdateConsentGroupRequestSignupMode;
};
export declare const UpdateConsentGroupRequest: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.optionalKey<Schema.Literals<readonly ["manual", "automatic"]>>;
}>;
export type ContactsUpdateAttributePathParams = {
    readonly "attributeCategory": ContactsAttributesAttributeCategoryAttributeNamePutParametersAttributeCategory;
    readonly "attributeName": string;
};
export declare const ContactsUpdateAttributePathParams: Schema.Struct<{
    readonly attributeCategory: Schema.Literals<readonly ["category", "calculated", "global", "normal"]>;
    readonly attributeName: Schema.String;
}>;
export type ContactsUpdateAttributeRequestJson = {
    readonly "enumeration"?: globalThis.ReadonlyArray<ContactsAttributesAttributeCategoryAttributeNamePutRequestBodyContentApplicationJsonSchemaEnumerationItems>;
    readonly "multiCategoryOptions"?: globalThis.ReadonlyArray<string>;
    readonly "value"?: string;
};
export declare const ContactsUpdateAttributeRequestJson: Schema.Struct<{
    readonly enumeration: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly label: Schema.String;
        readonly value: Schema.Int;
    }>>>;
    readonly multiCategoryOptions: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly value: Schema.optionalKey<Schema.String>;
}>;
export type ContactsUpdateAttribute204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsUpdateAttribute204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsCreateAttributePathParams = {
    readonly "attributeCategory": ContactsAttributesAttributeCategoryAttributeNamePostParametersAttributeCategory;
    readonly "attributeName": string;
};
export declare const ContactsCreateAttributePathParams: Schema.Struct<{
    readonly attributeCategory: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
    readonly attributeName: Schema.String;
}>;
export type ContactsCreateAttributeRequestJson = {
    readonly "enumeration"?: globalThis.ReadonlyArray<ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaEnumerationItems>;
    readonly "isRecurring"?: boolean;
    readonly "multiCategoryOptions"?: globalThis.ReadonlyArray<string>;
    readonly "type"?: ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaType;
    readonly "value"?: string;
};
export declare const ContactsCreateAttributeRequestJson: Schema.Struct<{
    readonly enumeration: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly label: Schema.String;
        readonly value: Schema.Int;
    }>>>;
    readonly isRecurring: Schema.optionalKey<Schema.Boolean>;
    readonly multiCategoryOptions: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["text", "date", "float", "boolean", "id", "category", "multiple-choice", "user"]>>;
    readonly value: Schema.optionalKey<Schema.String>;
}>;
export type ContactsCreateAttribute201 = Contacts_createAttribute_Response_201;
export declare const ContactsCreateAttribute201: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsDeleteAttributePathParams = {
    readonly "attributeCategory": ContactsAttributesAttributeCategoryAttributeNameDeleteParametersAttributeCategory;
    readonly "attributeName": string;
};
export declare const ContactsDeleteAttributePathParams: Schema.Struct<{
    readonly attributeCategory: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
    readonly attributeName: Schema.String;
}>;
export type ContactsDeleteAttribute204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsDeleteAttribute204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsGetAttributes200 = Contacts_getAttributes_Response_200;
export declare const ContactsGetAttributes200: Schema.Struct<{
    readonly attributes: Schema.$Array<Schema.Struct<{
        readonly calculatedValue: Schema.optionalKey<Schema.String>;
        readonly category: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
        readonly enumeration: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly label: Schema.String;
            readonly value: Schema.Number;
            readonly valueStr: Schema.String;
        }>>>;
        readonly multiCategoryOptions: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly name: Schema.String;
        readonly type: Schema.optionalKey<Schema.Literals<readonly ["text", "date", "float", "id", "boolean", "multiple-choice", "user"]>>;
    }>>;
}>;
export type ContactsDeleteMultiAttributeOptionsPathParams = {
    readonly "attributeType": ContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionDeleteParametersAttributeType;
    readonly "multipleChoiceAttribute": string;
    readonly "multipleChoiceAttributeOption": string;
};
export declare const ContactsDeleteMultiAttributeOptionsPathParams: Schema.Struct<{
    readonly attributeType: Schema.Literal<"multiple-choice">;
    readonly multipleChoiceAttribute: Schema.String;
    readonly multipleChoiceAttributeOption: Schema.String;
}>;
export type ContactsDeleteMultiAttributeOptions204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsDeleteMultiAttributeOptions204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsGetListsQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: ContactsListsGetParametersSort;
};
export declare const ContactsGetListsQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsListsGetParametersSort, ContactsListsGetParametersSort, never, never>>>;
}>;
export type ContactsGetLists200 = Contacts_getLists_Response_200;
export declare const ContactsGetLists200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly lists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly totalBlacklisted: Schema.Number;
        readonly totalSubscribers: Schema.Number;
        readonly uniqueSubscribers: Schema.Number;
        readonly folderId: Schema.Number;
    }>>>;
}>;
export type ContactsCreateListRequestJson = {
    readonly "folderId": number;
    readonly "name": string;
};
export declare const ContactsCreateListRequestJson: Schema.Struct<{
    readonly folderId: Schema.Number;
    readonly name: Schema.String;
}>;
export type ContactsCreateList201 = Contacts_createList_Response_201;
export declare const ContactsCreateList201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type ContactsGetListPathParams = {
    readonly "listId": number;
};
export declare const ContactsGetListPathParams: Schema.Struct<{
    readonly listId: Schema.Number;
}>;
export type ContactsGetListQuery = {
    readonly "startDate"?: string;
    readonly "endDate"?: string;
};
export declare const ContactsGetListQuery: Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
}>;
export type ContactsGetList200 = Contacts_getList_Response_200;
export declare const ContactsGetList200: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly totalBlacklisted: Schema.Number;
    readonly totalSubscribers: Schema.Number;
    readonly uniqueSubscribers: Schema.Number;
    readonly campaignStats: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly stats: Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>;
    }>>>;
    readonly createdAt: Schema.String;
    readonly dynamicList: Schema.optionalKey<Schema.Boolean>;
    readonly folderId: Schema.Number;
}>;
export type ContactsUpdateListPathParams = {
    readonly "listId": number;
};
export declare const ContactsUpdateListPathParams: Schema.Struct<{
    readonly listId: Schema.Number;
}>;
export type ContactsUpdateListRequestJson = {
    readonly "folderId"?: number;
    readonly "name"?: string;
};
export declare const ContactsUpdateListRequestJson: Schema.Struct<{
    readonly folderId: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type ContactsUpdateList204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsUpdateList204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsDeleteListPathParams = {
    readonly "listId": number;
};
export declare const ContactsDeleteListPathParams: Schema.Struct<{
    readonly listId: Schema.Number;
}>;
export type ContactsDeleteList204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsDeleteList204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsGetContactsFromListPathParams = {
    readonly "listId": number;
};
export declare const ContactsGetContactsFromListPathParams: Schema.Struct<{
    readonly listId: Schema.Number;
}>;
export type ContactsGetContactsFromListQuery = {
    readonly "modifiedSince"?: string;
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: ContactsListsListIdContactsGetParametersSort;
};
export declare const ContactsGetContactsFromListQuery: Schema.Struct<{
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsListsListIdContactsGetParametersSort, ContactsListsListIdContactsGetParametersSort, never, never>>>;
}>;
export type ContactsGetContactsFromList200 = GetContacts;
export declare const ContactsGetContactsFromList200: Schema.Struct<{
    readonly contacts: Schema.$Array<Schema.Struct<{
        readonly attributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
        readonly createdAt: Schema.String;
        readonly email: Schema.optionalKey<Schema.String>;
        readonly emailBlacklisted: Schema.Boolean;
        readonly id: Schema.Number;
        readonly listIds: Schema.$Array<Schema.Number>;
        readonly listUnsubscribed: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly modifiedAt: Schema.String;
        readonly smsBlacklisted: Schema.Boolean;
        readonly whatsappBlacklisted: Schema.Boolean;
        readonly consentGroups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.Number;
            readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
        }>>>;
    }>>;
    readonly count: Schema.Number;
}>;
export type ContactsRemoveContactFromListPathParams = {
    readonly "listId": number;
};
export declare const ContactsRemoveContactFromListPathParams: Schema.Struct<{
    readonly listId: Schema.Number;
}>;
export type ContactsRemoveContactFromListRequestJson = Contacts_removeContactFromList_Request;
export declare const ContactsRemoveContactFromListRequestJson: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type ContactsRemoveContactFromList201 = PostContactInfo;
export declare const ContactsRemoveContactFromList201: Schema.Struct<{
    readonly contacts: Schema.Struct<{
        readonly failure: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
        readonly processId: Schema.optionalKey<Schema.Number>;
        readonly success: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
        readonly total: Schema.optionalKey<Schema.Number>;
    }>;
}>;
export type ContactsAddContactToListPathParams = {
    readonly "listId": number;
};
export declare const ContactsAddContactToListPathParams: Schema.Struct<{
    readonly listId: Schema.Number;
}>;
export type ContactsAddContactToListRequestJson = Contacts_addContactToList_Request;
export declare const ContactsAddContactToListRequestJson: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type ContactsAddContactToList201 = PostContactInfo;
export declare const ContactsAddContactToList201: Schema.Struct<{
    readonly contacts: Schema.Struct<{
        readonly failure: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
        readonly processId: Schema.optionalKey<Schema.Number>;
        readonly success: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
        readonly total: Schema.optionalKey<Schema.Number>;
    }>;
}>;
export type ContactsGetFoldersQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: ContactsFoldersGetParametersSort;
};
export declare const ContactsGetFoldersQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsFoldersGetParametersSort, ContactsFoldersGetParametersSort, never, never>>>;
}>;
export type ContactsGetFolders200 = Contacts_getFolders_Response_200;
export declare const ContactsGetFolders200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly folders: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly totalBlacklisted: Schema.Number;
        readonly totalSubscribers: Schema.Number;
        readonly uniqueSubscribers: Schema.Number;
    }>>>;
}>;
export type ContactsCreateFolderRequestJson = CreateUpdateFolder;
export declare const ContactsCreateFolderRequestJson: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type ContactsCreateFolder201 = Contacts_createFolder_Response_201;
export declare const ContactsCreateFolder201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type ContactsGetFolderPathParams = {
    readonly "folderId": number;
};
export declare const ContactsGetFolderPathParams: Schema.Struct<{
    readonly folderId: Schema.Number;
}>;
export type ContactsGetFolder200 = GetFolder;
export declare const ContactsGetFolder200: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly totalBlacklisted: Schema.Number;
    readonly totalSubscribers: Schema.Number;
    readonly uniqueSubscribers: Schema.Number;
}>;
export type ContactsUpdateFolderPathParams = {
    readonly "folderId": number;
};
export declare const ContactsUpdateFolderPathParams: Schema.Struct<{
    readonly folderId: Schema.Number;
}>;
export type ContactsUpdateFolderRequestJson = CreateUpdateFolder;
export declare const ContactsUpdateFolderRequestJson: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type ContactsUpdateFolder204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsUpdateFolder204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsDeleteFolderPathParams = {
    readonly "folderId": number;
};
export declare const ContactsDeleteFolderPathParams: Schema.Struct<{
    readonly folderId: Schema.Number;
}>;
export type ContactsDeleteFolder204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsDeleteFolder204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsGetFolderListsPathParams = {
    readonly "folderId": number;
};
export declare const ContactsGetFolderListsPathParams: Schema.Struct<{
    readonly folderId: Schema.Number;
}>;
export type ContactsGetFolderListsQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: ContactsFoldersFolderIdListsGetParametersSort;
};
export declare const ContactsGetFolderListsQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsFoldersFolderIdListsGetParametersSort, ContactsFoldersFolderIdListsGetParametersSort, never, never>>>;
}>;
export type ContactsGetFolderLists200 = Contacts_getFolderLists_Response_200;
export declare const ContactsGetFolderLists200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly lists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly totalBlacklisted: Schema.Number;
        readonly totalSubscribers: Schema.Number;
        readonly uniqueSubscribers: Schema.Number;
    }>>>;
}>;
export type ContactsGetContactsQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "modifiedSince"?: string;
    readonly "createdSince"?: string;
    readonly "sort"?: ContactsGetParametersSort;
    readonly "ids"?: globalThis.ReadonlyArray<number>;
    readonly "segmentId"?: number;
    readonly "listIds"?: globalThis.ReadonlyArray<number>;
    readonly "filter"?: string;
};
export declare const ContactsGetContactsQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsGetParametersSort, ContactsGetParametersSort, never, never>>>;
    readonly ids: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly segmentId: Schema.optionalKey<Schema.Number>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly filter: Schema.optionalKey<Schema.String>;
}>;
export type ContactsGetContacts200 = GetContacts;
export declare const ContactsGetContacts200: Schema.Struct<{
    readonly contacts: Schema.$Array<Schema.Struct<{
        readonly attributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
        readonly createdAt: Schema.String;
        readonly email: Schema.optionalKey<Schema.String>;
        readonly emailBlacklisted: Schema.Boolean;
        readonly id: Schema.Number;
        readonly listIds: Schema.$Array<Schema.Number>;
        readonly listUnsubscribed: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly modifiedAt: Schema.String;
        readonly smsBlacklisted: Schema.Boolean;
        readonly whatsappBlacklisted: Schema.Boolean;
        readonly consentGroups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.Number;
            readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
        }>>>;
    }>>;
    readonly count: Schema.Number;
}>;
export type ContactsCreateContactRequestJson = {
    readonly "attributes"?: {
        readonly [x: string]: ContactsPostRequestBodyContentApplicationJsonSchemaAttributes;
    };
    readonly "email"?: string;
    readonly "emailBlacklisted"?: boolean;
    readonly "ext_id"?: string;
    readonly "listIds"?: globalThis.ReadonlyArray<number>;
    readonly "smsBlacklisted"?: boolean;
    readonly "smtpBlacklistSender"?: globalThis.ReadonlyArray<string>;
    readonly "updateEnabled"?: boolean;
    readonly "forceMerge"?: boolean;
    readonly "getId"?: boolean;
};
export declare const ContactsCreateContactRequestJson: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.Number, Schema.Int, Schema.String, Schema.Boolean, Schema.$Array<Schema.String>]>>>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly emailBlacklisted: Schema.optionalKey<Schema.Boolean>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly smsBlacklisted: Schema.optionalKey<Schema.Boolean>;
    readonly smtpBlacklistSender: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly updateEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly forceMerge: Schema.optionalKey<Schema.Boolean>;
    readonly getId: Schema.optionalKey<Schema.Boolean>;
}>;
export type ContactsCreateContact201 = Contacts_createContact_Response_201;
export declare const ContactsCreateContact201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
}>;
export type ContactsCreateDoiContactRequestJson = {
    readonly "attributes"?: {
        readonly [x: string]: ContactsDoubleOptinConfirmationPostRequestBodyContentApplicationJsonSchemaAttributes;
    };
    readonly "contactPixelTrackingConsent"?: boolean;
    readonly "email": string;
    readonly "excludeListIds"?: globalThis.ReadonlyArray<number>;
    readonly "includeListIds": globalThis.ReadonlyArray<number>;
    readonly "redirectionUrl": string;
    readonly "templateId": number;
};
export declare const ContactsCreateDoiContactRequestJson: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.Number, Schema.String, Schema.Boolean, Schema.$Array<Schema.String>]>>>;
    readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
    readonly email: Schema.String;
    readonly excludeListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly includeListIds: Schema.$Array<Schema.Number>;
    readonly redirectionUrl: Schema.String;
    readonly templateId: Schema.Number;
}>;
export type ContactsCreateDoiContact201 = Contacts_createDoiContact_Response_201;
export declare const ContactsCreateDoiContact201: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsGetContactInfoPathParams = {
    readonly "identifier": ContactsIdentifierGetParametersIdentifier;
};
export declare const ContactsGetContactInfoPathParams: Schema.Struct<{
    readonly identifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
}>;
export type ContactsGetContactInfoQuery = {
    readonly "identifierType"?: ContactsIdentifierGetParametersIdentifierType;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
};
export declare const ContactsGetContactInfoQuery: Schema.Struct<{
    readonly identifierType: Schema.optionalKey<Schema.Literals<readonly ["email_id", "phone_id", "contact_id", "ext_id", "whatsapp_id", "landline_number_id"]>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
}>;
export type ContactsGetContactInfo200 = Contacts_getContactInfo_Response_200;
export declare const ContactsGetContactInfo200: Schema.Struct<{
    readonly attributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly createdAt: Schema.String;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly emailBlacklisted: Schema.Boolean;
    readonly id: Schema.Number;
    readonly listIds: Schema.$Array<Schema.Number>;
    readonly listUnsubscribed: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly modifiedAt: Schema.String;
    readonly smsBlacklisted: Schema.Boolean;
    readonly whatsappBlacklisted: Schema.Boolean;
    readonly consentGroups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
    }>>>;
    readonly statistics: Schema.Struct<{
        readonly clicked: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly links: Schema.$Array<Schema.Struct<{
                readonly count: Schema.Number;
                readonly eventTime: Schema.String;
                readonly ip: Schema.String;
                readonly url: Schema.String;
            }>>;
        }>>>;
        readonly complaints: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly delivered: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly hardBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly messagesSent: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly opened: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly count: Schema.Number;
            readonly eventTime: Schema.String;
            readonly ip: Schema.String;
        }>>>;
        readonly softBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly transacAttributes: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
        readonly unsubscriptions: Schema.optionalKey<Schema.Struct<{
            readonly adminUnsubscription: Schema.$Array<Schema.Struct<{
                readonly eventTime: Schema.String;
                readonly ip: Schema.optionalKey<Schema.String>;
            }>>;
            readonly userUnsubscription: Schema.$Array<Schema.Struct<{
                readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly eventTime: Schema.String;
                readonly ip: Schema.optionalKey<Schema.String>;
            }>>;
        }>>;
    }>;
}>;
export type ContactsUpdateContactPathParams = {
    readonly "identifier": ContactsIdentifierPutParametersIdentifier;
};
export declare const ContactsUpdateContactPathParams: Schema.Struct<{
    readonly identifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
}>;
export type ContactsUpdateContactQuery = {
    readonly "identifierType"?: ContactsIdentifierPutParametersIdentifierType;
};
export declare const ContactsUpdateContactQuery: Schema.Struct<{
    readonly identifierType: Schema.optionalKey<Schema.Literals<readonly ["email_id", "contact_id", "ext_id", "phone_id", "whatsapp_id", "landline_number_id"]>>;
}>;
export type ContactsUpdateContactRequestJson = {
    readonly "attributes"?: {
        readonly [x: string]: ContactsIdentifierPutRequestBodyContentApplicationJsonSchemaAttributes;
    };
    readonly "emailBlacklisted"?: boolean;
    readonly "ext_id"?: string;
    readonly "listIds"?: globalThis.ReadonlyArray<number>;
    readonly "smsBlacklisted"?: boolean;
    readonly "smtpBlacklistSender"?: globalThis.ReadonlyArray<string>;
    readonly "unlinkListIds"?: globalThis.ReadonlyArray<number>;
    readonly "forceMerge"?: boolean;
};
export declare const ContactsUpdateContactRequestJson: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.Number, Schema.Int, Schema.String, Schema.Boolean, Schema.$Array<Schema.String>]>>>;
    readonly emailBlacklisted: Schema.optionalKey<Schema.Boolean>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly smsBlacklisted: Schema.optionalKey<Schema.Boolean>;
    readonly smtpBlacklistSender: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly unlinkListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly forceMerge: Schema.optionalKey<Schema.Boolean>;
}>;
export type ContactsUpdateContact204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsUpdateContact204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsDeleteContactPathParams = {
    readonly "identifier": ContactsIdentifierDeleteParametersIdentifier;
};
export declare const ContactsDeleteContactPathParams: Schema.Struct<{
    readonly identifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
}>;
export type ContactsDeleteContactQuery = {
    readonly "identifierType"?: ContactsIdentifierDeleteParametersIdentifierType;
};
export declare const ContactsDeleteContactQuery: Schema.Struct<{
    readonly identifierType: Schema.optionalKey<Schema.Literals<readonly ["email_id", "contact_id", "ext_id", "phone_id", "whatsapp_id", "landline_number_id"]>>;
}>;
export type ContactsDeleteContact204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ContactsDeleteContact204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ContactsGetContactStatsPathParams = {
    readonly "identifier": ContactsIdentifierCampaignStatsGetParametersIdentifier;
};
export declare const ContactsGetContactStatsPathParams: Schema.Struct<{
    readonly identifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
}>;
export type ContactsGetContactStatsQuery = {
    readonly "startDate"?: string;
    readonly "endDate"?: string;
};
export declare const ContactsGetContactStatsQuery: Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
}>;
export type ContactsGetContactStats200 = Contacts_getContactStats_Response_200;
export declare const ContactsGetContactStats200: Schema.Struct<{
    readonly clicked: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly links: Schema.$Array<Schema.Struct<{
            readonly count: Schema.Number;
            readonly eventTime: Schema.String;
            readonly ip: Schema.String;
            readonly url: Schema.String;
        }>>;
    }>>>;
    readonly complaints: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly delivered: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly hardBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly messagesSent: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly opened: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly count: Schema.Number;
        readonly eventTime: Schema.String;
        readonly ip: Schema.String;
    }>>>;
    readonly softBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly transacAttributes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly orderDate: Schema.String;
        readonly orderId: Schema.Number;
        readonly orderPrice: Schema.String;
    }>>>;
    readonly unsubscriptions: Schema.optionalKey<Schema.Struct<{
        readonly adminUnsubscription: Schema.$Array<Schema.Struct<{
            readonly eventTime: Schema.String;
            readonly ip: Schema.optionalKey<Schema.String>;
        }>>;
        readonly userUnsubscription: Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly eventTime: Schema.String;
            readonly ip: Schema.optionalKey<Schema.String>;
        }>>;
    }>>;
}>;
export type ContactsGetSegmentsQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: ContactsSegmentsGetParametersSort;
};
export declare const ContactsGetSegmentsQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsSegmentsGetParametersSort, ContactsSegmentsGetParametersSort, never, never>>>;
}>;
export type ContactsGetSegments200 = Contacts_getSegments_Response_200;
export declare const ContactsGetSegments200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly segments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly categoryName: Schema.String;
        readonly id: Schema.Number;
        readonly segmentName: Schema.String;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type ContactsRequestContactExportRequestJson = {
    readonly "customContactFilter": ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilter;
    readonly "disableNotification"?: boolean;
    readonly "exportAttributes"?: globalThis.ReadonlyArray<string>;
    readonly "exportMandatoryAttributes"?: boolean;
    readonly "exportMetadata"?: globalThis.ReadonlyArray<string>;
    readonly "exportDateInUTC"?: boolean;
    readonly "exportSubscriptionStatus"?: globalThis.ReadonlyArray<string>;
    readonly "notifyUrl"?: string;
};
export declare const ContactsRequestContactExportRequestJson: Schema.Struct<{
    readonly customContactFilter: Schema.Struct<{
        readonly actionForContacts: Schema.optionalKey<Schema.Literals<readonly ["allContacts", "subscribed", "unsubscribed", "unsubscribedPerList"]>>;
        readonly actionForEmailCampaigns: Schema.optionalKey<Schema.Literals<readonly ["openers", "nonOpeners", "clickers", "nonClickers", "unsubscribed", "hardBounces", "softBounces"]>>;
        readonly actionForSmsCampaigns: Schema.optionalKey<Schema.Literals<readonly ["hardBounces", "softBounces", "unsubscribed"]>>;
        readonly createdSince: Schema.optionalKey<Schema.String>;
        readonly emailCampaignId: Schema.optionalKey<Schema.Number>;
        readonly listId: Schema.optionalKey<Schema.Number>;
        readonly modifiedSince: Schema.optionalKey<Schema.String>;
        readonly segmentId: Schema.optionalKey<Schema.Number>;
        readonly smsCampaignId: Schema.optionalKey<Schema.Number>;
    }>;
    readonly disableNotification: Schema.optionalKey<Schema.Boolean>;
    readonly exportAttributes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly exportMandatoryAttributes: Schema.optionalKey<Schema.Boolean>;
    readonly exportMetadata: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly exportDateInUTC: Schema.optionalKey<Schema.Boolean>;
    readonly exportSubscriptionStatus: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly notifyUrl: Schema.optionalKey<Schema.String>;
}>;
export type ContactsRequestContactExport202 = Contacts_requestContactExport_Response_202;
export declare const ContactsRequestContactExport202: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type ContactsImportContactsRequestJson = {
    readonly "disableNotification"?: boolean;
    readonly "emailBlacklist"?: boolean;
    readonly "emptyContactsAttributes"?: boolean;
    readonly "fileBody"?: string;
    readonly "fileUrl"?: string;
    readonly "jsonBody"?: globalThis.ReadonlyArray<ContactsImportPostRequestBodyContentApplicationJsonSchemaJsonBodyItems>;
    readonly "listIds"?: globalThis.ReadonlyArray<number>;
    readonly "consentGroupIds"?: globalThis.ReadonlyArray<number>;
    readonly "newList"?: ContactsImportPostRequestBodyContentApplicationJsonSchemaNewList;
    readonly "notifyUrl"?: string;
    readonly "smsBlacklist"?: boolean;
    readonly "updateExistingContacts"?: boolean;
};
export declare const ContactsImportContactsRequestJson: Schema.Struct<{
    readonly disableNotification: Schema.optionalKey<Schema.Boolean>;
    readonly emailBlacklist: Schema.optionalKey<Schema.Boolean>;
    readonly emptyContactsAttributes: Schema.optionalKey<Schema.Boolean>;
    readonly fileBody: Schema.optionalKey<Schema.String>;
    readonly fileUrl: Schema.optionalKey<Schema.String>;
    readonly jsonBody: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly email: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly consentGroupIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly newList: Schema.optionalKey<Schema.Struct<{
        readonly folderId: Schema.optionalKey<Schema.Number>;
        readonly listName: Schema.optionalKey<Schema.String>;
    }>>;
    readonly notifyUrl: Schema.optionalKey<Schema.String>;
    readonly smsBlacklist: Schema.optionalKey<Schema.Boolean>;
    readonly updateExistingContacts: Schema.optionalKey<Schema.Boolean>;
}>;
export type ContactsImportContacts202 = Contacts_importContacts_Response_202;
export declare const ContactsImportContacts202: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type ConsentGroupsGetConsentGroupsQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "id"?: number;
    readonly "name"?: string;
    readonly "signupMode"?: ContactsConsentGroupsGetParametersSignupMode;
};
export declare const ConsentGroupsGetConsentGroupsQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.optionalKey<Schema.Literals<readonly ["manual", "automatic"]>>;
}>;
export type ConsentGroupsGetConsentGroups200 = ConsentGroupsListResponse;
export declare const ConsentGroupsGetConsentGroups200: Schema.Struct<{
    readonly consentGroups: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
        readonly contactsCount: Schema.Number;
        readonly isDefault: Schema.Boolean;
        readonly createdAt: Schema.String;
        readonly updatedAt: Schema.String;
    }>>;
    readonly total: Schema.Number;
    readonly limit: Schema.Number;
    readonly offset: Schema.Number;
}>;
export type ConsentGroupsCreateConsentGroupRequestJson = CreateConsentGroupRequest;
export declare const ConsentGroupsCreateConsentGroupRequestJson: Schema.Struct<{
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type ConsentGroupsCreateConsentGroup201 = ConsentGroup;
export declare const ConsentGroupsCreateConsentGroup201: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
    readonly contactsCount: Schema.Number;
    readonly isDefault: Schema.Boolean;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
}>;
export type ConsentGroupsGetConsentGroupPathParams = {
    readonly "id": number;
};
export declare const ConsentGroupsGetConsentGroupPathParams: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type ConsentGroupsGetConsentGroup200 = ConsentGroup;
export declare const ConsentGroupsGetConsentGroup200: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
    readonly contactsCount: Schema.Number;
    readonly isDefault: Schema.Boolean;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
}>;
export type ConsentGroupsUpdateConsentGroupPathParams = {
    readonly "id": number;
};
export declare const ConsentGroupsUpdateConsentGroupPathParams: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type ConsentGroupsUpdateConsentGroupRequestJson = UpdateConsentGroupRequest;
export declare const ConsentGroupsUpdateConsentGroupRequestJson: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.optionalKey<Schema.Literals<readonly ["manual", "automatic"]>>;
}>;
export type ConsentGroupsUpdateConsentGroup200 = ConsentGroup;
export declare const ConsentGroupsUpdateConsentGroup200: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
    readonly contactsCount: Schema.Number;
    readonly isDefault: Schema.Boolean;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
}>;
export type ConsentGroupsDeleteConsentGroupPathParams = {
    readonly "id": number;
};
export declare const ConsentGroupsDeleteConsentGroupPathParams: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type ConsentGroupsDeleteConsentGroup204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ConsentGroupsDeleteConsentGroup204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const ContactsGroup_base: HttpApiGroup.HttpApiGroup<"contacts", HttpApiEndpoint.HttpApiEndpoint<"addContactToList", "POST", "/contacts/lists/:listId/contacts/add", Schema.toCodecStringTree<Schema.Struct<{
    readonly listId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly contacts: Schema.Struct<{
        readonly failure: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
        readonly processId: Schema.optionalKey<Schema.Number>;
        readonly success: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
        readonly total: Schema.optionalKey<Schema.Number>;
    }>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createAttribute", "POST", "/contacts/attributes/:attributeCategory/:attributeName", Schema.toCodecStringTree<Schema.Struct<{
    readonly attributeCategory: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
    readonly attributeName: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly enumeration: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly label: Schema.String;
        readonly value: Schema.Int;
    }>>>;
    readonly isRecurring: Schema.optionalKey<Schema.Boolean>;
    readonly multiCategoryOptions: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["text", "date", "float", "boolean", "id", "category", "multiple-choice", "user"]>>;
    readonly value: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createContact", "POST", "/contacts", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.Number, Schema.Int, Schema.String, Schema.Boolean, Schema.$Array<Schema.String>]>>>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly emailBlacklisted: Schema.optionalKey<Schema.Boolean>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly smsBlacklisted: Schema.optionalKey<Schema.Boolean>;
    readonly smtpBlacklistSender: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly updateEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly forceMerge: Schema.optionalKey<Schema.Boolean>;
    readonly getId: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createDoiContact", "POST", "/contacts/doubleOptinConfirmation", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.Number, Schema.String, Schema.Boolean, Schema.$Array<Schema.String>]>>>;
    readonly contactPixelTrackingConsent: Schema.optionalKey<Schema.Boolean>;
    readonly email: Schema.String;
    readonly excludeListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly includeListIds: Schema.$Array<Schema.Number>;
    readonly redirectionUrl: Schema.String;
    readonly templateId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createFolder", "POST", "/contacts/folders", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createList", "POST", "/contacts/lists", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly folderId: Schema.Number;
    readonly name: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteAttribute", "DELETE", "/contacts/attributes/:attributeCategory/:attributeName", Schema.toCodecStringTree<Schema.Struct<{
    readonly attributeCategory: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
    readonly attributeName: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteContact", "DELETE", "/contacts/:identifier", Schema.toCodecStringTree<Schema.Struct<{
    readonly identifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly identifierType: Schema.optionalKey<Schema.Literals<readonly ["email_id", "contact_id", "ext_id", "phone_id", "whatsapp_id", "landline_number_id"]>>;
}>>, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteFolder", "DELETE", "/contacts/folders/:folderId", Schema.toCodecStringTree<Schema.Struct<{
    readonly folderId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteList", "DELETE", "/contacts/lists/:listId", Schema.toCodecStringTree<Schema.Struct<{
    readonly listId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteMultiAttributeOptions", "DELETE", "/contacts/attributes/:attributeType/:multipleChoiceAttribute/:multipleChoiceAttributeOption", Schema.toCodecStringTree<Schema.Struct<{
    readonly attributeType: Schema.Literal<"multiple-choice">;
    readonly multipleChoiceAttribute: Schema.String;
    readonly multipleChoiceAttributeOption: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAttributes", "GET", "/contacts/attributes", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.$Array<Schema.Struct<{
        readonly calculatedValue: Schema.optionalKey<Schema.String>;
        readonly category: Schema.Literals<readonly ["normal", "transactional", "category", "calculated", "global"]>;
        readonly enumeration: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly label: Schema.String;
            readonly value: Schema.Number;
            readonly valueStr: Schema.String;
        }>>>;
        readonly multiCategoryOptions: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly name: Schema.String;
        readonly type: Schema.optionalKey<Schema.Literals<readonly ["text", "date", "float", "id", "boolean", "multiple-choice", "user"]>>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getContactInfo", "GET", "/contacts/:identifier", Schema.toCodecStringTree<Schema.Struct<{
    readonly identifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly identifierType: Schema.optionalKey<Schema.Literals<readonly ["email_id", "phone_id", "contact_id", "ext_id", "whatsapp_id", "landline_number_id"]>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly createdAt: Schema.String;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly emailBlacklisted: Schema.Boolean;
    readonly id: Schema.Number;
    readonly listIds: Schema.$Array<Schema.Number>;
    readonly listUnsubscribed: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly modifiedAt: Schema.String;
    readonly smsBlacklisted: Schema.Boolean;
    readonly whatsappBlacklisted: Schema.Boolean;
    readonly consentGroups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
    }>>>;
    readonly statistics: Schema.Struct<{
        readonly clicked: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly links: Schema.$Array<Schema.Struct<{
                readonly count: Schema.Number;
                readonly eventTime: Schema.String;
                readonly ip: Schema.String;
                readonly url: Schema.String;
            }>>;
        }>>>;
        readonly complaints: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly delivered: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly hardBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly messagesSent: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly opened: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly count: Schema.Number;
            readonly eventTime: Schema.String;
            readonly ip: Schema.String;
        }>>>;
        readonly softBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Number;
            readonly eventTime: Schema.String;
        }>>>;
        readonly transacAttributes: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
        readonly unsubscriptions: Schema.optionalKey<Schema.Struct<{
            readonly adminUnsubscription: Schema.$Array<Schema.Struct<{
                readonly eventTime: Schema.String;
                readonly ip: Schema.optionalKey<Schema.String>;
            }>>;
            readonly userUnsubscription: Schema.$Array<Schema.Struct<{
                readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly eventTime: Schema.String;
                readonly ip: Schema.optionalKey<Schema.String>;
            }>>;
        }>>;
    }>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getContactStats", "GET", "/contacts/:identifier/campaignStats", Schema.toCodecStringTree<Schema.Struct<{
    readonly identifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly clicked: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly links: Schema.$Array<Schema.Struct<{
            readonly count: Schema.Number;
            readonly eventTime: Schema.String;
            readonly ip: Schema.String;
            readonly url: Schema.String;
        }>>;
    }>>>;
    readonly complaints: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly delivered: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly hardBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly messagesSent: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly opened: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly count: Schema.Number;
        readonly eventTime: Schema.String;
        readonly ip: Schema.String;
    }>>>;
    readonly softBounces: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly eventTime: Schema.String;
    }>>>;
    readonly transacAttributes: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly orderDate: Schema.String;
        readonly orderId: Schema.Number;
        readonly orderPrice: Schema.String;
    }>>>;
    readonly unsubscriptions: Schema.optionalKey<Schema.Struct<{
        readonly adminUnsubscription: Schema.$Array<Schema.Struct<{
            readonly eventTime: Schema.String;
            readonly ip: Schema.optionalKey<Schema.String>;
        }>>;
        readonly userUnsubscription: Schema.$Array<Schema.Struct<{
            readonly campaignId: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly eventTime: Schema.String;
            readonly ip: Schema.optionalKey<Schema.String>;
        }>>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getContacts", "GET", "/contacts", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsGetParametersSort, ContactsGetParametersSort, never, never>>>;
    readonly ids: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly segmentId: Schema.optionalKey<Schema.Number>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly filter: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly contacts: Schema.$Array<Schema.Struct<{
        readonly attributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
        readonly createdAt: Schema.String;
        readonly email: Schema.optionalKey<Schema.String>;
        readonly emailBlacklisted: Schema.Boolean;
        readonly id: Schema.Number;
        readonly listIds: Schema.$Array<Schema.Number>;
        readonly listUnsubscribed: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly modifiedAt: Schema.String;
        readonly smsBlacklisted: Schema.Boolean;
        readonly whatsappBlacklisted: Schema.Boolean;
        readonly consentGroups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.Number;
            readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
        }>>>;
    }>>;
    readonly count: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getContactsFromList", "GET", "/contacts/lists/:listId/contacts", Schema.toCodecStringTree<Schema.Struct<{
    readonly listId: Schema.Number;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsListsListIdContactsGetParametersSort, ContactsListsListIdContactsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly contacts: Schema.$Array<Schema.Struct<{
        readonly attributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
        readonly createdAt: Schema.String;
        readonly email: Schema.optionalKey<Schema.String>;
        readonly emailBlacklisted: Schema.Boolean;
        readonly id: Schema.Number;
        readonly listIds: Schema.$Array<Schema.Number>;
        readonly listUnsubscribed: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly modifiedAt: Schema.String;
        readonly smsBlacklisted: Schema.Boolean;
        readonly whatsappBlacklisted: Schema.Boolean;
        readonly consentGroups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.Number;
            readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
        }>>>;
    }>>;
    readonly count: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getFolder", "GET", "/contacts/folders/:folderId", Schema.toCodecStringTree<Schema.Struct<{
    readonly folderId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly totalBlacklisted: Schema.Number;
    readonly totalSubscribers: Schema.Number;
    readonly uniqueSubscribers: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getFolderLists", "GET", "/contacts/folders/:folderId/lists", Schema.toCodecStringTree<Schema.Struct<{
    readonly folderId: Schema.Number;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsFoldersFolderIdListsGetParametersSort, ContactsFoldersFolderIdListsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly lists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly totalBlacklisted: Schema.Number;
        readonly totalSubscribers: Schema.Number;
        readonly uniqueSubscribers: Schema.Number;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getFolders", "GET", "/contacts/folders", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsFoldersGetParametersSort, ContactsFoldersGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly folders: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly totalBlacklisted: Schema.Number;
        readonly totalSubscribers: Schema.Number;
        readonly uniqueSubscribers: Schema.Number;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getList", "GET", "/contacts/lists/:listId", Schema.toCodecStringTree<Schema.Struct<{
    readonly listId: Schema.Number;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly totalBlacklisted: Schema.Number;
    readonly totalSubscribers: Schema.Number;
    readonly uniqueSubscribers: Schema.Number;
    readonly campaignStats: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignId: Schema.Number;
        readonly stats: Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>;
    }>>>;
    readonly createdAt: Schema.String;
    readonly dynamicList: Schema.optionalKey<Schema.Boolean>;
    readonly folderId: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getLists", "GET", "/contacts/lists", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsListsGetParametersSort, ContactsListsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly lists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly totalBlacklisted: Schema.Number;
        readonly totalSubscribers: Schema.Number;
        readonly uniqueSubscribers: Schema.Number;
        readonly folderId: Schema.Number;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSegments", "GET", "/contacts/segments", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ContactsSegmentsGetParametersSort, ContactsSegmentsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly segments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly categoryName: Schema.String;
        readonly id: Schema.Number;
        readonly segmentName: Schema.String;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"importContacts", "POST", "/contacts/import", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly disableNotification: Schema.optionalKey<Schema.Boolean>;
    readonly emailBlacklist: Schema.optionalKey<Schema.Boolean>;
    readonly emptyContactsAttributes: Schema.optionalKey<Schema.Boolean>;
    readonly fileBody: Schema.optionalKey<Schema.String>;
    readonly fileUrl: Schema.optionalKey<Schema.String>;
    readonly jsonBody: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly email: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly consentGroupIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly newList: Schema.optionalKey<Schema.Struct<{
        readonly folderId: Schema.optionalKey<Schema.Number>;
        readonly listName: Schema.optionalKey<Schema.String>;
    }>>;
    readonly notifyUrl: Schema.optionalKey<Schema.String>;
    readonly smsBlacklist: Schema.optionalKey<Schema.Boolean>;
    readonly updateExistingContacts: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly processId: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"removeContactFromList", "POST", "/contacts/lists/:listId/contacts/remove", Schema.toCodecStringTree<Schema.Struct<{
    readonly listId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly contacts: Schema.Struct<{
        readonly failure: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
        readonly processId: Schema.optionalKey<Schema.Number>;
        readonly success: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.String>, Schema.$Array<Schema.Number>]>>;
        readonly total: Schema.optionalKey<Schema.Number>;
    }>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"requestContactExport", "POST", "/contacts/export", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly customContactFilter: Schema.Struct<{
        readonly actionForContacts: Schema.optionalKey<Schema.Literals<readonly ["allContacts", "subscribed", "unsubscribed", "unsubscribedPerList"]>>;
        readonly actionForEmailCampaigns: Schema.optionalKey<Schema.Literals<readonly ["openers", "nonOpeners", "clickers", "nonClickers", "unsubscribed", "hardBounces", "softBounces"]>>;
        readonly actionForSmsCampaigns: Schema.optionalKey<Schema.Literals<readonly ["hardBounces", "softBounces", "unsubscribed"]>>;
        readonly createdSince: Schema.optionalKey<Schema.String>;
        readonly emailCampaignId: Schema.optionalKey<Schema.Number>;
        readonly listId: Schema.optionalKey<Schema.Number>;
        readonly modifiedSince: Schema.optionalKey<Schema.String>;
        readonly segmentId: Schema.optionalKey<Schema.Number>;
        readonly smsCampaignId: Schema.optionalKey<Schema.Number>;
    }>;
    readonly disableNotification: Schema.optionalKey<Schema.Boolean>;
    readonly exportAttributes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly exportMandatoryAttributes: Schema.optionalKey<Schema.Boolean>;
    readonly exportMetadata: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly exportDateInUTC: Schema.optionalKey<Schema.Boolean>;
    readonly exportSubscriptionStatus: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly notifyUrl: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly processId: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateAttribute", "PUT", "/contacts/attributes/:attributeCategory/:attributeName", Schema.toCodecStringTree<Schema.Struct<{
    readonly attributeCategory: Schema.Literals<readonly ["category", "calculated", "global", "normal"]>;
    readonly attributeName: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly enumeration: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly label: Schema.String;
        readonly value: Schema.Int;
    }>>>;
    readonly multiCategoryOptions: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly value: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateContact", "PUT", "/contacts/:identifier", Schema.toCodecStringTree<Schema.Struct<{
    readonly identifier: Schema.Union<readonly [Schema.String, Schema.Int]>;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly identifierType: Schema.optionalKey<Schema.Literals<readonly ["email_id", "contact_id", "ext_id", "phone_id", "whatsapp_id", "landline_number_id"]>>;
}>>, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.Number, Schema.Int, Schema.String, Schema.Boolean, Schema.$Array<Schema.String>]>>>;
    readonly emailBlacklisted: Schema.optionalKey<Schema.Boolean>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly smsBlacklisted: Schema.optionalKey<Schema.Boolean>;
    readonly smtpBlacklistSender: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly unlinkListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly forceMerge: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateFolder", "PUT", "/contacts/folders/:folderId", Schema.toCodecStringTree<Schema.Struct<{
    readonly folderId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateList", "PUT", "/contacts/lists/:listId", Schema.toCodecStringTree<Schema.Struct<{
    readonly listId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly folderId: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class ContactsGroup extends ContactsGroup_base {
}
declare const ConsentGroupsGroup_base: HttpApiGroup.HttpApiGroup<"consentGroups", HttpApiEndpoint.HttpApiEndpoint<"createConsentGroup", "POST", "/contacts/consent-groups", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
    readonly contactsCount: Schema.Number;
    readonly isDefault: Schema.Boolean;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteConsentGroup", "DELETE", "/contacts/consent-groups/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getConsentGroup", "GET", "/contacts/consent-groups/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
    readonly contactsCount: Schema.Number;
    readonly isDefault: Schema.Boolean;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getConsentGroups", "GET", "/contacts/consent-groups", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.optionalKey<Schema.Literals<readonly ["manual", "automatic"]>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly consentGroups: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
        readonly contactsCount: Schema.Number;
        readonly isDefault: Schema.Boolean;
        readonly createdAt: Schema.String;
        readonly updatedAt: Schema.String;
    }>>;
    readonly total: Schema.Number;
    readonly limit: Schema.Number;
    readonly offset: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateConsentGroup", "PUT", "/contacts/consent-groups/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.optionalKey<Schema.Literals<readonly ["manual", "automatic"]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly signupMode: Schema.Literals<readonly ["manual", "automatic"]>;
    readonly contactsCount: Schema.Number;
    readonly isDefault: Schema.Boolean;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
}>>, never, never, never>, false>;
declare class ConsentGroupsGroup extends ConsentGroupsGroup_base {
}
declare const ContactManagement_base: HttpApi.HttpApi<"ContactManagement", typeof ContactsGroup | typeof ConsentGroupsGroup>;
export declare class ContactManagement extends ContactManagement_base {
}
export {};
