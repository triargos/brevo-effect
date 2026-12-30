import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type ContactsAttributesAttributeCategoryAttributeNamePutParametersAttributeCategory = "category" | "calculated" | "global" | "normal"

export const ContactsAttributesAttributeCategoryAttributeNamePutParametersAttributeCategory = Schema.Literals(["category", "calculated", "global", "normal"]).annotate({ "identifier": "ContactsAttributesAttributeCategoryAttributeNamePutParametersAttributeCategory" })

export type ContactsAttributesAttributeCategoryAttributeNamePutRequestBodyContentApplicationJsonSchemaEnumerationItems = { readonly "label": string, readonly "value": number }

export const ContactsAttributesAttributeCategoryAttributeNamePutRequestBodyContentApplicationJsonSchemaEnumerationItems = Schema.Struct({ "label": Schema.String, "value": Schema.Int }).annotate({ "identifier": "ContactsAttributesAttributeCategoryAttributeNamePutRequestBodyContentApplicationJsonSchemaEnumerationItems" })

export type ContactsAttributesAttributeCategoryAttributeNamePostParametersAttributeCategory = "normal" | "transactional" | "category" | "calculated" | "global"

export const ContactsAttributesAttributeCategoryAttributeNamePostParametersAttributeCategory = Schema.Literals(["normal", "transactional", "category", "calculated", "global"]).annotate({ "identifier": "ContactsAttributesAttributeCategoryAttributeNamePostParametersAttributeCategory" })

export type ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaEnumerationItems = { readonly "label": string, readonly "value": number }

export const ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaEnumerationItems = Schema.Struct({ "label": Schema.String, "value": Schema.Int }).annotate({ "identifier": "ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaEnumerationItems" })

export type ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaType = "text" | "date" | "float" | "boolean" | "id" | "category" | "multiple-choice" | "user"

export const ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaType = Schema.Literals(["text", "date", "float", "boolean", "id", "category", "multiple-choice", "user"]).annotate({ "identifier": "ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaType" })

export type Contacts_createAttribute_Response_201 = { readonly [x: string]: Schema.Json }

export const Contacts_createAttribute_Response_201 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Contacts_createAttribute_Response_201" })

export type ContactsAttributesAttributeCategoryAttributeNameDeleteParametersAttributeCategory = "normal" | "transactional" | "category" | "calculated" | "global"

export const ContactsAttributesAttributeCategoryAttributeNameDeleteParametersAttributeCategory = Schema.Literals(["normal", "transactional", "category", "calculated", "global"]).annotate({ "identifier": "ContactsAttributesAttributeCategoryAttributeNameDeleteParametersAttributeCategory" })

export type ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsCategory = "normal" | "transactional" | "category" | "calculated" | "global"

export const ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsCategory = Schema.Literals(["normal", "transactional", "category", "calculated", "global"]).annotate({ "identifier": "ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsCategory" })

export type ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsEnumerationItems = { readonly "label": string, readonly "value": number, readonly "valueStr": string }

export const ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsEnumerationItems = Schema.Struct({ "label": Schema.String, "value": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "valueStr": Schema.String }).annotate({ "identifier": "ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsEnumerationItems" })

export type ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsType = "text" | "date" | "float" | "id" | "boolean" | "multiple-choice" | "user"

export const ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsType = Schema.Literals(["text", "date", "float", "id", "boolean", "multiple-choice", "user"]).annotate({ "identifier": "ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsType" })

export type ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItems = { readonly "calculatedValue"?: string, readonly "category": ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsCategory, readonly "enumeration"?: globalThis.ReadonlyArray<ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsEnumerationItems>, readonly "multiCategoryOptions"?: globalThis.ReadonlyArray<string>, readonly "name": string, readonly "type"?: ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsType }

export const ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItems = Schema.Struct({ "calculatedValue": Schema.optionalKey(Schema.String), "category": ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsCategory, "enumeration": Schema.optionalKey(Schema.Array(ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsEnumerationItems)), "multiCategoryOptions": Schema.optionalKey(Schema.Array(Schema.String)), "name": Schema.String, "type": Schema.optionalKey(ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItemsType) }).annotate({ "identifier": "ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItems" })

export type Contacts_getAttributes_Response_200 = { readonly "attributes": globalThis.ReadonlyArray<ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItems> }

export const Contacts_getAttributes_Response_200 = Schema.Struct({ "attributes": Schema.Array(ContactsAttributesGetResponsesContentApplicationJsonSchemaAttributesItems) }).annotate({ "identifier": "Contacts_getAttributes_Response_200" })

export type ContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionDeleteParametersAttributeType = "multiple-choice"

export const ContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionDeleteParametersAttributeType = Schema.Literal("multiple-choice").annotate({ "identifier": "ContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionDeleteParametersAttributeType" })

export type ContactsListsGetParametersSort = "asc" | "desc"

export const ContactsListsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "ContactsListsGetParametersSort" })

export type ContactsListsGetResponsesContentApplicationJsonSchemaListsItems = { readonly "id": number, readonly "name": string, readonly "totalBlacklisted": number, readonly "totalSubscribers": number, readonly "uniqueSubscribers": number, readonly "folderId": number }

export const ContactsListsGetResponsesContentApplicationJsonSchemaListsItems = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": Schema.String, "totalBlacklisted": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "totalSubscribers": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "uniqueSubscribers": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "folderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "ContactsListsGetResponsesContentApplicationJsonSchemaListsItems" })

export type Contacts_getLists_Response_200 = { readonly "count"?: number, readonly "lists"?: globalThis.ReadonlyArray<ContactsListsGetResponsesContentApplicationJsonSchemaListsItems> }

export const Contacts_getLists_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "lists": Schema.optionalKey(Schema.Array(ContactsListsGetResponsesContentApplicationJsonSchemaListsItems)) }).annotate({ "identifier": "Contacts_getLists_Response_200" })

export type Contacts_createList_Response_201 = { readonly "id": number }

export const Contacts_createList_Response_201 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Contacts_createList_Response_201" })

export type GetCampaignStats = { readonly "appleMppOpens": number | null, readonly "clickers": number | null, readonly "complaints": number | null, readonly "deferred"?: number, readonly "delivered": number | null, readonly "estimatedViews"?: number, readonly "hardBounces": number | null, readonly "listId"?: number, readonly "opensRate": string | null, readonly "returnBounce"?: number, readonly "sent": number | null, readonly "softBounces": number | null, readonly "trackableViews": number | null, readonly "trackableViewsRate"?: string, readonly "uniqueClicks": number | null, readonly "uniqueViews": number | null, readonly "unsubscriptions": number | null, readonly "viewed": number | null }

export const GetCampaignStats = Schema.Struct({ "appleMppOpens": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "clickers": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "complaints": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "deferred": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "delivered": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "estimatedViews": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "hardBounces": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "listId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "opensRate": Schema.Union([Schema.String, Schema.Null]), "returnBounce": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sent": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "softBounces": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "trackableViews": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "trackableViewsRate": Schema.optionalKey(Schema.String), "uniqueClicks": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "uniqueViews": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "unsubscriptions": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "viewed": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }) }).annotate({ "identifier": "getCampaignStats" })

export type ContactsListsListIdGetResponsesContentApplicationJsonSchemaCampaignStatsItems = { readonly "campaignId": number, readonly "stats": GetCampaignStats }

export const ContactsListsListIdGetResponsesContentApplicationJsonSchemaCampaignStatsItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "stats": GetCampaignStats }).annotate({ "identifier": "ContactsListsListIdGetResponsesContentApplicationJsonSchemaCampaignStatsItems" })

export type Contacts_getList_Response_200 = { readonly "id": number, readonly "name": string, readonly "totalBlacklisted": number, readonly "totalSubscribers": number, readonly "uniqueSubscribers": number, readonly "campaignStats"?: globalThis.ReadonlyArray<ContactsListsListIdGetResponsesContentApplicationJsonSchemaCampaignStatsItems>, readonly "createdAt": string, readonly "dynamicList"?: boolean, readonly "folderId": number }

export const Contacts_getList_Response_200 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": Schema.String, "totalBlacklisted": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "totalSubscribers": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "uniqueSubscribers": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "campaignStats": Schema.optionalKey(Schema.Array(ContactsListsListIdGetResponsesContentApplicationJsonSchemaCampaignStatsItems)), "createdAt": Schema.String, "dynamicList": Schema.optionalKey(Schema.Boolean), "folderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Contacts_getList_Response_200" })

