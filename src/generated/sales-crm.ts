import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"
import { Multipart } from "effect/http"

export type CompaniesGetParametersSort = "asc" | "desc"

export const CompaniesGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "identifier": "CompaniesGetParametersSort" })

export type CompanyAttributes = { readonly [x: string]: Schema.Json }

export const CompanyAttributes = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "CompanyAttributes" })

export type Company = { readonly "attributes"?: CompanyAttributes, readonly "id"?: string, readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>, readonly "linkedDealsIds"?: globalThis.ReadonlyArray<string> }

export const Company = Schema.Struct({ "attributes": Schema.optionalKey(CompanyAttributes), "id": Schema.optionalKey(Schema.String), "linkedContactsIds": Schema.optionalKey(Schema.Array(Schema.Int)), "linkedDealsIds": Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({ "identifier": "Company" })

export type Companies_getAllCompanies_Response_200 = { readonly "items"?: globalThis.ReadonlyArray<Company> }

export const Companies_getAllCompanies_Response_200 = Schema.Struct({ "items": Schema.optionalKey(Schema.Array(Company)) }).annotate({ "identifier": "Companies_getAllCompanies_Response_200" })

export type CompaniesPostRequestBodyContentApplicationJsonSchemaAttributes = { readonly [x: string]: Schema.Json }

export const CompaniesPostRequestBodyContentApplicationJsonSchemaAttributes = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "CompaniesPostRequestBodyContentApplicationJsonSchemaAttributes" })

export type Companies_createACompany_Response_200 = { readonly "id": string }

export const Companies_createACompany_Response_200 = Schema.Struct({ "id": Schema.String }).annotate({ "identifier": "Companies_createACompany_Response_200" })

export type CompaniesIdPatchRequestBodyContentApplicationJsonSchemaAttributes = { readonly [x: string]: Schema.Json }

export const CompaniesIdPatchRequestBodyContentApplicationJsonSchemaAttributes = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "CompaniesIdPatchRequestBodyContentApplicationJsonSchemaAttributes" })

export type CrmAttributesPostRequestBodyContentApplicationJsonSchemaAttributeType = "text" | "user" | "number" | "single-select" | "date" | "boolean" | "multi-choice"

export const CrmAttributesPostRequestBodyContentApplicationJsonSchemaAttributeType = Schema.Literals(["text", "user", "number", "single-select", "date", "boolean", "multi-choice"]).annotate({ "identifier": "CrmAttributesPostRequestBodyContentApplicationJsonSchemaAttributeType" })

export type CrmAttributesPostRequestBodyContentApplicationJsonSchemaObjectType = "companies" | "deals"

export const CrmAttributesPostRequestBodyContentApplicationJsonSchemaObjectType = Schema.Literals(["companies", "deals"]).annotate({ "identifier": "CrmAttributesPostRequestBodyContentApplicationJsonSchemaObjectType" })

export type Companies_createACompanyDealAttribute_Response_200 = { readonly "id": string }

export const Companies_createACompanyDealAttribute_Response_200 = Schema.Struct({ "id": Schema.String }).annotate({ "identifier": "Companies_createACompanyDealAttribute_Response_200" })

export type CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems = { readonly "key"?: string, readonly "value"?: string }

export const CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems = Schema.Struct({ "key": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems" })

export type CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItems = { readonly "internalName"?: string, readonly "attributeTypeName"?: string, readonly "label"?: string, readonly "attributeOptions"?: globalThis.ReadonlyArray<CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems>, readonly "isRequired"?: boolean, readonly "isValueReadonly"?: boolean }

export const CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItems = Schema.Struct({ "internalName": Schema.optionalKey(Schema.String), "attributeTypeName": Schema.optionalKey(Schema.String), "label": Schema.optionalKey(Schema.String), "attributeOptions": Schema.optionalKey(Schema.Array(CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems)), "isRequired": Schema.optionalKey(Schema.Boolean), "isValueReadonly": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItems" })

export type __HttpApiMultipartSingleFile = Multipart.PersistedFile

export const __HttpApiMultipartSingleFile = Multipart.SingleFileSchema

export type Companies_importCompaniesCreationAndUpdation_Response_200 = { readonly "processId"?: number }

export const Companies_importCompaniesCreationAndUpdation_Response_200 = Schema.Struct({ "processId": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "Companies_importCompaniesCreationAndUpdation_Response_200" })

export type PipelineStagesItems = { readonly "id"?: string, readonly "name"?: string }

export const PipelineStagesItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "PipelineStagesItems" })

export type Pipeline = { readonly "pipeline"?: string, readonly "pipeline_name"?: string, readonly "stages"?: globalThis.ReadonlyArray<PipelineStagesItems> }

export const Pipeline = Schema.Struct({ "pipeline": Schema.optionalKey(Schema.String), "pipeline_name": Schema.optionalKey(Schema.String), "stages": Schema.optionalKey(Schema.Array(PipelineStagesItems)) }).annotate({ "identifier": "Pipeline" })

export type Pipelines = globalThis.ReadonlyArray<Pipeline>

export const Pipelines = Schema.Array(Pipeline).annotate({ "identifier": "Pipelines" })

export type CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems = { readonly "key"?: string, readonly "value"?: string }

export const CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems = Schema.Struct({ "key": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems" })

export type CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItems = { readonly "internalName"?: string, readonly "attributeTypeName"?: string, readonly "label"?: string, readonly "attributeOptions"?: globalThis.ReadonlyArray<CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems>, readonly "isRequired"?: boolean, readonly "isValueReadonly"?: boolean }

export const CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItems = Schema.Struct({ "internalName": Schema.optionalKey(Schema.String), "attributeTypeName": Schema.optionalKey(Schema.String), "label": Schema.optionalKey(Schema.String), "attributeOptions": Schema.optionalKey(Schema.Array(CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems)), "isRequired": Schema.optionalKey(Schema.Boolean), "isValueReadonly": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItems" })

export type CrmDealsGetParametersSort = "asc" | "desc"

export const CrmDealsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "identifier": "CrmDealsGetParametersSort" })

export type DealAttributes = { readonly [x: string]: Schema.Json }

export const DealAttributes = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "DealAttributes" })

export type Deal = { readonly "id"?: string, readonly "attributes"?: DealAttributes, readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>, readonly "linkedCompaniesIds"?: globalThis.ReadonlyArray<string> }

export const Deal = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "attributes": Schema.optionalKey(DealAttributes), "linkedContactsIds": Schema.optionalKey(Schema.Array(Schema.Int)), "linkedCompaniesIds": Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({ "identifier": "Deal" })

export type Deals_getAllDeals_Response_200 = { readonly "items"?: globalThis.ReadonlyArray<Deal> }

export const Deals_getAllDeals_Response_200 = Schema.Struct({ "items": Schema.optionalKey(Schema.Array(Deal)) }).annotate({ "identifier": "Deals_getAllDeals_Response_200" })

export type CrmDealsPostRequestBodyContentApplicationJsonSchemaAttributes = { readonly [x: string]: Schema.Json }

export const CrmDealsPostRequestBodyContentApplicationJsonSchemaAttributes = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "CrmDealsPostRequestBodyContentApplicationJsonSchemaAttributes" })