export type ContactsListsListIdContactsGetParametersSort = "asc" | "desc"

export const ContactsListsListIdContactsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "ContactsListsListIdContactsGetParametersSort" })

export type GetContactDetailsAttributes = { readonly [x: string]: Schema.Json }

export const GetContactDetailsAttributes = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "GetContactDetailsAttributes" })

export type ConsentGroupItemStatus = "subscribed" | "unsubscribed"

export const ConsentGroupItemStatus = Schema.Literals(["subscribed", "unsubscribed"]).annotate({ "identifier": "ConsentGroupItemStatus" })

export type ConsentGroupItem = { readonly "id": number, readonly "status": ConsentGroupItemStatus }

export const ConsentGroupItem = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "status": ConsentGroupItemStatus }).annotate({ "identifier": "ConsentGroupItem" })

export type GetContactDetails = { readonly "attributes": GetContactDetailsAttributes, readonly "createdAt": string, readonly "email"?: string, readonly "emailBlacklisted": boolean, readonly "id": number, readonly "listIds": globalThis.ReadonlyArray<number>, readonly "listUnsubscribed"?: globalThis.ReadonlyArray<number>, readonly "modifiedAt": string, readonly "smsBlacklisted": boolean, readonly "whatsappBlacklisted": boolean, readonly "consentGroups"?: globalThis.ReadonlyArray<ConsentGroupItem> }

export const GetContactDetails = Schema.Struct({ "attributes": GetContactDetailsAttributes, "createdAt": Schema.String, "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "emailBlacklisted": Schema.Boolean, "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "listIds": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "listUnsubscribed": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "modifiedAt": Schema.String, "smsBlacklisted": Schema.Boolean, "whatsappBlacklisted": Schema.Boolean, "consentGroups": Schema.optionalKey(Schema.Array(ConsentGroupItem)) }).annotate({ "identifier": "getContactDetails" })

export type GetContacts = { readonly "contacts": globalThis.ReadonlyArray<GetContactDetails>, readonly "count": number }

export const GetContacts = Schema.Struct({ "contacts": Schema.Array(GetContactDetails), "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "getContacts" })

export type Contacts_removeContactFromList_Request = Schema.Json | Schema.Json | Schema.Json | Schema.Json

export const Contacts_removeContactFromList_Request = Schema.Union([Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" })], { mode: "oneOf" }).annotate({ "identifier": "Contacts_removeContactFromList_Request" })

export type PostContactInfoContactsFailure = globalThis.ReadonlyArray<string> | globalThis.ReadonlyArray<number>

export const PostContactInfoContactsFailure = Schema.Union([Schema.Array(Schema.String.annotate({ "format": "email" })), Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))], { mode: "oneOf" }).annotate({ "identifier": "PostContactInfoContactsFailure" })

export type PostContactInfoContactsSuccess = globalThis.ReadonlyArray<string> | globalThis.ReadonlyArray<number>

export const PostContactInfoContactsSuccess = Schema.Union([Schema.Array(Schema.String.annotate({ "format": "email" })), Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))], { mode: "oneOf" }).annotate({ "identifier": "PostContactInfoContactsSuccess" })

export type PostContactInfoContacts = { readonly "failure"?: PostContactInfoContactsFailure, readonly "processId"?: number, readonly "success"?: PostContactInfoContactsSuccess, readonly "total"?: number }

export const PostContactInfoContacts = Schema.Struct({ "failure": Schema.optionalKey(PostContactInfoContactsFailure), "processId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "success": Schema.optionalKey(PostContactInfoContactsSuccess), "total": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "PostContactInfoContacts" })

export type PostContactInfo = { readonly "contacts": PostContactInfoContacts }

export const PostContactInfo = Schema.Struct({ "contacts": PostContactInfoContacts }).annotate({ "identifier": "postContactInfo" })

export type Contacts_addContactToList_Request = Schema.Json | Schema.Json | Schema.Json

export const Contacts_addContactToList_Request = Schema.Union([Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" })], { mode: "oneOf" }).annotate({ "identifier": "Contacts_addContactToList_Request" })

export type ContactsFoldersGetParametersSort = "asc" | "desc"

export const ContactsFoldersGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "ContactsFoldersGetParametersSort" })

export type GetFolder = { readonly "id": number, readonly "name": string, readonly "totalBlacklisted": number, readonly "totalSubscribers": number, readonly "uniqueSubscribers": number }

export const GetFolder = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": Schema.String, "totalBlacklisted": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "totalSubscribers": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "uniqueSubscribers": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "getFolder" })

export type Contacts_getFolders_Response_200 = { readonly "count"?: number, readonly "folders"?: globalThis.ReadonlyArray<GetFolder> }

export const Contacts_getFolders_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "folders": Schema.optionalKey(Schema.Array(GetFolder)) }).annotate({ "identifier": "Contacts_getFolders_Response_200" })

export type CreateUpdateFolder = { readonly "name"?: string }

export const CreateUpdateFolder = Schema.Struct({ "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "createUpdateFolder" })

export type Contacts_createFolder_Response_201 = { readonly "id": number }

export const Contacts_createFolder_Response_201 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Contacts_createFolder_Response_201" })

export type ContactsFoldersFolderIdListsGetParametersSort = "asc" | "desc"

export const ContactsFoldersFolderIdListsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "ContactsFoldersFolderIdListsGetParametersSort" })

export type GetList = { readonly "id": number, readonly "name": string, readonly "totalBlacklisted": number, readonly "totalSubscribers": number, readonly "uniqueSubscribers": number }

export const GetList = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": Schema.String, "totalBlacklisted": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "totalSubscribers": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "uniqueSubscribers": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "getList" })

export type Contacts_getFolderLists_Response_200 = { readonly "count"?: number, readonly "lists"?: globalThis.ReadonlyArray<GetList> }

export const Contacts_getFolderLists_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "lists": Schema.optionalKey(Schema.Array(GetList)) }).annotate({ "identifier": "Contacts_getFolderLists_Response_200" })

export type ContactsGetParametersSort = "asc" | "desc"

export const ContactsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "ContactsGetParametersSort" })

export type ContactsPostRequestBodyContentApplicationJsonSchemaAttributes = number | number | string | boolean | globalThis.ReadonlyArray<string>

export const ContactsPostRequestBodyContentApplicationJsonSchemaAttributes = Schema.Union([Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), Schema.Int, Schema.String, Schema.Boolean, Schema.Array(Schema.String)], { mode: "oneOf" }).annotate({ "identifier": "ContactsPostRequestBodyContentApplicationJsonSchemaAttributes" })

export type Contacts_createContact_Response_201 = { readonly "id"?: number }

export const Contacts_createContact_Response_201 = Schema.Struct({ "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "Contacts_createContact_Response_201" })

export type ContactsDoubleOptinConfirmationPostRequestBodyContentApplicationJsonSchemaAttributes = number | string | boolean | globalThis.ReadonlyArray<string>

export const ContactsDoubleOptinConfirmationPostRequestBodyContentApplicationJsonSchemaAttributes = Schema.Union([Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), Schema.String, Schema.Boolean, Schema.Array(Schema.String)], { mode: "oneOf" }).annotate({ "identifier": "ContactsDoubleOptinConfirmationPostRequestBodyContentApplicationJsonSchemaAttributes" })

export type Contacts_createDoiContact_Response_201 = { readonly [x: string]: Schema.Json }

export const Contacts_createDoiContact_Response_201 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Contacts_createDoiContact_Response_201" })

export type ContactsIdentifierGetParametersIdentifier = string | number

export const ContactsIdentifierGetParametersIdentifier = Schema.Union([Schema.String, Schema.Int], { mode: "oneOf" }).annotate({ "identifier": "ContactsIdentifierGetParametersIdentifier" })

export type ContactsIdentifierGetParametersIdentifierType = "email_id" | "phone_id" | "contact_id" | "ext_id" | "whatsapp_id" | "landline_number_id"

export const ContactsIdentifierGetParametersIdentifierType = Schema.Literals(["email_id", "phone_id", "contact_id", "ext_id", "whatsapp_id", "landline_number_id"]).annotate({ "identifier": "ContactsIdentifierGetParametersIdentifierType" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaAttributes = { readonly [x: string]: Schema.Json }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaAttributes = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaAttributes" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItemsLinksItems = { readonly "count": number, readonly "eventTime": string, readonly "ip": string, readonly "url": string }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItemsLinksItems = Schema.Struct({ "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String, "ip": Schema.String, "url": Schema.String }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItemsLinksItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItems = { readonly "campaignId": number, readonly "links": globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItemsLinksItems> }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "links": Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItemsLinksItems) }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsComplaintsItems = { readonly "campaignId": number, readonly "eventTime": string }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsComplaintsItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsComplaintsItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsDeliveredItems = { readonly "campaignId": number, readonly "eventTime": string }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsDeliveredItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsDeliveredItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsHardBouncesItems = { readonly "campaignId": number, readonly "eventTime": string }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsHardBouncesItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsHardBouncesItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsMessagesSentItems = { readonly "campaignId": number, readonly "eventTime": string }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsMessagesSentItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsMessagesSentItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsOpenedItems = { readonly "campaignId": number, readonly "count": number, readonly "eventTime": string, readonly "ip": string }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsOpenedItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String, "ip": Schema.String }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsOpenedItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsSoftBouncesItems = { readonly "campaignId": number, readonly "eventTime": string }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsSoftBouncesItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsSoftBouncesItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsTransacAttributesItems = { readonly [x: string]: Schema.Json }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsTransacAttributesItems = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsTransacAttributesItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsAdminUnsubscriptionItems = { readonly "eventTime": string, readonly "ip"?: string }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsAdminUnsubscriptionItems = Schema.Struct({ "eventTime": Schema.String, "ip": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsAdminUnsubscriptionItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsUserUnsubscriptionItems = { readonly "campaignId": number | null, readonly "eventTime": string, readonly "ip"?: string }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsUserUnsubscriptionItems = Schema.Struct({ "campaignId": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "eventTime": Schema.String, "ip": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsUserUnsubscriptionItems" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptions = { readonly "adminUnsubscription": globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsAdminUnsubscriptionItems>, readonly "userUnsubscription": globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsUserUnsubscriptionItems> }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptions = Schema.Struct({ "adminUnsubscription": Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsAdminUnsubscriptionItems), "userUnsubscription": Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptionsUserUnsubscriptionItems) }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptions" })

export type ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatistics = { readonly "clicked"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItems>, readonly "complaints"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsComplaintsItems>, readonly "delivered"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsDeliveredItems>, readonly "hardBounces"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsHardBouncesItems>, readonly "messagesSent"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsMessagesSentItems>, readonly "opened"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsOpenedItems>, readonly "softBounces"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsSoftBouncesItems>, readonly "transacAttributes"?: globalThis.ReadonlyArray<ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsTransacAttributesItems>, readonly "unsubscriptions"?: ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptions }

export const ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatistics = Schema.Struct({ "clicked": Schema.optionalKey(Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsClickedItems)), "complaints": Schema.optionalKey(Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsComplaintsItems)), "delivered": Schema.optionalKey(Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsDeliveredItems)), "hardBounces": Schema.optionalKey(Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsHardBouncesItems)), "messagesSent": Schema.optionalKey(Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsMessagesSentItems)), "opened": Schema.optionalKey(Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsOpenedItems)), "softBounces": Schema.optionalKey(Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsSoftBouncesItems)), "transacAttributes": Schema.optionalKey(Schema.Array(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsTransacAttributesItems)), "unsubscriptions": Schema.optionalKey(ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatisticsUnsubscriptions) }).annotate({ "identifier": "ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatistics" })

export type Contacts_getContactInfo_Response_200 = { readonly "attributes": ContactsIdentifierGetResponsesContentApplicationJsonSchemaAttributes, readonly "createdAt": string, readonly "email"?: string, readonly "emailBlacklisted": boolean, readonly "id": number, readonly "listIds": globalThis.ReadonlyArray<number>, readonly "listUnsubscribed"?: globalThis.ReadonlyArray<number>, readonly "modifiedAt": string, readonly "smsBlacklisted": boolean, readonly "whatsappBlacklisted": boolean, readonly "consentGroups"?: globalThis.ReadonlyArray<ConsentGroupItem>, readonly "statistics": ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatistics }

export const Contacts_getContactInfo_Response_200 = Schema.Struct({ "attributes": ContactsIdentifierGetResponsesContentApplicationJsonSchemaAttributes, "createdAt": Schema.String, "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "emailBlacklisted": Schema.Boolean, "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "listIds": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "listUnsubscribed": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "modifiedAt": Schema.String, "smsBlacklisted": Schema.Boolean, "whatsappBlacklisted": Schema.Boolean, "consentGroups": Schema.optionalKey(Schema.Array(ConsentGroupItem)), "statistics": ContactsIdentifierGetResponsesContentApplicationJsonSchemaStatistics }).annotate({ "identifier": "Contacts_getContactInfo_Response_200" })

export type ContactsIdentifierPutParametersIdentifier = string | number

export const ContactsIdentifierPutParametersIdentifier = Schema.Union([Schema.String, Schema.Int], { mode: "oneOf" }).annotate({ "identifier": "ContactsIdentifierPutParametersIdentifier" })

export type ContactsIdentifierPutParametersIdentifierType = "email_id" | "contact_id" | "ext_id" | "phone_id" | "whatsapp_id" | "landline_number_id"

export const ContactsIdentifierPutParametersIdentifierType = Schema.Literals(["email_id", "contact_id", "ext_id", "phone_id", "whatsapp_id", "landline_number_id"]).annotate({ "identifier": "ContactsIdentifierPutParametersIdentifierType" })

export type ContactsIdentifierPutRequestBodyContentApplicationJsonSchemaAttributes = number | number | string | boolean | globalThis.ReadonlyArray<string>

export const ContactsIdentifierPutRequestBodyContentApplicationJsonSchemaAttributes = Schema.Union([Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), Schema.Int, Schema.String, Schema.Boolean, Schema.Array(Schema.String)], { mode: "oneOf" }).annotate({ "identifier": "ContactsIdentifierPutRequestBodyContentApplicationJsonSchemaAttributes" })

export type ContactsIdentifierDeleteParametersIdentifier = string | number

export const ContactsIdentifierDeleteParametersIdentifier = Schema.Union([Schema.String, Schema.Int], { mode: "oneOf" }).annotate({ "identifier": "ContactsIdentifierDeleteParametersIdentifier" })

export type ContactsIdentifierDeleteParametersIdentifierType = "email_id" | "contact_id" | "ext_id" | "phone_id" | "whatsapp_id" | "landline_number_id"

export const ContactsIdentifierDeleteParametersIdentifierType = Schema.Literals(["email_id", "contact_id", "ext_id", "phone_id", "whatsapp_id", "landline_number_id"]).annotate({ "identifier": "ContactsIdentifierDeleteParametersIdentifierType" })

export type ContactsIdentifierCampaignStatsGetParametersIdentifier = string | number