export type Deals_createADeal_Response_201 = { readonly "id": string }

export const Deals_createADeal_Response_201 = Schema.Struct({ "id": Schema.String }).annotate({ "identifier": "Deals_createADeal_Response_201" })

export type CrmDealsIdPatchRequestBodyContentApplicationJsonSchemaAttributes = { readonly [x: string]: Schema.Json }

export const CrmDealsIdPatchRequestBodyContentApplicationJsonSchemaAttributes = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "CrmDealsIdPatchRequestBodyContentApplicationJsonSchemaAttributes" })

export type Deals_importDealsCreationAndUpdation_Response_200 = { readonly "processId"?: number }

export const Deals_importDealsCreationAndUpdation_Response_200 = Schema.Struct({ "processId": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "Deals_importDealsCreationAndUpdation_Response_200" })

export type CrmTasktypesGetResponsesContentApplicationJsonSchemaItems = { readonly "id"?: string, readonly "title"?: string }

export const CrmTasktypesGetResponsesContentApplicationJsonSchemaItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "title": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CrmTasktypesGetResponsesContentApplicationJsonSchemaItems" })

export type CrmTasksGetParametersFilterStatus = "done" | "undone"

export const CrmTasksGetParametersFilterStatus = Schema.Literals(["done", "undone"]).annotate({ "identifier": "CrmTasksGetParametersFilterStatus" })

export type CrmTasksGetParametersFilterDate = "overdue" | "today" | "tomorrow" | "week" | "range"

export const CrmTasksGetParametersFilterDate = Schema.Literals(["overdue", "today", "tomorrow", "week", "range"]).annotate({ "identifier": "CrmTasksGetParametersFilterDate" })

export type CrmTasksGetParametersSort = "asc" | "desc"

export const CrmTasksGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "identifier": "CrmTasksGetParametersSort" })

export type Task = { readonly "id"?: string, readonly "taskTypeId": string, readonly "name": string, readonly "companiesIds"?: globalThis.ReadonlyArray<string>, readonly "dealsIds"?: globalThis.ReadonlyArray<string>, readonly "contactsIds"?: globalThis.ReadonlyArray<number>, readonly "assignToId"?: string, readonly "date": string, readonly "notes"?: string, readonly "done"?: boolean, readonly "createdAt"?: string, readonly "updatedAt"?: string }

export const Task = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "taskTypeId": Schema.String, "name": Schema.String, "companiesIds": Schema.optionalKey(Schema.Array(Schema.String)), "dealsIds": Schema.optionalKey(Schema.Array(Schema.String)), "contactsIds": Schema.optionalKey(Schema.Array(Schema.Int)), "assignToId": Schema.optionalKey(Schema.String), "date": Schema.String.annotate({ "format": "date-time" }), "notes": Schema.optionalKey(Schema.String), "done": Schema.optionalKey(Schema.Boolean), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "Task" })

export type Tasks_getAllTasks_Response_200 = { readonly "items"?: globalThis.ReadonlyArray<Task> }

export const Tasks_getAllTasks_Response_200 = Schema.Struct({ "items": Schema.optionalKey(Schema.Array(Task)) }).annotate({ "identifier": "Tasks_getAllTasks_Response_200" })

export type TaskReminderTypesItems = "email" | "push"

export const TaskReminderTypesItems = Schema.Literals(["email", "push"]).annotate({ "identifier": "TaskReminderTypesItems" })

export type TaskReminderUnit = "minutes" | "hours" | "weeks" | "days"

export const TaskReminderUnit = Schema.Literals(["minutes", "hours", "weeks", "days"]).annotate({ "identifier": "TaskReminderUnit" })

export type TaskReminder = { readonly "types": globalThis.ReadonlyArray<TaskReminderTypesItems>, readonly "unit": TaskReminderUnit, readonly "value": number }

export const TaskReminder = Schema.Struct({ "types": Schema.Array(TaskReminderTypesItems), "unit": TaskReminderUnit, "value": Schema.Int }).annotate({ "identifier": "TaskReminder" })

export type Tasks_createATask_Response_201 = { readonly "id": string }

export const Tasks_createATask_Response_201 = Schema.Struct({ "id": Schema.String }).annotate({ "identifier": "Tasks_createATask_Response_201" })

export type CrmNotesGetParametersEntity = "companies" | "deals" | "contacts"

export const CrmNotesGetParametersEntity = Schema.Literals(["companies", "deals", "contacts"]).annotate({ "identifier": "CrmNotesGetParametersEntity" })

export type CrmNotesGetParametersSort = "asc" | "desc"

export const CrmNotesGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "identifier": "CrmNotesGetParametersSort" })

export type NoteAuthorId = { readonly [x: string]: Schema.Json }

export const NoteAuthorId = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "NoteAuthorId" })

export type Note = { readonly "id"?: string, readonly "text": string, readonly "contactIds"?: globalThis.ReadonlyArray<number>, readonly "companyIds"?: globalThis.ReadonlyArray<string>, readonly "dealIds"?: globalThis.ReadonlyArray<string>, readonly "authorId"?: NoteAuthorId, readonly "createdAt"?: string, readonly "updatedAt"?: string }

export const Note = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "text": Schema.String.check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" })).check(Schema.isMaxCodePoints(10000).annotate({ "expected": "a string with at most 10000 code points" })), "contactIds": Schema.optionalKey(Schema.Array(Schema.Int)), "companyIds": Schema.optionalKey(Schema.Array(Schema.String)), "dealIds": Schema.optionalKey(Schema.Array(Schema.String)), "authorId": Schema.optionalKey(NoteAuthorId), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "Note" })

export type NoteData = { readonly "companyIds"?: globalThis.ReadonlyArray<string>, readonly "contactIds"?: globalThis.ReadonlyArray<number>, readonly "dealIds"?: globalThis.ReadonlyArray<string>, readonly "text": string }

export const NoteData = Schema.Struct({ "companyIds": Schema.optionalKey(Schema.Array(Schema.String)), "contactIds": Schema.optionalKey(Schema.Array(Schema.Int)), "dealIds": Schema.optionalKey(Schema.Array(Schema.String)), "text": Schema.String.check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" })).check(Schema.isMaxCodePoints(10000).annotate({ "expected": "a string with at most 10000 code points" })) }).annotate({ "identifier": "NoteData" })

export type Notes_createANote_Response_200 = { readonly "id"?: string }

export const Notes_createANote_Response_200 = Schema.Struct({ "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Notes_createANote_Response_200" })

export type CrmFilesGetParametersEntity = "companies" | "deals" | "contacts"

export const CrmFilesGetParametersEntity = Schema.Literals(["companies", "deals", "contacts"]).annotate({ "identifier": "CrmFilesGetParametersEntity" })

export type CrmFilesGetParametersSort = "asc" | "desc"

export const CrmFilesGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "identifier": "CrmFilesGetParametersSort" })

export type FileData = { readonly "id"?: string, readonly "name"?: string, readonly "authorId"?: string, readonly "contactId"?: number, readonly "dealId"?: string, readonly "companyId"?: string, readonly "size"?: number, readonly "createdAt"?: string }

export const FileData = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String), "authorId": Schema.optionalKey(Schema.String), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "dealId": Schema.optionalKey(Schema.String), "companyId": Schema.optionalKey(Schema.String), "size": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "FileData" })

export type Files_downloadAFile_Response_200 = { readonly "fileUrl"?: string }