export const ContactsIdentifierCampaignStatsGetParametersIdentifier = Schema.Union([Schema.String, Schema.Int], { mode: "oneOf" }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetParametersIdentifier" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItemsLinksItems = { readonly "count": number, readonly "eventTime": string, readonly "ip": string, readonly "url": string }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItemsLinksItems = Schema.Struct({ "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String, "ip": Schema.String, "url": Schema.String }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItemsLinksItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItems = { readonly "campaignId": number, readonly "links": globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItemsLinksItems> }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "links": Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItemsLinksItems) }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaComplaintsItems = { readonly "campaignId": number, readonly "eventTime": string }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaComplaintsItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaComplaintsItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaDeliveredItems = { readonly "campaignId": number, readonly "eventTime": string }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaDeliveredItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaDeliveredItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaHardBouncesItems = { readonly "campaignId": number, readonly "eventTime": string }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaHardBouncesItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaHardBouncesItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaMessagesSentItems = { readonly "campaignId": number, readonly "eventTime": string }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaMessagesSentItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaMessagesSentItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaOpenedItems = { readonly "campaignId": number, readonly "count": number, readonly "eventTime": string, readonly "ip": string }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaOpenedItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String, "ip": Schema.String }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaOpenedItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaSoftBouncesItems = { readonly "campaignId": number, readonly "eventTime": string }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaSoftBouncesItems = Schema.Struct({ "campaignId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "eventTime": Schema.String }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaSoftBouncesItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaTransacAttributesItems = { readonly "orderDate": string, readonly "orderId": number, readonly "orderPrice": string }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaTransacAttributesItems = Schema.Struct({ "orderDate": Schema.String.annotate({ "format": "date" }), "orderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "orderPrice": Schema.String }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaTransacAttributesItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsAdminUnsubscriptionItems = { readonly "eventTime": string, readonly "ip"?: string }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsAdminUnsubscriptionItems = Schema.Struct({ "eventTime": Schema.String, "ip": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsAdminUnsubscriptionItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsUserUnsubscriptionItems = { readonly "campaignId": number | null, readonly "eventTime": string, readonly "ip"?: string }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsUserUnsubscriptionItems = Schema.Struct({ "campaignId": Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" }), "eventTime": Schema.String, "ip": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsUserUnsubscriptionItems" })

export type ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptions = { readonly "adminUnsubscription": globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsAdminUnsubscriptionItems>, readonly "userUnsubscription": globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsUserUnsubscriptionItems> }

export const ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptions = Schema.Struct({ "adminUnsubscription": Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsAdminUnsubscriptionItems), "userUnsubscription": Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptionsUserUnsubscriptionItems) }).annotate({ "identifier": "ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptions" })

export type Contacts_getContactStats_Response_200 = { readonly "clicked"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItems>, readonly "complaints"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaComplaintsItems>, readonly "delivered"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaDeliveredItems>, readonly "hardBounces"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaHardBouncesItems>, readonly "messagesSent"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaMessagesSentItems>, readonly "opened"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaOpenedItems>, readonly "softBounces"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaSoftBouncesItems>, readonly "transacAttributes"?: globalThis.ReadonlyArray<ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaTransacAttributesItems>, readonly "unsubscriptions"?: ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptions }

export const Contacts_getContactStats_Response_200 = Schema.Struct({ "clicked": Schema.optionalKey(Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaClickedItems)), "complaints": Schema.optionalKey(Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaComplaintsItems)), "delivered": Schema.optionalKey(Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaDeliveredItems)), "hardBounces": Schema.optionalKey(Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaHardBouncesItems)), "messagesSent": Schema.optionalKey(Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaMessagesSentItems)), "opened": Schema.optionalKey(Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaOpenedItems)), "softBounces": Schema.optionalKey(Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaSoftBouncesItems)), "transacAttributes": Schema.optionalKey(Schema.Array(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaTransacAttributesItems)), "unsubscriptions": Schema.optionalKey(ContactsIdentifierCampaignStatsGetResponsesContentApplicationJsonSchemaUnsubscriptions) }).annotate({ "identifier": "Contacts_getContactStats_Response_200" })

export type ContactsSegmentsGetParametersSort = "asc" | "desc"

export const ContactsSegmentsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "ContactsSegmentsGetParametersSort" })

export type ContactsSegmentsGetResponsesContentApplicationJsonSchemaSegmentsItems = { readonly "categoryName": string, readonly "id": number, readonly "segmentName": string, readonly "updatedAt"?: string }

export const ContactsSegmentsGetResponsesContentApplicationJsonSchemaSegmentsItems = Schema.Struct({ "categoryName": Schema.String, "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "segmentName": Schema.String, "updatedAt": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ContactsSegmentsGetResponsesContentApplicationJsonSchemaSegmentsItems" })

export type Contacts_getSegments_Response_200 = { readonly "count"?: number, readonly "segments"?: globalThis.ReadonlyArray<ContactsSegmentsGetResponsesContentApplicationJsonSchemaSegmentsItems> }

export const Contacts_getSegments_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "segments": Schema.optionalKey(Schema.Array(ContactsSegmentsGetResponsesContentApplicationJsonSchemaSegmentsItems)) }).annotate({ "identifier": "Contacts_getSegments_Response_200" })

export type ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForContacts = "allContacts" | "subscribed" | "unsubscribed" | "unsubscribedPerList"

export const ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForContacts = Schema.Literals(["allContacts", "subscribed", "unsubscribed", "unsubscribedPerList"]).annotate({ "identifier": "ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForContacts" })

export type ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForEmailCampaigns = "openers" | "nonOpeners" | "clickers" | "nonClickers" | "unsubscribed" | "hardBounces" | "softBounces"

export const ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForEmailCampaigns = Schema.Literals(["openers", "nonOpeners", "clickers", "nonClickers", "unsubscribed", "hardBounces", "softBounces"]).annotate({ "identifier": "ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForEmailCampaigns" })

export type ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForSmsCampaigns = "hardBounces" | "softBounces" | "unsubscribed"

export const ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForSmsCampaigns = Schema.Literals(["hardBounces", "softBounces", "unsubscribed"]).annotate({ "identifier": "ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForSmsCampaigns" })

export type ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilter = { readonly "actionForContacts"?: ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForContacts, readonly "actionForEmailCampaigns"?: ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForEmailCampaigns, readonly "actionForSmsCampaigns"?: ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForSmsCampaigns, readonly "createdSince"?: string, readonly "emailCampaignId"?: number, readonly "listId"?: number, readonly "modifiedSince"?: string, readonly "segmentId"?: number, readonly "smsCampaignId"?: number }