export const Files_downloadAFile_Response_200 = Schema.Struct({ "fileUrl": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Files_downloadAFile_Response_200" })

export type CompaniesGetAllCompaniesQuery = { readonly "filters[attributes.name]"?: string, readonly "linkedContactsIds"?: number, readonly "linkedDealsIds"?: string, readonly "modifiedSince"?: string, readonly "createdSince"?: string, readonly "page"?: number, readonly "limit"?: number, readonly "sort"?: CompaniesGetParametersSort, readonly "sortBy"?: string }

export const CompaniesGetAllCompaniesQuery = Schema.Struct({ "filters[attributes.name]": Schema.optionalKey(Schema.String), "linkedContactsIds": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "linkedDealsIds": Schema.optionalKey(Schema.String.annotate({ "format": "objectID" })), "modifiedSince": Schema.optionalKey(Schema.String), "createdSince": Schema.optionalKey(Schema.String), "page": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "limit": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(CompaniesGetParametersSort), "sortBy": Schema.optionalKey(Schema.String) })

export type CompaniesGetAllCompanies200 = Companies_getAllCompanies_Response_200

export const CompaniesGetAllCompanies200 = Companies_getAllCompanies_Response_200

export type CompaniesCreateACompanyRequestJson = { readonly "attributes"?: CompaniesPostRequestBodyContentApplicationJsonSchemaAttributes, readonly "countryCode"?: number, readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>, readonly "linkedDealsIds"?: globalThis.ReadonlyArray<string>, readonly "name": string }

export const CompaniesCreateACompanyRequestJson = Schema.Struct({ "attributes": Schema.optionalKey(CompaniesPostRequestBodyContentApplicationJsonSchemaAttributes), "countryCode": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "linkedContactsIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "linkedDealsIds": Schema.optionalKey(Schema.Array(Schema.String.annotate({ "format": "objectID" }))), "name": Schema.String })

export type CompaniesCreateACompany200 = Companies_createACompany_Response_200

export const CompaniesCreateACompany200 = Companies_createACompany_Response_200

export type CompaniesGetACompanyPathParams = { readonly "id": string }

export const CompaniesGetACompanyPathParams = Schema.Struct({ "id": Schema.String })

export type CompaniesGetACompany200 = Company

export const CompaniesGetACompany200 = Company

export type CompaniesDeleteACompanyPathParams = { readonly "id": string }

export const CompaniesDeleteACompanyPathParams = Schema.Struct({ "id": Schema.String })

export type CompaniesDeleteACompany204 = { readonly [x: string]: Schema.Json }

export const CompaniesDeleteACompany204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type CompaniesUpdateACompanyPathParams = { readonly "id": string }

export const CompaniesUpdateACompanyPathParams = Schema.Struct({ "id": Schema.String })

export type CompaniesUpdateACompanyRequestJson = { readonly "attributes"?: CompaniesIdPatchRequestBodyContentApplicationJsonSchemaAttributes, readonly "countryCode"?: number, readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>, readonly "linkedDealsIds"?: globalThis.ReadonlyArray<string>, readonly "name"?: string }

export const CompaniesUpdateACompanyRequestJson = Schema.Struct({ "attributes": Schema.optionalKey(CompaniesIdPatchRequestBodyContentApplicationJsonSchemaAttributes), "countryCode": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "linkedContactsIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "linkedDealsIds": Schema.optionalKey(Schema.Array(Schema.String.annotate({ "format": "objectID" }))), "name": Schema.optionalKey(Schema.String) })

export type CompaniesUpdateACompany200 = Company

export const CompaniesUpdateACompany200 = Company

export type CompaniesCreateACompanyDealAttributeRequestJson = { readonly "attributeType": CrmAttributesPostRequestBodyContentApplicationJsonSchemaAttributeType, readonly "description"?: string, readonly "label": string, readonly "objectType": CrmAttributesPostRequestBodyContentApplicationJsonSchemaObjectType, readonly "optionsLabels"?: globalThis.ReadonlyArray<string> }

export const CompaniesCreateACompanyDealAttributeRequestJson = Schema.Struct({ "attributeType": CrmAttributesPostRequestBodyContentApplicationJsonSchemaAttributeType, "description": Schema.optionalKey(Schema.String), "label": Schema.String, "objectType": CrmAttributesPostRequestBodyContentApplicationJsonSchemaObjectType, "optionsLabels": Schema.optionalKey(Schema.Array(Schema.String)) })

export type CompaniesCreateACompanyDealAttribute200 = Companies_createACompanyDealAttribute_Response_200

export const CompaniesCreateACompanyDealAttribute200 = Companies_createACompanyDealAttribute_Response_200

export type CompaniesGetCompanyAttributes200 = globalThis.ReadonlyArray<CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItems>

export const CompaniesGetCompanyAttributes200 = Schema.Array(CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItems)

export type CompaniesLinkAndUnlinkCompanyWithContactAndDealPathParams = { readonly "id": string }

export const CompaniesLinkAndUnlinkCompanyWithContactAndDealPathParams = Schema.Struct({ "id": Schema.String })

export type CompaniesLinkAndUnlinkCompanyWithContactAndDealRequestJson = { readonly "linkContactIds"?: globalThis.ReadonlyArray<number>, readonly "linkDealsIds"?: globalThis.ReadonlyArray<string>, readonly "unlinkContactIds"?: globalThis.ReadonlyArray<number>, readonly "unlinkDealsIds"?: globalThis.ReadonlyArray<string> }

export const CompaniesLinkAndUnlinkCompanyWithContactAndDealRequestJson = Schema.Struct({ "linkContactIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "linkDealsIds": Schema.optionalKey(Schema.Array(Schema.String)), "unlinkContactIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "unlinkDealsIds": Schema.optionalKey(Schema.Array(Schema.String)) })

export type CompaniesLinkAndUnlinkCompanyWithContactAndDeal204 = { readonly [x: string]: Schema.Json }

export const CompaniesLinkAndUnlinkCompanyWithContactAndDeal204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type CompaniesImportCompaniesCreationAndUpdationRequestFormData = { readonly "file"?: __HttpApiMultipartSingleFile, readonly "mapping"?: { readonly [x: string]: Schema.Json } }

export const CompaniesImportCompaniesCreationAndUpdationRequestFormData = Schema.Struct({ "file": Schema.optionalKey(__HttpApiMultipartSingleFile), "mapping": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))) })

export type CompaniesImportCompaniesCreationAndUpdation200 = Companies_importCompaniesCreationAndUpdation_Response_200

export const CompaniesImportCompaniesCreationAndUpdation200 = Companies_importCompaniesCreationAndUpdation_Response_200

export type DealsGetPipelineStages200 = Pipeline

export const DealsGetPipelineStages200 = Pipeline

export type DealsGetAPipelinePathParams = { readonly "pipelineID": string }

export const DealsGetAPipelinePathParams = Schema.Struct({ "pipelineID": Schema.String })

export type DealsGetAPipeline200 = Pipelines

export const DealsGetAPipeline200 = Pipelines

export type DealsGetAllPipelines200 = Pipelines

export const DealsGetAllPipelines200 = Pipelines

export type DealsGetDealAttributes200 = globalThis.ReadonlyArray<CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItems>

export const DealsGetDealAttributes200 = Schema.Array(CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItems)

export type DealsGetAllDealsQuery = { readonly "filters[attributes.deal_name]"?: string, readonly "filters[attributes.deal_owner]"?: string, readonly "filters[attributes.deal_stage]"?: string, readonly "filters[attributes.pipeline]"?: string, readonly "filters[linkedCompaniesIds]"?: string, readonly "filters[linkedContactsIds]"?: string, readonly "modifiedSince"?: string, readonly "createdSince"?: string, readonly "offset"?: number, readonly "limit"?: number, readonly "sort"?: CrmDealsGetParametersSort, readonly "sortBy"?: string }

export const DealsGetAllDealsQuery = Schema.Struct({ "filters[attributes.deal_name]": Schema.optionalKey(Schema.String), "filters[attributes.deal_owner]": Schema.optionalKey(Schema.String), "filters[attributes.deal_stage]": Schema.optionalKey(Schema.String), "filters[attributes.pipeline]": Schema.optionalKey(Schema.String), "filters[linkedCompaniesIds]": Schema.optionalKey(Schema.String), "filters[linkedContactsIds]": Schema.optionalKey(Schema.String), "modifiedSince": Schema.optionalKey(Schema.String), "createdSince": Schema.optionalKey(Schema.String), "offset": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(CrmDealsGetParametersSort), "sortBy": Schema.optionalKey(Schema.String) })

export type DealsGetAllDeals200 = Deals_getAllDeals_Response_200

export const DealsGetAllDeals200 = Deals_getAllDeals_Response_200

export type DealsCreateADealRequestJson = { readonly "attributes"?: CrmDealsPostRequestBodyContentApplicationJsonSchemaAttributes, readonly "linkedCompaniesIds"?: globalThis.ReadonlyArray<string>, readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>, readonly "name": string }

export const DealsCreateADealRequestJson = Schema.Struct({ "attributes": Schema.optionalKey(CrmDealsPostRequestBodyContentApplicationJsonSchemaAttributes), "linkedCompaniesIds": Schema.optionalKey(Schema.Array(Schema.String.annotate({ "format": "objectID" }))), "linkedContactsIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "name": Schema.String })

export type DealsCreateADeal201 = Deals_createADeal_Response_201

export const DealsCreateADeal201 = Deals_createADeal_Response_201

export type DealsGetADealPathParams = { readonly "id": string }

export const DealsGetADealPathParams = Schema.Struct({ "id": Schema.String })

export type DealsGetADeal200 = Deal

export const DealsGetADeal200 = Deal

export type DealsDeleteADealPathParams = { readonly "id": string }

export const DealsDeleteADealPathParams = Schema.Struct({ "id": Schema.String })

export type DealsDeleteADeal204 = { readonly [x: string]: Schema.Json }

export const DealsDeleteADeal204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type DealsUpdateADealPathParams = { readonly "id": string }

export const DealsUpdateADealPathParams = Schema.Struct({ "id": Schema.String })

export type DealsUpdateADealRequestJson = { readonly "attributes"?: CrmDealsIdPatchRequestBodyContentApplicationJsonSchemaAttributes, readonly "linkedCompaniesIds"?: globalThis.ReadonlyArray<string>, readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>, readonly "name"?: string }

export const DealsUpdateADealRequestJson = Schema.Struct({ "attributes": Schema.optionalKey(CrmDealsIdPatchRequestBodyContentApplicationJsonSchemaAttributes), "linkedCompaniesIds": Schema.optionalKey(Schema.Array(Schema.String.annotate({ "format": "objectID" }))), "linkedContactsIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "name": Schema.optionalKey(Schema.String) })

export type DealsUpdateADeal204 = { readonly [x: string]: Schema.Json }

export const DealsUpdateADeal204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type DealsLinkAndUnlinkADealWithContactsAndCompaniesPathParams = { readonly "id": string }

export const DealsLinkAndUnlinkADealWithContactsAndCompaniesPathParams = Schema.Struct({ "id": Schema.String })

export type DealsLinkAndUnlinkADealWithContactsAndCompaniesRequestJson = { readonly "linkCompanyIds"?: globalThis.ReadonlyArray<string>, readonly "linkContactIds"?: globalThis.ReadonlyArray<number>, readonly "unlinkCompanyIds"?: globalThis.ReadonlyArray<string>, readonly "unlinkContactIds"?: globalThis.ReadonlyArray<number> }

export const DealsLinkAndUnlinkADealWithContactsAndCompaniesRequestJson = Schema.Struct({ "linkCompanyIds": Schema.optionalKey(Schema.Array(Schema.String)), "linkContactIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "unlinkCompanyIds": Schema.optionalKey(Schema.Array(Schema.String)), "unlinkContactIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))) })

export type DealsLinkAndUnlinkADealWithContactsAndCompanies204 = { readonly [x: string]: Schema.Json }

export const DealsLinkAndUnlinkADealWithContactsAndCompanies204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type DealsImportDealsCreationAndUpdationRequestFormData = { readonly "file"?: __HttpApiMultipartSingleFile, readonly "mapping"?: { readonly [x: string]: Schema.Json } }

export const DealsImportDealsCreationAndUpdationRequestFormData = Schema.Struct({ "file": Schema.optionalKey(__HttpApiMultipartSingleFile), "mapping": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))) })

export type DealsImportDealsCreationAndUpdation200 = Deals_importDealsCreationAndUpdation_Response_200

export const DealsImportDealsCreationAndUpdation200 = Deals_importDealsCreationAndUpdation_Response_200

export type TasksGetAllTaskTypes200 = globalThis.ReadonlyArray<CrmTasktypesGetResponsesContentApplicationJsonSchemaItems>

export const TasksGetAllTaskTypes200 = Schema.Array(CrmTasktypesGetResponsesContentApplicationJsonSchemaItems)

export type TasksGetAllTasksQuery = { readonly "filter[type]"?: string, readonly "filter[status]"?: CrmTasksGetParametersFilterStatus, readonly "filter[date]"?: CrmTasksGetParametersFilterDate, readonly "filter[assignTo]"?: string, readonly "filter[contacts]"?: string, readonly "filter[deals]"?: string, readonly "filter[companies]"?: string, readonly "dateFrom"?: number, readonly "dateTo"?: number, readonly "offset"?: number, readonly "limit"?: number, readonly "sort"?: CrmTasksGetParametersSort, readonly "sortBy"?: string }

export const TasksGetAllTasksQuery = Schema.Struct({ "filter[type]": Schema.optionalKey(Schema.String), "filter[status]": Schema.optionalKey(CrmTasksGetParametersFilterStatus), "filter[date]": Schema.optionalKey(CrmTasksGetParametersFilterDate), "filter[assignTo]": Schema.optionalKey(Schema.String), "filter[contacts]": Schema.optionalKey(Schema.String), "filter[deals]": Schema.optionalKey(Schema.String), "filter[companies]": Schema.optionalKey(Schema.String), "dateFrom": Schema.optionalKey(Schema.Int), "dateTo": Schema.optionalKey(Schema.Int), "offset": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(CrmTasksGetParametersSort), "sortBy": Schema.optionalKey(Schema.String) })

export type TasksGetAllTasks200 = Tasks_getAllTasks_Response_200

export const TasksGetAllTasks200 = Tasks_getAllTasks_Response_200

export type TasksCreateATaskRequestJson = { readonly "assignToId"?: string, readonly "companiesIds"?: globalThis.ReadonlyArray<string>, readonly "contactsIds"?: globalThis.ReadonlyArray<number>, readonly "date": string, readonly "dealsIds"?: globalThis.ReadonlyArray<string>, readonly "done"?: boolean, readonly "duration"?: number, readonly "name": string, readonly "notes"?: string, readonly "reminder"?: TaskReminder, readonly "taskTypeId": string }

export const TasksCreateATaskRequestJson = Schema.Struct({ "assignToId": Schema.optionalKey(Schema.String), "companiesIds": Schema.optionalKey(Schema.Array(Schema.String)), "contactsIds": Schema.optionalKey(Schema.Array(Schema.Int)), "date": Schema.String.annotate({ "format": "date-time" }), "dealsIds": Schema.optionalKey(Schema.Array(Schema.String)), "done": Schema.optionalKey(Schema.Boolean), "duration": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "name": Schema.String, "notes": Schema.optionalKey(Schema.String), "reminder": Schema.optionalKey(TaskReminder), "taskTypeId": Schema.String })

export type TasksCreateATask201 = Tasks_createATask_Response_201

export const TasksCreateATask201 = Tasks_createATask_Response_201

export type TasksGetATaskPathParams = { readonly "id": string }

export const TasksGetATaskPathParams = Schema.Struct({ "id": Schema.String })

export type TasksGetATask200 = Task

export const TasksGetATask200 = Task

export type TasksDeleteATaskPathParams = { readonly "id": string }

export const TasksDeleteATaskPathParams = Schema.Struct({ "id": Schema.String })

export type TasksDeleteATask204 = { readonly [x: string]: Schema.Json }

export const TasksDeleteATask204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type TasksUpdateATaskPathParams = { readonly "id": string }

export const TasksUpdateATaskPathParams = Schema.Struct({ "id": Schema.String })

export type TasksUpdateATaskRequestJson = { readonly "assignToId"?: string, readonly "companiesIds"?: globalThis.ReadonlyArray<string>, readonly "contactsIds"?: globalThis.ReadonlyArray<number>, readonly "date"?: string, readonly "dealsIds"?: globalThis.ReadonlyArray<string>, readonly "done"?: boolean, readonly "duration"?: number, readonly "name"?: string, readonly "notes"?: string, readonly "reminder"?: TaskReminder, readonly "taskTypeId"?: string }

export const TasksUpdateATaskRequestJson = Schema.Struct({ "assignToId": Schema.optionalKey(Schema.String), "companiesIds": Schema.optionalKey(Schema.Array(Schema.String)), "contactsIds": Schema.optionalKey(Schema.Array(Schema.Int)), "date": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "dealsIds": Schema.optionalKey(Schema.Array(Schema.String)), "done": Schema.optionalKey(Schema.Boolean), "duration": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String), "notes": Schema.optionalKey(Schema.String), "reminder": Schema.optionalKey(TaskReminder), "taskTypeId": Schema.optionalKey(Schema.String) })

export type TasksUpdateATask204 = { readonly [x: string]: Schema.Json }

export const TasksUpdateATask204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type NotesGetAllNotesQuery = { readonly "entity"?: CrmNotesGetParametersEntity, readonly "entityIds"?: string, readonly "dateFrom"?: number, readonly "dateTo"?: number, readonly "offset"?: number, readonly "limit"?: number, readonly "sort"?: CrmNotesGetParametersSort }

export const NotesGetAllNotesQuery = Schema.Struct({ "entity": Schema.optionalKey(CrmNotesGetParametersEntity), "entityIds": Schema.optionalKey(Schema.String), "dateFrom": Schema.optionalKey(Schema.Int), "dateTo": Schema.optionalKey(Schema.Int), "offset": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(CrmNotesGetParametersSort) })

export type NotesGetAllNotes200 = globalThis.ReadonlyArray<Note>

export const NotesGetAllNotes200 = Schema.Array(Note)

export type NotesCreateANoteRequestJson = NoteData

export const NotesCreateANoteRequestJson = NoteData

export type NotesCreateANote200 = Notes_createANote_Response_200

export const NotesCreateANote200 = Notes_createANote_Response_200

export type NotesGetANotePathParams = { readonly "id": string }

export const NotesGetANotePathParams = Schema.Struct({ "id": Schema.String })