export const ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilter = Schema.Struct({ "actionForContacts": Schema.optionalKey(ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForContacts), "actionForEmailCampaigns": Schema.optionalKey(ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForEmailCampaigns), "actionForSmsCampaigns": Schema.optionalKey(ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilterActionForSmsCampaigns), "createdSince": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "emailCampaignId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "listId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "modifiedSince": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "segmentId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "smsCampaignId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilter" })

export type Contacts_requestContactExport_Response_202 = { readonly "processId": number }

export const Contacts_requestContactExport_Response_202 = Schema.Struct({ "processId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Contacts_requestContactExport_Response_202" })

export type ContactsImportPostRequestBodyContentApplicationJsonSchemaJsonBodyItems = { readonly "attributes"?: { readonly [x: string]: Schema.Json }, readonly "email"?: string }

export const ContactsImportPostRequestBodyContentApplicationJsonSchemaJsonBodyItems = Schema.Struct({ "attributes": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "email": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ContactsImportPostRequestBodyContentApplicationJsonSchemaJsonBodyItems" })

export type ContactsImportPostRequestBodyContentApplicationJsonSchemaNewList = { readonly "folderId"?: number, readonly "listName"?: string }

export const ContactsImportPostRequestBodyContentApplicationJsonSchemaNewList = Schema.Struct({ "folderId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "listName": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ContactsImportPostRequestBodyContentApplicationJsonSchemaNewList" })

export type Contacts_importContacts_Response_202 = { readonly "processId": number }

export const Contacts_importContacts_Response_202 = Schema.Struct({ "processId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Contacts_importContacts_Response_202" })

export type ContactsConsentGroupsGetParametersSignupMode = "manual" | "automatic"

export const ContactsConsentGroupsGetParametersSignupMode = Schema.Literals(["manual", "automatic"]).annotate({ "identifier": "ContactsConsentGroupsGetParametersSignupMode" })

export type ConsentGroupSignupMode = "manual" | "automatic"

export const ConsentGroupSignupMode = Schema.Literals(["manual", "automatic"]).annotate({ "identifier": "ConsentGroupSignupMode" })

export type ConsentGroup = { readonly "id": number, readonly "name": string, readonly "description"?: string, readonly "signupMode": ConsentGroupSignupMode, readonly "contactsCount": number, readonly "isDefault": boolean, readonly "createdAt": string, readonly "updatedAt": string }

export const ConsentGroup = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": Schema.String, "description": Schema.optionalKey(Schema.String), "signupMode": ConsentGroupSignupMode, "contactsCount": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "isDefault": Schema.Boolean, "createdAt": Schema.String.annotate({ "format": "date-time" }), "updatedAt": Schema.String.annotate({ "format": "date-time" }) }).annotate({ "identifier": "ConsentGroup" })

export type ConsentGroupsListResponse = { readonly "consentGroups": globalThis.ReadonlyArray<ConsentGroup>, readonly "total": number, readonly "limit": number, readonly "offset": number }

export const ConsentGroupsListResponse = Schema.Struct({ "consentGroups": Schema.Array(ConsentGroup), "total": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "limit": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "offset": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "ConsentGroupsListResponse" })

export type CreateConsentGroupRequestSignupMode = "manual" | "automatic"

export const CreateConsentGroupRequestSignupMode = Schema.Literals(["manual", "automatic"]).annotate({ "identifier": "CreateConsentGroupRequestSignupMode" })

export type CreateConsentGroupRequest = { readonly "name": string, readonly "description"?: string, readonly "signupMode": CreateConsentGroupRequestSignupMode, readonly "listIds"?: globalThis.ReadonlyArray<number> }

export const CreateConsentGroupRequest = Schema.Struct({ "name": Schema.String, "description": Schema.optionalKey(Schema.String), "signupMode": CreateConsentGroupRequestSignupMode, "listIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))) }).annotate({ "identifier": "CreateConsentGroupRequest" })

export type UpdateConsentGroupRequestSignupMode = "manual" | "automatic"

export const UpdateConsentGroupRequestSignupMode = Schema.Literals(["manual", "automatic"]).annotate({ "identifier": "UpdateConsentGroupRequestSignupMode" })

export type UpdateConsentGroupRequest = { readonly "name"?: string, readonly "description"?: string, readonly "signupMode"?: UpdateConsentGroupRequestSignupMode }

export const UpdateConsentGroupRequest = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "description": Schema.optionalKey(Schema.String), "signupMode": Schema.optionalKey(UpdateConsentGroupRequestSignupMode) }).annotate({ "identifier": "UpdateConsentGroupRequest" })

export type ContactsUpdateAttributePathParams = { readonly "attributeCategory": ContactsAttributesAttributeCategoryAttributeNamePutParametersAttributeCategory, readonly "attributeName": string }

export const ContactsUpdateAttributePathParams = Schema.Struct({ "attributeCategory": ContactsAttributesAttributeCategoryAttributeNamePutParametersAttributeCategory, "attributeName": Schema.String })

export type ContactsUpdateAttributeRequestJson = { readonly "enumeration"?: globalThis.ReadonlyArray<ContactsAttributesAttributeCategoryAttributeNamePutRequestBodyContentApplicationJsonSchemaEnumerationItems>, readonly "multiCategoryOptions"?: globalThis.ReadonlyArray<string>, readonly "value"?: string }

export const ContactsUpdateAttributeRequestJson = Schema.Struct({ "enumeration": Schema.optionalKey(Schema.Array(ContactsAttributesAttributeCategoryAttributeNamePutRequestBodyContentApplicationJsonSchemaEnumerationItems)), "multiCategoryOptions": Schema.optionalKey(Schema.Array(Schema.String)), "value": Schema.optionalKey(Schema.String) })

export type ContactsUpdateAttribute204 = { readonly [x: string]: Schema.Json }

export const ContactsUpdateAttribute204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ContactsCreateAttributePathParams = { readonly "attributeCategory": ContactsAttributesAttributeCategoryAttributeNamePostParametersAttributeCategory, readonly "attributeName": string }

export const ContactsCreateAttributePathParams = Schema.Struct({ "attributeCategory": ContactsAttributesAttributeCategoryAttributeNamePostParametersAttributeCategory, "attributeName": Schema.String })

export type ContactsCreateAttributeRequestJson = { readonly "enumeration"?: globalThis.ReadonlyArray<ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaEnumerationItems>, readonly "isRecurring"?: boolean, readonly "multiCategoryOptions"?: globalThis.ReadonlyArray<string>, readonly "type"?: ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaType, readonly "value"?: string }

export const ContactsCreateAttributeRequestJson = Schema.Struct({ "enumeration": Schema.optionalKey(Schema.Array(ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaEnumerationItems)), "isRecurring": Schema.optionalKey(Schema.Boolean), "multiCategoryOptions": Schema.optionalKey(Schema.Array(Schema.String)), "type": Schema.optionalKey(ContactsAttributesAttributeCategoryAttributeNamePostRequestBodyContentApplicationJsonSchemaType), "value": Schema.optionalKey(Schema.String) })

export type ContactsCreateAttribute201 = Contacts_createAttribute_Response_201

export const ContactsCreateAttribute201 = Contacts_createAttribute_Response_201

export type ContactsDeleteAttributePathParams = { readonly "attributeCategory": ContactsAttributesAttributeCategoryAttributeNameDeleteParametersAttributeCategory, readonly "attributeName": string }

export const ContactsDeleteAttributePathParams = Schema.Struct({ "attributeCategory": ContactsAttributesAttributeCategoryAttributeNameDeleteParametersAttributeCategory, "attributeName": Schema.String })

export type ContactsDeleteAttribute204 = { readonly [x: string]: Schema.Json }

export const ContactsDeleteAttribute204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ContactsGetAttributes200 = Contacts_getAttributes_Response_200

export const ContactsGetAttributes200 = Contacts_getAttributes_Response_200

export type ContactsDeleteMultiAttributeOptionsPathParams = { readonly "attributeType": ContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionDeleteParametersAttributeType, readonly "multipleChoiceAttribute": string, readonly "multipleChoiceAttributeOption": string }

export const ContactsDeleteMultiAttributeOptionsPathParams = Schema.Struct({ "attributeType": ContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOptionDeleteParametersAttributeType, "multipleChoiceAttribute": Schema.String, "multipleChoiceAttributeOption": Schema.String })

export type ContactsDeleteMultiAttributeOptions204 = { readonly [x: string]: Schema.Json }

export const ContactsDeleteMultiAttributeOptions204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ContactsGetListsQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: ContactsListsGetParametersSort }

export const ContactsGetListsQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(50).annotate({ "expected": "a value less than or equal to 50" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<ContactsListsGetParametersSort> => ContactsListsGetParametersSort).annotate({ "default": "desc" })) })

export type ContactsGetLists200 = Contacts_getLists_Response_200

export const ContactsGetLists200 = Contacts_getLists_Response_200

export type ContactsCreateListRequestJson = { readonly "folderId": number, readonly "name": string }

export const ContactsCreateListRequestJson = Schema.Struct({ "folderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": Schema.String })

export type ContactsCreateList201 = Contacts_createList_Response_201

export const ContactsCreateList201 = Contacts_createList_Response_201

export type ContactsGetListPathParams = { readonly "listId": number }

export const ContactsGetListPathParams = Schema.Struct({ "listId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsGetListQuery = { readonly "startDate"?: string, readonly "endDate"?: string }

export const ContactsGetListQuery = Schema.Struct({ "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String) })

export type ContactsGetList200 = Contacts_getList_Response_200

export const ContactsGetList200 = Contacts_getList_Response_200

export type ContactsUpdateListPathParams = { readonly "listId": number }

export const ContactsUpdateListPathParams = Schema.Struct({ "listId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsUpdateListRequestJson = { readonly "folderId"?: number, readonly "name"?: string }

export const ContactsUpdateListRequestJson = Schema.Struct({ "folderId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String) })

export type ContactsUpdateList204 = { readonly [x: string]: Schema.Json }

export const ContactsUpdateList204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ContactsDeleteListPathParams = { readonly "listId": number }

export const ContactsDeleteListPathParams = Schema.Struct({ "listId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsDeleteList204 = { readonly [x: string]: Schema.Json }

export const ContactsDeleteList204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ContactsGetContactsFromListPathParams = { readonly "listId": number }

export const ContactsGetContactsFromListPathParams = Schema.Struct({ "listId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsGetContactsFromListQuery = { readonly "modifiedSince"?: string, readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: ContactsListsListIdContactsGetParametersSort }

export const ContactsGetContactsFromListQuery = Schema.Struct({ "modifiedSince": Schema.optionalKey(Schema.String), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(500).annotate({ "expected": "a value less than or equal to 500" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<ContactsListsListIdContactsGetParametersSort> => ContactsListsListIdContactsGetParametersSort).annotate({ "default": "desc" })) })

export type ContactsGetContactsFromList200 = GetContacts

export const ContactsGetContactsFromList200 = GetContacts

export type ContactsRemoveContactFromListPathParams = { readonly "listId": number }

export const ContactsRemoveContactFromListPathParams = Schema.Struct({ "listId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsRemoveContactFromListRequestJson = Contacts_removeContactFromList_Request

export const ContactsRemoveContactFromListRequestJson = Contacts_removeContactFromList_Request

export type ContactsRemoveContactFromList201 = PostContactInfo

export const ContactsRemoveContactFromList201 = PostContactInfo

export type ContactsAddContactToListPathParams = { readonly "listId": number }

export const ContactsAddContactToListPathParams = Schema.Struct({ "listId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsAddContactToListRequestJson = Contacts_addContactToList_Request

export const ContactsAddContactToListRequestJson = Contacts_addContactToList_Request

export type ContactsAddContactToList201 = PostContactInfo

export const ContactsAddContactToList201 = PostContactInfo

export type ContactsGetFoldersQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: ContactsFoldersGetParametersSort }

export const ContactsGetFoldersQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(50).annotate({ "expected": "a value less than or equal to 50" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<ContactsFoldersGetParametersSort> => ContactsFoldersGetParametersSort).annotate({ "default": "desc" })) })

export type ContactsGetFolders200 = Contacts_getFolders_Response_200

export const ContactsGetFolders200 = Contacts_getFolders_Response_200

export type ContactsCreateFolderRequestJson = CreateUpdateFolder

export const ContactsCreateFolderRequestJson = CreateUpdateFolder

export type ContactsCreateFolder201 = Contacts_createFolder_Response_201

export const ContactsCreateFolder201 = Contacts_createFolder_Response_201

export type ContactsGetFolderPathParams = { readonly "folderId": number }

export const ContactsGetFolderPathParams = Schema.Struct({ "folderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsGetFolder200 = GetFolder

export const ContactsGetFolder200 = GetFolder

export type ContactsUpdateFolderPathParams = { readonly "folderId": number }

export const ContactsUpdateFolderPathParams = Schema.Struct({ "folderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsUpdateFolderRequestJson = CreateUpdateFolder

export const ContactsUpdateFolderRequestJson = CreateUpdateFolder

export type ContactsUpdateFolder204 = { readonly [x: string]: Schema.Json }

export const ContactsUpdateFolder204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ContactsDeleteFolderPathParams = { readonly "folderId": number }

export const ContactsDeleteFolderPathParams = Schema.Struct({ "folderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsDeleteFolder204 = { readonly [x: string]: Schema.Json }

export const ContactsDeleteFolder204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ContactsGetFolderListsPathParams = { readonly "folderId": number }

export const ContactsGetFolderListsPathParams = Schema.Struct({ "folderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsGetFolderListsQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: ContactsFoldersFolderIdListsGetParametersSort }

export const ContactsGetFolderListsQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(50).annotate({ "expected": "a value less than or equal to 50" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<ContactsFoldersFolderIdListsGetParametersSort> => ContactsFoldersFolderIdListsGetParametersSort).annotate({ "default": "desc" })) })

export type ContactsGetFolderLists200 = Contacts_getFolderLists_Response_200

export const ContactsGetFolderLists200 = Contacts_getFolderLists_Response_200

export type ContactsGetContactsQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "modifiedSince"?: string, readonly "createdSince"?: string, readonly "sort"?: ContactsGetParametersSort, readonly "ids"?: globalThis.ReadonlyArray<number>, readonly "segmentId"?: number, readonly "listIds"?: globalThis.ReadonlyArray<number>, readonly "filter"?: string }

export const ContactsGetContactsQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(1000).annotate({ "expected": "a value less than or equal to 1000" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "modifiedSince": Schema.optionalKey(Schema.String), "createdSince": Schema.optionalKey(Schema.String), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<ContactsGetParametersSort> => ContactsGetParametersSort).annotate({ "default": "desc" })), "ids": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "segmentId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))), "listIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "filter": Schema.optionalKey(Schema.String) })

export type ContactsGetContacts200 = GetContacts

export const ContactsGetContacts200 = GetContacts

export type ContactsCreateContactRequestJson = { readonly "attributes"?: { readonly [x: string]: ContactsPostRequestBodyContentApplicationJsonSchemaAttributes }, readonly "email"?: string, readonly "emailBlacklisted"?: boolean, readonly "ext_id"?: string, readonly "listIds"?: globalThis.ReadonlyArray<number>, readonly "smsBlacklisted"?: boolean, readonly "smtpBlacklistSender"?: globalThis.ReadonlyArray<string>, readonly "updateEnabled"?: boolean, readonly "forceMerge"?: boolean, readonly "getId"?: boolean }

export const ContactsCreateContactRequestJson = Schema.Struct({ "attributes": Schema.optionalKey(Schema.Record(Schema.String, ContactsPostRequestBodyContentApplicationJsonSchemaAttributes)), "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "emailBlacklisted": Schema.optionalKey(Schema.Boolean), "ext_id": Schema.optionalKey(Schema.String), "listIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "smsBlacklisted": Schema.optionalKey(Schema.Boolean), "smtpBlacklistSender": Schema.optionalKey(Schema.Array(Schema.String.annotate({ "format": "email" }))), "updateEnabled": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "forceMerge": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "getId": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })) })

export type ContactsCreateContact201 = Contacts_createContact_Response_201

export const ContactsCreateContact201 = Contacts_createContact_Response_201

export type ContactsCreateDoiContactRequestJson = { readonly "attributes"?: { readonly [x: string]: ContactsDoubleOptinConfirmationPostRequestBodyContentApplicationJsonSchemaAttributes }, readonly "contactPixelTrackingConsent"?: boolean, readonly "email": string, readonly "excludeListIds"?: globalThis.ReadonlyArray<number>, readonly "includeListIds": globalThis.ReadonlyArray<number>, readonly "redirectionUrl": string, readonly "templateId": number }

export const ContactsCreateDoiContactRequestJson = Schema.Struct({ "attributes": Schema.optionalKey(Schema.Record(Schema.String, ContactsDoubleOptinConfirmationPostRequestBodyContentApplicationJsonSchemaAttributes)), "contactPixelTrackingConsent": Schema.optionalKey(Schema.Boolean), "email": Schema.String.annotate({ "format": "email" }), "excludeListIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "includeListIds": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "redirectionUrl": Schema.String.annotate({ "format": "url" }), "templateId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ContactsCreateDoiContact201 = Contacts_createDoiContact_Response_201

export const ContactsCreateDoiContact201 = Contacts_createDoiContact_Response_201

export type ContactsGetContactInfoPathParams = { readonly "identifier": ContactsIdentifierGetParametersIdentifier }

export const ContactsGetContactInfoPathParams = Schema.Struct({ "identifier": ContactsIdentifierGetParametersIdentifier })

export type ContactsGetContactInfoQuery = { readonly "identifierType"?: ContactsIdentifierGetParametersIdentifierType, readonly "startDate"?: string, readonly "endDate"?: string }

export const ContactsGetContactInfoQuery = Schema.Struct({ "identifierType": Schema.optionalKey(ContactsIdentifierGetParametersIdentifierType), "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String) })

export type ContactsGetContactInfo200 = Contacts_getContactInfo_Response_200

export const ContactsGetContactInfo200 = Contacts_getContactInfo_Response_200

export type ContactsUpdateContactPathParams = { readonly "identifier": ContactsIdentifierPutParametersIdentifier }

export const ContactsUpdateContactPathParams = Schema.Struct({ "identifier": ContactsIdentifierPutParametersIdentifier })

export type ContactsUpdateContactQuery = { readonly "identifierType"?: ContactsIdentifierPutParametersIdentifierType }

export const ContactsUpdateContactQuery = Schema.Struct({ "identifierType": Schema.optionalKey(ContactsIdentifierPutParametersIdentifierType) })

export type ContactsUpdateContactRequestJson = { readonly "attributes"?: { readonly [x: string]: ContactsIdentifierPutRequestBodyContentApplicationJsonSchemaAttributes }, readonly "emailBlacklisted"?: boolean, readonly "ext_id"?: string, readonly "listIds"?: globalThis.ReadonlyArray<number>, readonly "smsBlacklisted"?: boolean, readonly "smtpBlacklistSender"?: globalThis.ReadonlyArray<string>, readonly "unlinkListIds"?: globalThis.ReadonlyArray<number>, readonly "forceMerge"?: boolean }

export const ContactsUpdateContactRequestJson = Schema.Struct({ "attributes": Schema.optionalKey(Schema.Record(Schema.String, ContactsIdentifierPutRequestBodyContentApplicationJsonSchemaAttributes)), "emailBlacklisted": Schema.optionalKey(Schema.Boolean), "ext_id": Schema.optionalKey(Schema.String), "listIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "smsBlacklisted": Schema.optionalKey(Schema.Boolean), "smtpBlacklistSender": Schema.optionalKey(Schema.Array(Schema.String.annotate({ "format": "email" }))), "unlinkListIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "forceMerge": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })) })

export type ContactsUpdateContact204 = { readonly [x: string]: Schema.Json }

export const ContactsUpdateContact204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ContactsDeleteContactPathParams = { readonly "identifier": ContactsIdentifierDeleteParametersIdentifier }

export const ContactsDeleteContactPathParams = Schema.Struct({ "identifier": ContactsIdentifierDeleteParametersIdentifier })

export type ContactsDeleteContactQuery = { readonly "identifierType"?: ContactsIdentifierDeleteParametersIdentifierType }

export const ContactsDeleteContactQuery = Schema.Struct({ "identifierType": Schema.optionalKey(ContactsIdentifierDeleteParametersIdentifierType) })

export type ContactsDeleteContact204 = { readonly [x: string]: Schema.Json }

export const ContactsDeleteContact204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ContactsGetContactStatsPathParams = { readonly "identifier": ContactsIdentifierCampaignStatsGetParametersIdentifier }

export const ContactsGetContactStatsPathParams = Schema.Struct({ "identifier": ContactsIdentifierCampaignStatsGetParametersIdentifier })

export type ContactsGetContactStatsQuery = { readonly "startDate"?: string, readonly "endDate"?: string }

export const ContactsGetContactStatsQuery = Schema.Struct({ "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String) })

export type ContactsGetContactStats200 = Contacts_getContactStats_Response_200

export const ContactsGetContactStats200 = Contacts_getContactStats_Response_200

export type ContactsGetSegmentsQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: ContactsSegmentsGetParametersSort }

export const ContactsGetSegmentsQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(50).annotate({ "expected": "a value less than or equal to 50" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<ContactsSegmentsGetParametersSort> => ContactsSegmentsGetParametersSort).annotate({ "default": "desc" })) })

export type ContactsGetSegments200 = Contacts_getSegments_Response_200

export const ContactsGetSegments200 = Contacts_getSegments_Response_200

export type ContactsRequestContactExportRequestJson = { readonly "customContactFilter": ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilter, readonly "disableNotification"?: boolean, readonly "exportAttributes"?: globalThis.ReadonlyArray<string>, readonly "exportMandatoryAttributes"?: boolean, readonly "exportMetadata"?: globalThis.ReadonlyArray<string>, readonly "exportDateInUTC"?: boolean, readonly "exportSubscriptionStatus"?: globalThis.ReadonlyArray<string>, readonly "notifyUrl"?: string }

export const ContactsRequestContactExportRequestJson = Schema.Struct({ "customContactFilter": ContactsExportPostRequestBodyContentApplicationJsonSchemaCustomContactFilter, "disableNotification": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "exportAttributes": Schema.optionalKey(Schema.Array(Schema.String)), "exportMandatoryAttributes": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })), "exportMetadata": Schema.optionalKey(Schema.Array(Schema.String)), "exportDateInUTC": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "exportSubscriptionStatus": Schema.optionalKey(Schema.Array(Schema.String)), "notifyUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })) })

export type ContactsRequestContactExport202 = Contacts_requestContactExport_Response_202

export const ContactsRequestContactExport202 = Contacts_requestContactExport_Response_202

export type ContactsImportContactsRequestJson = { readonly "disableNotification"?: boolean, readonly "emailBlacklist"?: boolean, readonly "emptyContactsAttributes"?: boolean, readonly "fileBody"?: string, readonly "fileUrl"?: string, readonly "jsonBody"?: globalThis.ReadonlyArray<ContactsImportPostRequestBodyContentApplicationJsonSchemaJsonBodyItems>, readonly "listIds"?: globalThis.ReadonlyArray<number>, readonly "consentGroupIds"?: globalThis.ReadonlyArray<number>, readonly "newList"?: ContactsImportPostRequestBodyContentApplicationJsonSchemaNewList, readonly "notifyUrl"?: string, readonly "smsBlacklist"?: boolean, readonly "updateExistingContacts"?: boolean }

export const ContactsImportContactsRequestJson = Schema.Struct({ "disableNotification": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "emailBlacklist": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "emptyContactsAttributes": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "fileBody": Schema.optionalKey(Schema.String), "fileUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "jsonBody": Schema.optionalKey(Schema.Array(ContactsImportPostRequestBodyContentApplicationJsonSchemaJsonBodyItems)), "listIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "consentGroupIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "newList": Schema.optionalKey(ContactsImportPostRequestBodyContentApplicationJsonSchemaNewList), "notifyUrl": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "smsBlacklist": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "updateExistingContacts": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })) })

export type ContactsImportContacts202 = Contacts_importContacts_Response_202

export const ContactsImportContacts202 = Contacts_importContacts_Response_202

export type ConsentGroupsGetConsentGroupsQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "id"?: number, readonly "name"?: string, readonly "signupMode"?: ContactsConsentGroupsGetParametersSignupMode }

export const ConsentGroupsGetConsentGroupsQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(50).annotate({ "expected": "a value less than or equal to 50" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String), "signupMode": Schema.optionalKey(ContactsConsentGroupsGetParametersSignupMode) })

export type ConsentGroupsGetConsentGroups200 = ConsentGroupsListResponse

export const ConsentGroupsGetConsentGroups200 = ConsentGroupsListResponse

export type ConsentGroupsCreateConsentGroupRequestJson = CreateConsentGroupRequest

export const ConsentGroupsCreateConsentGroupRequestJson = CreateConsentGroupRequest

export type ConsentGroupsCreateConsentGroup201 = ConsentGroup

export const ConsentGroupsCreateConsentGroup201 = ConsentGroup

export type ConsentGroupsGetConsentGroupPathParams = { readonly "id": number }

export const ConsentGroupsGetConsentGroupPathParams = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ConsentGroupsGetConsentGroup200 = ConsentGroup

export const ConsentGroupsGetConsentGroup200 = ConsentGroup

export type ConsentGroupsUpdateConsentGroupPathParams = { readonly "id": number }

export const ConsentGroupsUpdateConsentGroupPathParams = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ConsentGroupsUpdateConsentGroupRequestJson = UpdateConsentGroupRequest

export const ConsentGroupsUpdateConsentGroupRequestJson = UpdateConsentGroupRequest

export type ConsentGroupsUpdateConsentGroup200 = ConsentGroup

export const ConsentGroupsUpdateConsentGroup200 = ConsentGroup

export type ConsentGroupsDeleteConsentGroupPathParams = { readonly "id": number }

export const ConsentGroupsDeleteConsentGroupPathParams = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ConsentGroupsDeleteConsentGroup204 = { readonly [x: string]: Schema.Json }

export const ConsentGroupsDeleteConsentGroup204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class ContactsGroup extends HttpApiGroup.make("contacts")
  .add(HttpApiEndpoint.put("updateAttribute", "/contacts/attributes/:attributeCategory/:attributeName", { params: ContactsUpdateAttributePathParams, payload: ContactsUpdateAttributeRequestJson, success: ContactsUpdateAttribute204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "contacts.updateAttribute")
      .annotate(OpenApi.Summary, "Update contact attribute"), 
    HttpApiEndpoint.post("createAttribute", "/contacts/attributes/:attributeCategory/:attributeName", { params: ContactsCreateAttributePathParams, payload: ContactsCreateAttributeRequestJson, success: ContactsCreateAttribute201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "contacts.createAttribute")
      .annotate(OpenApi.Summary, "Create contact attribute"), 
    HttpApiEndpoint.delete("deleteAttribute", "/contacts/attributes/:attributeCategory/:attributeName", { params: ContactsDeleteAttributePathParams, success: ContactsDeleteAttribute204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "contacts.deleteAttribute")
      .annotate(OpenApi.Summary, "Delete an attribute"), 
    HttpApiEndpoint.get("getAttributes", "/contacts/attributes", { success: ContactsGetAttributes200 })
      .annotate(OpenApi.Identifier, "contacts.getAttributes")
      .annotate(OpenApi.Summary, "List all attributes"), 
    HttpApiEndpoint.delete("deleteMultiAttributeOptions", "/contacts/attributes/:attributeType/:multipleChoiceAttribute/:multipleChoiceAttributeOption", { params: ContactsDeleteMultiAttributeOptionsPathParams, success: ContactsDeleteMultiAttributeOptions204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "contacts.deleteMultiAttributeOptions")
      .annotate(OpenApi.Summary, "Delete a multiple-choice attribute option"), 
    HttpApiEndpoint.get("getLists", "/contacts/lists", { query: ContactsGetListsQuery, success: ContactsGetLists200 })
      .annotate(OpenApi.Identifier, "contacts.getLists")
      .annotate(OpenApi.Summary, "Get all the lists"), 
    HttpApiEndpoint.post("createList", "/contacts/lists", { payload: ContactsCreateListRequestJson, success: ContactsCreateList201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "contacts.createList")
      .annotate(OpenApi.Summary, "Create a list"), 
    HttpApiEndpoint.get("getList", "/contacts/lists/:listId", { params: ContactsGetListPathParams, query: ContactsGetListQuery, success: ContactsGetList200 })
      .annotate(OpenApi.Identifier, "contacts.getList")
      .annotate(OpenApi.Summary, "Get a list's details"), 
    HttpApiEndpoint.put("updateList", "/contacts/lists/:listId", { params: ContactsUpdateListPathParams, payload: ContactsUpdateListRequestJson, success: ContactsUpdateList204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "contacts.updateList")
      .annotate(OpenApi.Summary, "Update a list"), 
    HttpApiEndpoint.delete("deleteList", "/contacts/lists/:listId", { params: ContactsDeleteListPathParams, success: ContactsDeleteList204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "contacts.deleteList")
      .annotate(OpenApi.Summary, "Delete a list"), 
    HttpApiEndpoint.get("getContactsFromList", "/contacts/lists/:listId/contacts", { params: ContactsGetContactsFromListPathParams, query: ContactsGetContactsFromListQuery, success: ContactsGetContactsFromList200 })
      .annotate(OpenApi.Identifier, "contacts.getContactsFromList")
      .annotate(OpenApi.Summary, "Get contacts in a list"), 
    HttpApiEndpoint.post("removeContactFromList", "/contacts/lists/:listId/contacts/remove", { params: ContactsRemoveContactFromListPathParams, payload: ContactsRemoveContactFromListRequestJson, success: ContactsRemoveContactFromList201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "contacts.removeContactFromList")
      .annotate(OpenApi.Summary, "Delete a contact from a list"), 
    HttpApiEndpoint.post("addContactToList", "/contacts/lists/:listId/contacts/add", { params: ContactsAddContactToListPathParams, payload: ContactsAddContactToListRequestJson, success: ContactsAddContactToList201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "contacts.addContactToList")
      .annotate(OpenApi.Summary, "Add existing contacts to a list"), 
    HttpApiEndpoint.get("getFolders", "/contacts/folders", { query: ContactsGetFoldersQuery, success: ContactsGetFolders200 })
      .annotate(OpenApi.Identifier, "contacts.getFolders")
      .annotate(OpenApi.Summary, "Get all folders"), 
    HttpApiEndpoint.post("createFolder", "/contacts/folders", { payload: ContactsCreateFolderRequestJson, success: ContactsCreateFolder201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "contacts.createFolder")
      .annotate(OpenApi.Summary, "Create a folder"), 
    HttpApiEndpoint.get("getFolder", "/contacts/folders/:folderId", { params: ContactsGetFolderPathParams, success: ContactsGetFolder200 })
      .annotate(OpenApi.Identifier, "contacts.getFolder")
      .annotate(OpenApi.Summary, "Returns a folder's details"), 
    HttpApiEndpoint.put("updateFolder", "/contacts/folders/:folderId", { params: ContactsUpdateFolderPathParams, payload: ContactsUpdateFolderRequestJson, success: ContactsUpdateFolder204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "contacts.updateFolder")
      .annotate(OpenApi.Summary, "Update a folder"), 
    HttpApiEndpoint.delete("deleteFolder", "/contacts/folders/:folderId", { params: ContactsDeleteFolderPathParams, success: ContactsDeleteFolder204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "contacts.deleteFolder")
      .annotate(OpenApi.Summary, "Delete a folder (and all its lists)"), 
    HttpApiEndpoint.get("getFolderLists", "/contacts/folders/:folderId/lists", { params: ContactsGetFolderListsPathParams, query: ContactsGetFolderListsQuery, success: ContactsGetFolderLists200 })
      .annotate(OpenApi.Identifier, "contacts.getFolderLists")
      .annotate(OpenApi.Summary, "Get lists in a folder"), 
    HttpApiEndpoint.get("getContacts", "/contacts", { query: ContactsGetContactsQuery, success: ContactsGetContacts200 })
      .annotate(OpenApi.Identifier, "contacts.getContacts")
      .annotate(OpenApi.Summary, "Get all the contacts"), 
    HttpApiEndpoint.post("createContact", "/contacts", { payload: ContactsCreateContactRequestJson, success: ContactsCreateContact201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "contacts.createContact")
      .annotate(OpenApi.Summary, "Create a contact"), 
    HttpApiEndpoint.post("createDoiContact", "/contacts/doubleOptinConfirmation", { payload: ContactsCreateDoiContactRequestJson, success: ContactsCreateDoiContact201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "contacts.createDoiContact")
      .annotate(OpenApi.Summary, "Create Contact via DOI (Double-Opt-In) Flow"), 
    HttpApiEndpoint.get("getContactInfo", "/contacts/:identifier", { params: ContactsGetContactInfoPathParams, query: ContactsGetContactInfoQuery, success: ContactsGetContactInfo200 })
      .annotate(OpenApi.Identifier, "contacts.getContactInfo")
      .annotate(OpenApi.Summary, "Get a contact's details"), 
    HttpApiEndpoint.put("updateContact", "/contacts/:identifier", { params: ContactsUpdateContactPathParams, query: ContactsUpdateContactQuery, payload: ContactsUpdateContactRequestJson, success: ContactsUpdateContact204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "contacts.updateContact")
      .annotate(OpenApi.Summary, "Update a contact"), 
    HttpApiEndpoint.delete("deleteContact", "/contacts/:identifier", { params: ContactsDeleteContactPathParams, query: ContactsDeleteContactQuery, success: ContactsDeleteContact204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "contacts.deleteContact")
      .annotate(OpenApi.Summary, "Delete a contact"), 
    HttpApiEndpoint.get("getContactStats", "/contacts/:identifier/campaignStats", { params: ContactsGetContactStatsPathParams, query: ContactsGetContactStatsQuery, success: ContactsGetContactStats200 })
      .annotate(OpenApi.Identifier, "contacts.getContactStats")
      .annotate(OpenApi.Summary, "Get email campaigns' statistics for a contact"), 
    HttpApiEndpoint.get("getSegments", "/contacts/segments", { query: ContactsGetSegmentsQuery, success: ContactsGetSegments200 })
      .annotate(OpenApi.Identifier, "contacts.getSegments")
      .annotate(OpenApi.Summary, "Get all the segments"), 
    HttpApiEndpoint.post("requestContactExport", "/contacts/export", { payload: ContactsRequestContactExportRequestJson, success: ContactsRequestContactExport202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "contacts.requestContactExport")
      .annotate(OpenApi.Summary, "Export contacts"), 
    HttpApiEndpoint.post("importContacts", "/contacts/import", { payload: ContactsImportContactsRequestJson, success: ContactsImportContacts202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "contacts.importContacts")
      .annotate(OpenApi.Summary, "Import contacts")) {}

class ConsentGroupsGroup extends HttpApiGroup.make("consentGroups")
  .add(HttpApiEndpoint.get("getConsentGroups", "/contacts/consent-groups", { query: ConsentGroupsGetConsentGroupsQuery, success: ConsentGroupsGetConsentGroups200 })
      .annotate(OpenApi.Identifier, "consentGroups.getConsentGroups")
      .annotate(OpenApi.Summary, "List all consent groups"), 
    HttpApiEndpoint.post("createConsentGroup", "/contacts/consent-groups", { payload: ConsentGroupsCreateConsentGroupRequestJson, success: ConsentGroupsCreateConsentGroup201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "consentGroups.createConsentGroup")
      .annotate(OpenApi.Summary, "Create a consent group"), 
    HttpApiEndpoint.get("getConsentGroup", "/contacts/consent-groups/:id", { params: ConsentGroupsGetConsentGroupPathParams, success: ConsentGroupsGetConsentGroup200 })
      .annotate(OpenApi.Identifier, "consentGroups.getConsentGroup")
      .annotate(OpenApi.Summary, "Get a consent group"), 
    HttpApiEndpoint.put("updateConsentGroup", "/contacts/consent-groups/:id", { params: ConsentGroupsUpdateConsentGroupPathParams, payload: ConsentGroupsUpdateConsentGroupRequestJson, success: ConsentGroupsUpdateConsentGroup200 })
      .annotate(OpenApi.Identifier, "consentGroups.updateConsentGroup")
      .annotate(OpenApi.Summary, "Update a consent group"), 
    HttpApiEndpoint.delete("deleteConsentGroup", "/contacts/consent-groups/:id", { params: ConsentGroupsDeleteConsentGroupPathParams, success: ConsentGroupsDeleteConsentGroup204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "consentGroups.deleteConsentGroup")
      .annotate(OpenApi.Summary, "Delete a consent group")) {}

export class ContactManagement extends HttpApi.make("ContactManagement")
  .annotate(OpenApi.Title, "Contact Management")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(ContactsGroup, ConsentGroupsGroup) {}