export type NotesGetANote200 = Note

export const NotesGetANote200 = Note

export type NotesDeleteANotePathParams = { readonly "id": string }

export const NotesDeleteANotePathParams = Schema.Struct({ "id": Schema.String })

export type NotesDeleteANote204 = { readonly [x: string]: Schema.Json }

export const NotesDeleteANote204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type NotesUpdateANotePathParams = { readonly "id": string }

export const NotesUpdateANotePathParams = Schema.Struct({ "id": Schema.String })

export type NotesUpdateANoteRequestJson = NoteData

export const NotesUpdateANoteRequestJson = NoteData

export type NotesUpdateANote204 = { readonly [x: string]: Schema.Json }

export const NotesUpdateANote204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type FilesGetAllFilesQuery = { readonly "entity"?: CrmFilesGetParametersEntity, readonly "entityIds"?: string, readonly "dateFrom"?: number, readonly "dateTo"?: number, readonly "offset"?: number, readonly "limit"?: number, readonly "sort"?: CrmFilesGetParametersSort }

export const FilesGetAllFilesQuery = Schema.Struct({ "entity": Schema.optionalKey(CrmFilesGetParametersEntity), "entityIds": Schema.optionalKey(Schema.String), "dateFrom": Schema.optionalKey(Schema.Int), "dateTo": Schema.optionalKey(Schema.Int), "offset": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(CrmFilesGetParametersSort) })

export type FilesGetAllFiles200 = globalThis.ReadonlyArray<FileData>

export const FilesGetAllFiles200 = Schema.Array(FileData)

export type FilesUploadAFileRequestFormData = { readonly "companyId"?: string, readonly "contactId"?: number, readonly "dealId"?: string, readonly "file": __HttpApiMultipartSingleFile }

export const FilesUploadAFileRequestFormData = Schema.Struct({ "companyId": Schema.optionalKey(Schema.String), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "dealId": Schema.optionalKey(Schema.String), "file": __HttpApiMultipartSingleFile })

export type FilesUploadAFile201 = FileData

export const FilesUploadAFile201 = FileData

export type FilesDownloadAFilePathParams = { readonly "id": string }

export const FilesDownloadAFilePathParams = Schema.Struct({ "id": Schema.String })

export type FilesDownloadAFile200 = Files_downloadAFile_Response_200

export const FilesDownloadAFile200 = Files_downloadAFile_Response_200

export type FilesDeleteAFilePathParams = { readonly "id": string }

export const FilesDeleteAFilePathParams = Schema.Struct({ "id": Schema.String })

export type FilesDeleteAFile204 = { readonly [x: string]: Schema.Json }

export const FilesDeleteAFile204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type FilesGetFileDetailsPathParams = { readonly "id": string }

export const FilesGetFileDetailsPathParams = Schema.Struct({ "id": Schema.String })

export type FilesGetFileDetails200 = FileData

export const FilesGetFileDetails200 = FileData

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class CompaniesGroup extends HttpApiGroup.make("companies")
  .add(HttpApiEndpoint.get("getAllCompanies", "/companies", { query: CompaniesGetAllCompaniesQuery, success: CompaniesGetAllCompanies200 })
      .annotate(OpenApi.Identifier, "companies.getAllCompanies")
      .annotate(OpenApi.Summary, "Get all Companies"), 
    HttpApiEndpoint.post("createACompany", "/companies", { payload: CompaniesCreateACompanyRequestJson, success: CompaniesCreateACompany200 })
      .annotate(OpenApi.Identifier, "companies.createACompany")
      .annotate(OpenApi.Summary, "Create a company"), 
    HttpApiEndpoint.get("getACompany", "/companies/:id", { params: CompaniesGetACompanyPathParams, success: CompaniesGetACompany200 })
      .annotate(OpenApi.Identifier, "companies.getACompany")
      .annotate(OpenApi.Summary, "Get a company"), 
    HttpApiEndpoint.delete("deleteACompany", "/companies/:id", { params: CompaniesDeleteACompanyPathParams, success: CompaniesDeleteACompany204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "companies.deleteACompany")
      .annotate(OpenApi.Summary, "Delete a company"), 
    HttpApiEndpoint.patch("updateACompany", "/companies/:id", { params: CompaniesUpdateACompanyPathParams, payload: CompaniesUpdateACompanyRequestJson, success: CompaniesUpdateACompany200 })
      .annotate(OpenApi.Identifier, "companies.updateACompany")
      .annotate(OpenApi.Summary, "Update a company"), 
    HttpApiEndpoint.post("createACompanyDealAttribute", "/crm/attributes", { payload: CompaniesCreateACompanyDealAttributeRequestJson, success: CompaniesCreateACompanyDealAttribute200 })
      .annotate(OpenApi.Identifier, "companies.createACompanyDealAttribute")
      .annotate(OpenApi.Summary, "Create a company/deal attribute"), 
    HttpApiEndpoint.get("getCompanyAttributes", "/crm/attributes/companies", { success: CompaniesGetCompanyAttributes200 })
      .annotate(OpenApi.Identifier, "companies.getCompanyAttributes")
      .annotate(OpenApi.Summary, "Get company attributes"), 
    HttpApiEndpoint.patch("linkAndUnlinkCompanyWithContactAndDeal", "/companies/link-unlink/:id", { params: CompaniesLinkAndUnlinkCompanyWithContactAndDealPathParams, payload: CompaniesLinkAndUnlinkCompanyWithContactAndDealRequestJson, success: CompaniesLinkAndUnlinkCompanyWithContactAndDeal204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "companies.linkAndUnlinkCompanyWithContactAndDeal")
      .annotate(OpenApi.Summary, "Link and Unlink company with contact and deal"), 
    HttpApiEndpoint.post("importCompaniesCreationAndUpdation", "/companies/import", { payload: CompaniesImportCompaniesCreationAndUpdationRequestFormData.pipe(HttpApiSchema.asMultipart()), success: CompaniesImportCompaniesCreationAndUpdation200 })
      .annotate(OpenApi.Identifier, "companies.importCompaniesCreationAndUpdation")
      .annotate(OpenApi.Summary, "Import companies(creation and updation)")) {}

class DealsGroup extends HttpApiGroup.make("deals")
  .add(HttpApiEndpoint.get("getPipelineStages", "/crm/pipeline/details", { success: DealsGetPipelineStages200 })
      .annotate(OpenApi.Identifier, "deals.getPipelineStages")
      .annotate(OpenApi.Summary, "Get pipeline stages")
      .annotate(OpenApi.Deprecated, true), 
    HttpApiEndpoint.get("getAPipeline", "/crm/pipeline/details/:pipelineID", { params: DealsGetAPipelinePathParams, success: DealsGetAPipeline200 })
      .annotate(OpenApi.Identifier, "deals.getAPipeline")
      .annotate(OpenApi.Summary, "Get a pipeline"), 
    HttpApiEndpoint.get("getAllPipelines", "/crm/pipeline/details/all", { success: DealsGetAllPipelines200 })
      .annotate(OpenApi.Identifier, "deals.getAllPipelines")
      .annotate(OpenApi.Summary, "Get all pipelines"), 
    HttpApiEndpoint.get("getDealAttributes", "/crm/attributes/deals", { success: DealsGetDealAttributes200 })
      .annotate(OpenApi.Identifier, "deals.getDealAttributes")
      .annotate(OpenApi.Summary, "Get deal attributes"), 
    HttpApiEndpoint.get("getAllDeals", "/crm/deals", { query: DealsGetAllDealsQuery, success: DealsGetAllDeals200 })
      .annotate(OpenApi.Identifier, "deals.getAllDeals")
      .annotate(OpenApi.Summary, "Get all deals"), 
    HttpApiEndpoint.post("createADeal", "/crm/deals", { payload: DealsCreateADealRequestJson, success: DealsCreateADeal201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "deals.createADeal")
      .annotate(OpenApi.Summary, "Create a deal"), 
    HttpApiEndpoint.get("getADeal", "/crm/deals/:id", { params: DealsGetADealPathParams, success: DealsGetADeal200 })
      .annotate(OpenApi.Identifier, "deals.getADeal")
      .annotate(OpenApi.Summary, "Get a deal"), 
    HttpApiEndpoint.delete("deleteADeal", "/crm/deals/:id", { params: DealsDeleteADealPathParams, success: DealsDeleteADeal204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "deals.deleteADeal")
      .annotate(OpenApi.Summary, "Delete a deal"), 
    HttpApiEndpoint.patch("updateADeal", "/crm/deals/:id", { params: DealsUpdateADealPathParams, payload: DealsUpdateADealRequestJson, success: DealsUpdateADeal204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "deals.updateADeal")
      .annotate(OpenApi.Summary, "Update a deal"), 
    HttpApiEndpoint.patch("linkAndUnlinkADealWithContactsAndCompanies", "/crm/deals/link-unlink/:id", { params: DealsLinkAndUnlinkADealWithContactsAndCompaniesPathParams, payload: DealsLinkAndUnlinkADealWithContactsAndCompaniesRequestJson, success: DealsLinkAndUnlinkADealWithContactsAndCompanies204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "deals.linkAndUnlinkADealWithContactsAndCompanies")
      .annotate(OpenApi.Summary, "Link and Unlink a deal with contacts and companies"), 
    HttpApiEndpoint.post("importDealsCreationAndUpdation", "/crm/deals/import", { payload: DealsImportDealsCreationAndUpdationRequestFormData.pipe(HttpApiSchema.asMultipart()), success: DealsImportDealsCreationAndUpdation200 })
      .annotate(OpenApi.Identifier, "deals.importDealsCreationAndUpdation")
      .annotate(OpenApi.Summary, "Import deals(creation and updation)")) {}

class TasksGroup extends HttpApiGroup.make("tasks")
  .add(HttpApiEndpoint.get("getAllTaskTypes", "/crm/tasktypes", { success: TasksGetAllTaskTypes200 })
      .annotate(OpenApi.Identifier, "tasks.getAllTaskTypes")
      .annotate(OpenApi.Summary, "Get all task types"), 
    HttpApiEndpoint.get("getAllTasks", "/crm/tasks", { query: TasksGetAllTasksQuery, success: TasksGetAllTasks200 })
      .annotate(OpenApi.Identifier, "tasks.getAllTasks")
      .annotate(OpenApi.Summary, "Get all tasks"), 
    HttpApiEndpoint.post("createATask", "/crm/tasks", { payload: TasksCreateATaskRequestJson, success: TasksCreateATask201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "tasks.createATask")
      .annotate(OpenApi.Summary, "Create a task"), 
    HttpApiEndpoint.get("getATask", "/crm/tasks/:id", { params: TasksGetATaskPathParams, success: TasksGetATask200 })
      .annotate(OpenApi.Identifier, "tasks.getATask")
      .annotate(OpenApi.Summary, "Get a task"), 
    HttpApiEndpoint.delete("deleteATask", "/crm/tasks/:id", { params: TasksDeleteATaskPathParams, success: TasksDeleteATask204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "tasks.deleteATask")
      .annotate(OpenApi.Summary, "Delete a task"), 
    HttpApiEndpoint.patch("updateATask", "/crm/tasks/:id", { params: TasksUpdateATaskPathParams, payload: TasksUpdateATaskRequestJson, success: TasksUpdateATask204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "tasks.updateATask")
      .annotate(OpenApi.Summary, "Update a task")) {}

class NotesGroup extends HttpApiGroup.make("notes")
  .add(HttpApiEndpoint.get("getAllNotes", "/crm/notes", { query: NotesGetAllNotesQuery, success: NotesGetAllNotes200 })
      .annotate(OpenApi.Identifier, "notes.getAllNotes")
      .annotate(OpenApi.Summary, "Get all notes"), 
    HttpApiEndpoint.post("createANote", "/crm/notes", { payload: NotesCreateANoteRequestJson, success: NotesCreateANote200 })
      .annotate(OpenApi.Identifier, "notes.createANote")
      .annotate(OpenApi.Summary, "Create a note"), 
    HttpApiEndpoint.get("getANote", "/crm/notes/:id", { params: NotesGetANotePathParams, success: NotesGetANote200 })
      .annotate(OpenApi.Identifier, "notes.getANote")
      .annotate(OpenApi.Summary, "Get a note"), 
    HttpApiEndpoint.delete("deleteANote", "/crm/notes/:id", { params: NotesDeleteANotePathParams, success: NotesDeleteANote204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "notes.deleteANote")
      .annotate(OpenApi.Summary, "Delete a note"), 
    HttpApiEndpoint.patch("updateANote", "/crm/notes/:id", { params: NotesUpdateANotePathParams, payload: NotesUpdateANoteRequestJson, success: NotesUpdateANote204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "notes.updateANote")
      .annotate(OpenApi.Summary, "Update a note")) {}

class FilesGroup extends HttpApiGroup.make("files")
  .add(HttpApiEndpoint.get("getAllFiles", "/crm/files", { query: FilesGetAllFilesQuery, success: FilesGetAllFiles200 })
      .annotate(OpenApi.Identifier, "files.getAllFiles")
      .annotate(OpenApi.Summary, "Get all files"), 
    HttpApiEndpoint.post("uploadAFile", "/crm/files", { payload: FilesUploadAFileRequestFormData.pipe(HttpApiSchema.asMultipart()), success: FilesUploadAFile201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "files.uploadAFile")
      .annotate(OpenApi.Summary, "Upload a file"), 
    HttpApiEndpoint.get("downloadAFile", "/crm/files/:id", { params: FilesDownloadAFilePathParams, success: FilesDownloadAFile200 })
      .annotate(OpenApi.Identifier, "files.downloadAFile")
      .annotate(OpenApi.Summary, "Download a file"), 
    HttpApiEndpoint.delete("deleteAFile", "/crm/files/:id", { params: FilesDeleteAFilePathParams, success: FilesDeleteAFile204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "files.deleteAFile")
      .annotate(OpenApi.Summary, "Delete a file"), 
    HttpApiEndpoint.get("getFileDetails", "/crm/files/:id/data", { params: FilesGetFileDetailsPathParams, success: FilesGetFileDetails200 })
      .annotate(OpenApi.Identifier, "files.getFileDetails")
      .annotate(OpenApi.Summary, "Get file details")) {}

export class SalesCrm extends HttpApi.make("SalesCrm")
  .annotate(OpenApi.Title, "Sales CRM")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(CompaniesGroup, DealsGroup, TasksGroup, NotesGroup, FilesGroup) {}
