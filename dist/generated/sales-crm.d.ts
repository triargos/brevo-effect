import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity } from "effect/http-api";
import { Multipart } from "effect/http";
export type CompaniesGetParametersSort = "asc" | "desc";
export declare const CompaniesGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type CompanyAttributes = {
    readonly [x: string]: Schema.Json;
};
export declare const CompanyAttributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Company = {
    readonly "attributes"?: CompanyAttributes;
    readonly "id"?: string;
    readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>;
    readonly "linkedDealsIds"?: globalThis.ReadonlyArray<string>;
};
export declare const Company: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type Companies_getAllCompanies_Response_200 = {
    readonly "items"?: globalThis.ReadonlyArray<Company>;
};
export declare const Companies_getAllCompanies_Response_200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
        readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>>>;
}>;
export type CompaniesPostRequestBodyContentApplicationJsonSchemaAttributes = {
    readonly [x: string]: Schema.Json;
};
export declare const CompaniesPostRequestBodyContentApplicationJsonSchemaAttributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Companies_createACompany_Response_200 = {
    readonly "id": string;
};
export declare const Companies_createACompany_Response_200: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CompaniesIdPatchRequestBodyContentApplicationJsonSchemaAttributes = {
    readonly [x: string]: Schema.Json;
};
export declare const CompaniesIdPatchRequestBodyContentApplicationJsonSchemaAttributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type CrmAttributesPostRequestBodyContentApplicationJsonSchemaAttributeType = "text" | "user" | "number" | "single-select" | "date" | "boolean" | "multi-choice";
export declare const CrmAttributesPostRequestBodyContentApplicationJsonSchemaAttributeType: Schema.Literals<readonly ["text", "user", "number", "single-select", "date", "boolean", "multi-choice"]>;
export type CrmAttributesPostRequestBodyContentApplicationJsonSchemaObjectType = "companies" | "deals";
export declare const CrmAttributesPostRequestBodyContentApplicationJsonSchemaObjectType: Schema.Literals<readonly ["companies", "deals"]>;
export type Companies_createACompanyDealAttribute_Response_200 = {
    readonly "id": string;
};
export declare const Companies_createACompanyDealAttribute_Response_200: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems = {
    readonly "key"?: string;
    readonly "value"?: string;
};
export declare const CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems: Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.String>;
}>;
export type CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItems = {
    readonly "internalName"?: string;
    readonly "attributeTypeName"?: string;
    readonly "label"?: string;
    readonly "attributeOptions"?: globalThis.ReadonlyArray<CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems>;
    readonly "isRequired"?: boolean;
    readonly "isValueReadonly"?: boolean;
};
export declare const CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItems: Schema.Struct<{
    readonly internalName: Schema.optionalKey<Schema.String>;
    readonly attributeTypeName: Schema.optionalKey<Schema.String>;
    readonly label: Schema.optionalKey<Schema.String>;
    readonly attributeOptions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly isRequired: Schema.optionalKey<Schema.Boolean>;
    readonly isValueReadonly: Schema.optionalKey<Schema.Boolean>;
}>;
export type __HttpApiMultipartSingleFile = Multipart.PersistedFile;
export declare const __HttpApiMultipartSingleFile: Schema.decodeTo<Multipart.PersistedFileSchema, Schema.$Array<Multipart.PersistedFileSchema>, never, never>;
export type Companies_importCompaniesCreationAndUpdation_Response_200 = {
    readonly "processId"?: number;
};
export declare const Companies_importCompaniesCreationAndUpdation_Response_200: Schema.Struct<{
    readonly processId: Schema.optionalKey<Schema.Int>;
}>;
export type PipelineStagesItems = {
    readonly "id"?: string;
    readonly "name"?: string;
};
export declare const PipelineStagesItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type Pipeline = {
    readonly "pipeline"?: string;
    readonly "pipeline_name"?: string;
    readonly "stages"?: globalThis.ReadonlyArray<PipelineStagesItems>;
};
export declare const Pipeline: Schema.Struct<{
    readonly pipeline: Schema.optionalKey<Schema.String>;
    readonly pipeline_name: Schema.optionalKey<Schema.String>;
    readonly stages: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type Pipelines = globalThis.ReadonlyArray<Pipeline>;
export declare const Pipelines: Schema.$Array<Schema.Struct<{
    readonly pipeline: Schema.optionalKey<Schema.String>;
    readonly pipeline_name: Schema.optionalKey<Schema.String>;
    readonly stages: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
}>>;
export type CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems = {
    readonly "key"?: string;
    readonly "value"?: string;
};
export declare const CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems: Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.String>;
}>;
export type CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItems = {
    readonly "internalName"?: string;
    readonly "attributeTypeName"?: string;
    readonly "label"?: string;
    readonly "attributeOptions"?: globalThis.ReadonlyArray<CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItemsAttributeOptionsItems>;
    readonly "isRequired"?: boolean;
    readonly "isValueReadonly"?: boolean;
};
export declare const CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItems: Schema.Struct<{
    readonly internalName: Schema.optionalKey<Schema.String>;
    readonly attributeTypeName: Schema.optionalKey<Schema.String>;
    readonly label: Schema.optionalKey<Schema.String>;
    readonly attributeOptions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly isRequired: Schema.optionalKey<Schema.Boolean>;
    readonly isValueReadonly: Schema.optionalKey<Schema.Boolean>;
}>;
export type CrmDealsGetParametersSort = "asc" | "desc";
export declare const CrmDealsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type DealAttributes = {
    readonly [x: string]: Schema.Json;
};
export declare const DealAttributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Deal = {
    readonly "id"?: string;
    readonly "attributes"?: DealAttributes;
    readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>;
    readonly "linkedCompaniesIds"?: globalThis.ReadonlyArray<string>;
};
export declare const Deal: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly linkedCompaniesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type Deals_getAllDeals_Response_200 = {
    readonly "items"?: globalThis.ReadonlyArray<Deal>;
};
export declare const Deals_getAllDeals_Response_200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
        readonly linkedCompaniesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>>>;
}>;
export type CrmDealsPostRequestBodyContentApplicationJsonSchemaAttributes = {
    readonly [x: string]: Schema.Json;
};
export declare const CrmDealsPostRequestBodyContentApplicationJsonSchemaAttributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Deals_createADeal_Response_201 = {
    readonly "id": string;
};
export declare const Deals_createADeal_Response_201: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CrmDealsIdPatchRequestBodyContentApplicationJsonSchemaAttributes = {
    readonly [x: string]: Schema.Json;
};
export declare const CrmDealsIdPatchRequestBodyContentApplicationJsonSchemaAttributes: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Deals_importDealsCreationAndUpdation_Response_200 = {
    readonly "processId"?: number;
};
export declare const Deals_importDealsCreationAndUpdation_Response_200: Schema.Struct<{
    readonly processId: Schema.optionalKey<Schema.Int>;
}>;
export type CrmTasktypesGetResponsesContentApplicationJsonSchemaItems = {
    readonly "id"?: string;
    readonly "title"?: string;
};
export declare const CrmTasktypesGetResponsesContentApplicationJsonSchemaItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly title: Schema.optionalKey<Schema.String>;
}>;
export type CrmTasksGetParametersFilterStatus = "done" | "undone";
export declare const CrmTasksGetParametersFilterStatus: Schema.Literals<readonly ["done", "undone"]>;
export type CrmTasksGetParametersFilterDate = "overdue" | "today" | "tomorrow" | "week" | "range";
export declare const CrmTasksGetParametersFilterDate: Schema.Literals<readonly ["overdue", "today", "tomorrow", "week", "range"]>;
export type CrmTasksGetParametersSort = "asc" | "desc";
export declare const CrmTasksGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type Task = {
    readonly "id"?: string;
    readonly "taskTypeId": string;
    readonly "name": string;
    readonly "companiesIds"?: globalThis.ReadonlyArray<string>;
    readonly "dealsIds"?: globalThis.ReadonlyArray<string>;
    readonly "contactsIds"?: globalThis.ReadonlyArray<number>;
    readonly "assignToId"?: string;
    readonly "date": string;
    readonly "notes"?: string;
    readonly "done"?: boolean;
    readonly "createdAt"?: string;
    readonly "updatedAt"?: string;
};
export declare const Task: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly taskTypeId: Schema.String;
    readonly name: Schema.String;
    readonly companiesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly dealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly assignToId: Schema.optionalKey<Schema.String>;
    readonly date: Schema.String;
    readonly notes: Schema.optionalKey<Schema.String>;
    readonly done: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Tasks_getAllTasks_Response_200 = {
    readonly "items"?: globalThis.ReadonlyArray<Task>;
};
export declare const Tasks_getAllTasks_Response_200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly taskTypeId: Schema.String;
        readonly name: Schema.String;
        readonly companiesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly dealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly contactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
        readonly assignToId: Schema.optionalKey<Schema.String>;
        readonly date: Schema.String;
        readonly notes: Schema.optionalKey<Schema.String>;
        readonly done: Schema.optionalKey<Schema.Boolean>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type TaskReminderTypesItems = "email" | "push";
export declare const TaskReminderTypesItems: Schema.Literals<readonly ["email", "push"]>;
export type TaskReminderUnit = "minutes" | "hours" | "weeks" | "days";
export declare const TaskReminderUnit: Schema.Literals<readonly ["minutes", "hours", "weeks", "days"]>;
export type TaskReminder = {
    readonly "types": globalThis.ReadonlyArray<TaskReminderTypesItems>;
    readonly "unit": TaskReminderUnit;
    readonly "value": number;
};
export declare const TaskReminder: Schema.Struct<{
    readonly types: Schema.$Array<Schema.Literals<readonly ["email", "push"]>>;
    readonly unit: Schema.Literals<readonly ["minutes", "hours", "weeks", "days"]>;
    readonly value: Schema.Int;
}>;
export type Tasks_createATask_Response_201 = {
    readonly "id": string;
};
export declare const Tasks_createATask_Response_201: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CrmNotesGetParametersEntity = "companies" | "deals" | "contacts";
export declare const CrmNotesGetParametersEntity: Schema.Literals<readonly ["companies", "deals", "contacts"]>;
export type CrmNotesGetParametersSort = "asc" | "desc";
export declare const CrmNotesGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type NoteAuthorId = {
    readonly [x: string]: Schema.Json;
};
export declare const NoteAuthorId: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Note = {
    readonly "id"?: string;
    readonly "text": string;
    readonly "contactIds"?: globalThis.ReadonlyArray<number>;
    readonly "companyIds"?: globalThis.ReadonlyArray<string>;
    readonly "dealIds"?: globalThis.ReadonlyArray<string>;
    readonly "authorId"?: NoteAuthorId;
    readonly "createdAt"?: string;
    readonly "updatedAt"?: string;
};
export declare const Note: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly text: Schema.String;
    readonly contactIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly companyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly dealIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly authorId: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type NoteData = {
    readonly "companyIds"?: globalThis.ReadonlyArray<string>;
    readonly "contactIds"?: globalThis.ReadonlyArray<number>;
    readonly "dealIds"?: globalThis.ReadonlyArray<string>;
    readonly "text": string;
};
export declare const NoteData: Schema.Struct<{
    readonly companyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly dealIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly text: Schema.String;
}>;
export type Notes_createANote_Response_200 = {
    readonly "id"?: string;
};
export declare const Notes_createANote_Response_200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type CrmFilesGetParametersEntity = "companies" | "deals" | "contacts";
export declare const CrmFilesGetParametersEntity: Schema.Literals<readonly ["companies", "deals", "contacts"]>;
export type CrmFilesGetParametersSort = "asc" | "desc";
export declare const CrmFilesGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type FileData = {
    readonly "id"?: string;
    readonly "name"?: string;
    readonly "authorId"?: string;
    readonly "contactId"?: number;
    readonly "dealId"?: string;
    readonly "companyId"?: string;
    readonly "size"?: number;
    readonly "createdAt"?: string;
};
export declare const FileData: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly authorId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly dealId: Schema.optionalKey<Schema.String>;
    readonly companyId: Schema.optionalKey<Schema.String>;
    readonly size: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
}>;
export type Files_downloadAFile_Response_200 = {
    readonly "fileUrl"?: string;
};
export declare const Files_downloadAFile_Response_200: Schema.Struct<{
    readonly fileUrl: Schema.optionalKey<Schema.String>;
}>;
export type CompaniesGetAllCompaniesQuery = {
    readonly "filters[attributes.name]"?: string;
    readonly "linkedContactsIds"?: number;
    readonly "linkedDealsIds"?: string;
    readonly "modifiedSince"?: string;
    readonly "createdSince"?: string;
    readonly "page"?: number;
    readonly "limit"?: number;
    readonly "sort"?: CompaniesGetParametersSort;
    readonly "sortBy"?: string;
};
export declare const CompaniesGetAllCompaniesQuery: Schema.Struct<{
    readonly "filters[attributes.name]": Schema.optionalKey<Schema.String>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.Number>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.String>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly page: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly sortBy: Schema.optionalKey<Schema.String>;
}>;
export type CompaniesGetAllCompanies200 = Companies_getAllCompanies_Response_200;
export declare const CompaniesGetAllCompanies200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
        readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>>>;
}>;
export type CompaniesCreateACompanyRequestJson = {
    readonly "attributes"?: CompaniesPostRequestBodyContentApplicationJsonSchemaAttributes;
    readonly "countryCode"?: number;
    readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>;
    readonly "linkedDealsIds"?: globalThis.ReadonlyArray<string>;
    readonly "name": string;
};
export declare const CompaniesCreateACompanyRequestJson: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly countryCode: Schema.optionalKey<Schema.Number>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly name: Schema.String;
}>;
export type CompaniesCreateACompany200 = Companies_createACompany_Response_200;
export declare const CompaniesCreateACompany200: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CompaniesGetACompanyPathParams = {
    readonly "id": string;
};
export declare const CompaniesGetACompanyPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CompaniesGetACompany200 = Company;
export declare const CompaniesGetACompany200: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type CompaniesDeleteACompanyPathParams = {
    readonly "id": string;
};
export declare const CompaniesDeleteACompanyPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CompaniesDeleteACompany204 = {
    readonly [x: string]: Schema.Json;
};
export declare const CompaniesDeleteACompany204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type CompaniesUpdateACompanyPathParams = {
    readonly "id": string;
};
export declare const CompaniesUpdateACompanyPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CompaniesUpdateACompanyRequestJson = {
    readonly "attributes"?: CompaniesIdPatchRequestBodyContentApplicationJsonSchemaAttributes;
    readonly "countryCode"?: number;
    readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>;
    readonly "linkedDealsIds"?: globalThis.ReadonlyArray<string>;
    readonly "name"?: string;
};
export declare const CompaniesUpdateACompanyRequestJson: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly countryCode: Schema.optionalKey<Schema.Number>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type CompaniesUpdateACompany200 = Company;
export declare const CompaniesUpdateACompany200: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type CompaniesCreateACompanyDealAttributeRequestJson = {
    readonly "attributeType": CrmAttributesPostRequestBodyContentApplicationJsonSchemaAttributeType;
    readonly "description"?: string;
    readonly "label": string;
    readonly "objectType": CrmAttributesPostRequestBodyContentApplicationJsonSchemaObjectType;
    readonly "optionsLabels"?: globalThis.ReadonlyArray<string>;
};
export declare const CompaniesCreateACompanyDealAttributeRequestJson: Schema.Struct<{
    readonly attributeType: Schema.Literals<readonly ["text", "user", "number", "single-select", "date", "boolean", "multi-choice"]>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly label: Schema.String;
    readonly objectType: Schema.Literals<readonly ["companies", "deals"]>;
    readonly optionsLabels: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type CompaniesCreateACompanyDealAttribute200 = Companies_createACompanyDealAttribute_Response_200;
export declare const CompaniesCreateACompanyDealAttribute200: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CompaniesGetCompanyAttributes200 = globalThis.ReadonlyArray<CrmAttributesCompaniesGetResponsesContentApplicationJsonSchemaItems>;
export declare const CompaniesGetCompanyAttributes200: Schema.$Array<Schema.Struct<{
    readonly internalName: Schema.optionalKey<Schema.String>;
    readonly attributeTypeName: Schema.optionalKey<Schema.String>;
    readonly label: Schema.optionalKey<Schema.String>;
    readonly attributeOptions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly isRequired: Schema.optionalKey<Schema.Boolean>;
    readonly isValueReadonly: Schema.optionalKey<Schema.Boolean>;
}>>;
export type CompaniesLinkAndUnlinkCompanyWithContactAndDealPathParams = {
    readonly "id": string;
};
export declare const CompaniesLinkAndUnlinkCompanyWithContactAndDealPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CompaniesLinkAndUnlinkCompanyWithContactAndDealRequestJson = {
    readonly "linkContactIds"?: globalThis.ReadonlyArray<number>;
    readonly "linkDealsIds"?: globalThis.ReadonlyArray<string>;
    readonly "unlinkContactIds"?: globalThis.ReadonlyArray<number>;
    readonly "unlinkDealsIds"?: globalThis.ReadonlyArray<string>;
};
export declare const CompaniesLinkAndUnlinkCompanyWithContactAndDealRequestJson: Schema.Struct<{
    readonly linkContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly linkDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly unlinkContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly unlinkDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type CompaniesLinkAndUnlinkCompanyWithContactAndDeal204 = {
    readonly [x: string]: Schema.Json;
};
export declare const CompaniesLinkAndUnlinkCompanyWithContactAndDeal204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type CompaniesImportCompaniesCreationAndUpdationRequestFormData = {
    readonly "file"?: __HttpApiMultipartSingleFile;
    readonly "mapping"?: {
        readonly [x: string]: Schema.Json;
    };
};
export declare const CompaniesImportCompaniesCreationAndUpdationRequestFormData: Schema.Struct<{
    readonly file: Schema.optionalKey<Schema.decodeTo<Multipart.PersistedFileSchema, Schema.$Array<Multipart.PersistedFileSchema>, never, never>>;
    readonly mapping: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
}>;
export type CompaniesImportCompaniesCreationAndUpdation200 = Companies_importCompaniesCreationAndUpdation_Response_200;
export declare const CompaniesImportCompaniesCreationAndUpdation200: Schema.Struct<{
    readonly processId: Schema.optionalKey<Schema.Int>;
}>;
export type DealsGetPipelineStages200 = Pipeline;
export declare const DealsGetPipelineStages200: Schema.Struct<{
    readonly pipeline: Schema.optionalKey<Schema.String>;
    readonly pipeline_name: Schema.optionalKey<Schema.String>;
    readonly stages: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type DealsGetAPipelinePathParams = {
    readonly "pipelineID": string;
};
export declare const DealsGetAPipelinePathParams: Schema.Struct<{
    readonly pipelineID: Schema.String;
}>;
export type DealsGetAPipeline200 = Pipelines;
export declare const DealsGetAPipeline200: Schema.$Array<Schema.Struct<{
    readonly pipeline: Schema.optionalKey<Schema.String>;
    readonly pipeline_name: Schema.optionalKey<Schema.String>;
    readonly stages: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
}>>;
export type DealsGetAllPipelines200 = Pipelines;
export declare const DealsGetAllPipelines200: Schema.$Array<Schema.Struct<{
    readonly pipeline: Schema.optionalKey<Schema.String>;
    readonly pipeline_name: Schema.optionalKey<Schema.String>;
    readonly stages: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
}>>;
export type DealsGetDealAttributes200 = globalThis.ReadonlyArray<CrmAttributesDealsGetResponsesContentApplicationJsonSchemaItems>;
export declare const DealsGetDealAttributes200: Schema.$Array<Schema.Struct<{
    readonly internalName: Schema.optionalKey<Schema.String>;
    readonly attributeTypeName: Schema.optionalKey<Schema.String>;
    readonly label: Schema.optionalKey<Schema.String>;
    readonly attributeOptions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly isRequired: Schema.optionalKey<Schema.Boolean>;
    readonly isValueReadonly: Schema.optionalKey<Schema.Boolean>;
}>>;
export type DealsGetAllDealsQuery = {
    readonly "filters[attributes.deal_name]"?: string;
    readonly "filters[attributes.deal_owner]"?: string;
    readonly "filters[attributes.deal_stage]"?: string;
    readonly "filters[attributes.pipeline]"?: string;
    readonly "filters[linkedCompaniesIds]"?: string;
    readonly "filters[linkedContactsIds]"?: string;
    readonly "modifiedSince"?: string;
    readonly "createdSince"?: string;
    readonly "offset"?: number;
    readonly "limit"?: number;
    readonly "sort"?: CrmDealsGetParametersSort;
    readonly "sortBy"?: string;
};
export declare const DealsGetAllDealsQuery: Schema.Struct<{
    readonly "filters[attributes.deal_name]": Schema.optionalKey<Schema.String>;
    readonly "filters[attributes.deal_owner]": Schema.optionalKey<Schema.String>;
    readonly "filters[attributes.deal_stage]": Schema.optionalKey<Schema.String>;
    readonly "filters[attributes.pipeline]": Schema.optionalKey<Schema.String>;
    readonly "filters[linkedCompaniesIds]": Schema.optionalKey<Schema.String>;
    readonly "filters[linkedContactsIds]": Schema.optionalKey<Schema.String>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly sortBy: Schema.optionalKey<Schema.String>;
}>;
export type DealsGetAllDeals200 = Deals_getAllDeals_Response_200;
export declare const DealsGetAllDeals200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
        readonly linkedCompaniesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>>>;
}>;
export type DealsCreateADealRequestJson = {
    readonly "attributes"?: CrmDealsPostRequestBodyContentApplicationJsonSchemaAttributes;
    readonly "linkedCompaniesIds"?: globalThis.ReadonlyArray<string>;
    readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>;
    readonly "name": string;
};
export declare const DealsCreateADealRequestJson: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly linkedCompaniesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly name: Schema.String;
}>;
export type DealsCreateADeal201 = Deals_createADeal_Response_201;
export declare const DealsCreateADeal201: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type DealsGetADealPathParams = {
    readonly "id": string;
};
export declare const DealsGetADealPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type DealsGetADeal200 = Deal;
export declare const DealsGetADeal200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly linkedCompaniesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type DealsDeleteADealPathParams = {
    readonly "id": string;
};
export declare const DealsDeleteADealPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type DealsDeleteADeal204 = {
    readonly [x: string]: Schema.Json;
};
export declare const DealsDeleteADeal204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type DealsUpdateADealPathParams = {
    readonly "id": string;
};
export declare const DealsUpdateADealPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type DealsUpdateADealRequestJson = {
    readonly "attributes"?: CrmDealsIdPatchRequestBodyContentApplicationJsonSchemaAttributes;
    readonly "linkedCompaniesIds"?: globalThis.ReadonlyArray<string>;
    readonly "linkedContactsIds"?: globalThis.ReadonlyArray<number>;
    readonly "name"?: string;
};
export declare const DealsUpdateADealRequestJson: Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly linkedCompaniesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type DealsUpdateADeal204 = {
    readonly [x: string]: Schema.Json;
};
export declare const DealsUpdateADeal204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type DealsLinkAndUnlinkADealWithContactsAndCompaniesPathParams = {
    readonly "id": string;
};
export declare const DealsLinkAndUnlinkADealWithContactsAndCompaniesPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type DealsLinkAndUnlinkADealWithContactsAndCompaniesRequestJson = {
    readonly "linkCompanyIds"?: globalThis.ReadonlyArray<string>;
    readonly "linkContactIds"?: globalThis.ReadonlyArray<number>;
    readonly "unlinkCompanyIds"?: globalThis.ReadonlyArray<string>;
    readonly "unlinkContactIds"?: globalThis.ReadonlyArray<number>;
};
export declare const DealsLinkAndUnlinkADealWithContactsAndCompaniesRequestJson: Schema.Struct<{
    readonly linkCompanyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly linkContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly unlinkCompanyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly unlinkContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type DealsLinkAndUnlinkADealWithContactsAndCompanies204 = {
    readonly [x: string]: Schema.Json;
};
export declare const DealsLinkAndUnlinkADealWithContactsAndCompanies204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type DealsImportDealsCreationAndUpdationRequestFormData = {
    readonly "file"?: __HttpApiMultipartSingleFile;
    readonly "mapping"?: {
        readonly [x: string]: Schema.Json;
    };
};
export declare const DealsImportDealsCreationAndUpdationRequestFormData: Schema.Struct<{
    readonly file: Schema.optionalKey<Schema.decodeTo<Multipart.PersistedFileSchema, Schema.$Array<Multipart.PersistedFileSchema>, never, never>>;
    readonly mapping: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
}>;
export type DealsImportDealsCreationAndUpdation200 = Deals_importDealsCreationAndUpdation_Response_200;
export declare const DealsImportDealsCreationAndUpdation200: Schema.Struct<{
    readonly processId: Schema.optionalKey<Schema.Int>;
}>;
export type TasksGetAllTaskTypes200 = globalThis.ReadonlyArray<CrmTasktypesGetResponsesContentApplicationJsonSchemaItems>;
export declare const TasksGetAllTaskTypes200: Schema.$Array<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly title: Schema.optionalKey<Schema.String>;
}>>;
export type TasksGetAllTasksQuery = {
    readonly "filter[type]"?: string;
    readonly "filter[status]"?: CrmTasksGetParametersFilterStatus;
    readonly "filter[date]"?: CrmTasksGetParametersFilterDate;
    readonly "filter[assignTo]"?: string;
    readonly "filter[contacts]"?: string;
    readonly "filter[deals]"?: string;
    readonly "filter[companies]"?: string;
    readonly "dateFrom"?: number;
    readonly "dateTo"?: number;
    readonly "offset"?: number;
    readonly "limit"?: number;
    readonly "sort"?: CrmTasksGetParametersSort;
    readonly "sortBy"?: string;
};
export declare const TasksGetAllTasksQuery: Schema.Struct<{
    readonly "filter[type]": Schema.optionalKey<Schema.String>;
    readonly "filter[status]": Schema.optionalKey<Schema.Literals<readonly ["done", "undone"]>>;
    readonly "filter[date]": Schema.optionalKey<Schema.Literals<readonly ["overdue", "today", "tomorrow", "week", "range"]>>;
    readonly "filter[assignTo]": Schema.optionalKey<Schema.String>;
    readonly "filter[contacts]": Schema.optionalKey<Schema.String>;
    readonly "filter[deals]": Schema.optionalKey<Schema.String>;
    readonly "filter[companies]": Schema.optionalKey<Schema.String>;
    readonly dateFrom: Schema.optionalKey<Schema.Int>;
    readonly dateTo: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly sortBy: Schema.optionalKey<Schema.String>;
}>;
export type TasksGetAllTasks200 = Tasks_getAllTasks_Response_200;
export declare const TasksGetAllTasks200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly taskTypeId: Schema.String;
        readonly name: Schema.String;
        readonly companiesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly dealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly contactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
        readonly assignToId: Schema.optionalKey<Schema.String>;
        readonly date: Schema.String;
        readonly notes: Schema.optionalKey<Schema.String>;
        readonly done: Schema.optionalKey<Schema.Boolean>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type TasksCreateATaskRequestJson = {
    readonly "assignToId"?: string;
    readonly "companiesIds"?: globalThis.ReadonlyArray<string>;
    readonly "contactsIds"?: globalThis.ReadonlyArray<number>;
    readonly "date": string;
    readonly "dealsIds"?: globalThis.ReadonlyArray<string>;
    readonly "done"?: boolean;
    readonly "duration"?: number;
    readonly "name": string;
    readonly "notes"?: string;
    readonly "reminder"?: TaskReminder;
    readonly "taskTypeId": string;
};
export declare const TasksCreateATaskRequestJson: Schema.Struct<{
    readonly assignToId: Schema.optionalKey<Schema.String>;
    readonly companiesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly date: Schema.String;
    readonly dealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly done: Schema.optionalKey<Schema.Boolean>;
    readonly duration: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.String;
    readonly notes: Schema.optionalKey<Schema.String>;
    readonly reminder: Schema.optionalKey<Schema.Struct<{
        readonly types: Schema.$Array<Schema.Literals<readonly ["email", "push"]>>;
        readonly unit: Schema.Literals<readonly ["minutes", "hours", "weeks", "days"]>;
        readonly value: Schema.Int;
    }>>;
    readonly taskTypeId: Schema.String;
}>;
export type TasksCreateATask201 = Tasks_createATask_Response_201;
export declare const TasksCreateATask201: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type TasksGetATaskPathParams = {
    readonly "id": string;
};
export declare const TasksGetATaskPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type TasksGetATask200 = Task;
export declare const TasksGetATask200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly taskTypeId: Schema.String;
    readonly name: Schema.String;
    readonly companiesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly dealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly assignToId: Schema.optionalKey<Schema.String>;
    readonly date: Schema.String;
    readonly notes: Schema.optionalKey<Schema.String>;
    readonly done: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type TasksDeleteATaskPathParams = {
    readonly "id": string;
};
export declare const TasksDeleteATaskPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type TasksDeleteATask204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TasksDeleteATask204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TasksUpdateATaskPathParams = {
    readonly "id": string;
};
export declare const TasksUpdateATaskPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type TasksUpdateATaskRequestJson = {
    readonly "assignToId"?: string;
    readonly "companiesIds"?: globalThis.ReadonlyArray<string>;
    readonly "contactsIds"?: globalThis.ReadonlyArray<number>;
    readonly "date"?: string;
    readonly "dealsIds"?: globalThis.ReadonlyArray<string>;
    readonly "done"?: boolean;
    readonly "duration"?: number;
    readonly "name"?: string;
    readonly "notes"?: string;
    readonly "reminder"?: TaskReminder;
    readonly "taskTypeId"?: string;
};
export declare const TasksUpdateATaskRequestJson: Schema.Struct<{
    readonly assignToId: Schema.optionalKey<Schema.String>;
    readonly companiesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly date: Schema.optionalKey<Schema.String>;
    readonly dealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly done: Schema.optionalKey<Schema.Boolean>;
    readonly duration: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly notes: Schema.optionalKey<Schema.String>;
    readonly reminder: Schema.optionalKey<Schema.Struct<{
        readonly types: Schema.$Array<Schema.Literals<readonly ["email", "push"]>>;
        readonly unit: Schema.Literals<readonly ["minutes", "hours", "weeks", "days"]>;
        readonly value: Schema.Int;
    }>>;
    readonly taskTypeId: Schema.optionalKey<Schema.String>;
}>;
export type TasksUpdateATask204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TasksUpdateATask204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type NotesGetAllNotesQuery = {
    readonly "entity"?: CrmNotesGetParametersEntity;
    readonly "entityIds"?: string;
    readonly "dateFrom"?: number;
    readonly "dateTo"?: number;
    readonly "offset"?: number;
    readonly "limit"?: number;
    readonly "sort"?: CrmNotesGetParametersSort;
};
export declare const NotesGetAllNotesQuery: Schema.Struct<{
    readonly entity: Schema.optionalKey<Schema.Literals<readonly ["companies", "deals", "contacts"]>>;
    readonly entityIds: Schema.optionalKey<Schema.String>;
    readonly dateFrom: Schema.optionalKey<Schema.Int>;
    readonly dateTo: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
}>;
export type NotesGetAllNotes200 = globalThis.ReadonlyArray<Note>;
export declare const NotesGetAllNotes200: Schema.$Array<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly text: Schema.String;
    readonly contactIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly companyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly dealIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly authorId: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>;
export type NotesCreateANoteRequestJson = NoteData;
export declare const NotesCreateANoteRequestJson: Schema.Struct<{
    readonly companyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly dealIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly text: Schema.String;
}>;
export type NotesCreateANote200 = Notes_createANote_Response_200;
export declare const NotesCreateANote200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type NotesGetANotePathParams = {
    readonly "id": string;
};
export declare const NotesGetANotePathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type NotesGetANote200 = Note;
export declare const NotesGetANote200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly text: Schema.String;
    readonly contactIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly companyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly dealIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly authorId: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type NotesDeleteANotePathParams = {
    readonly "id": string;
};
export declare const NotesDeleteANotePathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type NotesDeleteANote204 = {
    readonly [x: string]: Schema.Json;
};
export declare const NotesDeleteANote204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type NotesUpdateANotePathParams = {
    readonly "id": string;
};
export declare const NotesUpdateANotePathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type NotesUpdateANoteRequestJson = NoteData;
export declare const NotesUpdateANoteRequestJson: Schema.Struct<{
    readonly companyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly dealIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly text: Schema.String;
}>;
export type NotesUpdateANote204 = {
    readonly [x: string]: Schema.Json;
};
export declare const NotesUpdateANote204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type FilesGetAllFilesQuery = {
    readonly "entity"?: CrmFilesGetParametersEntity;
    readonly "entityIds"?: string;
    readonly "dateFrom"?: number;
    readonly "dateTo"?: number;
    readonly "offset"?: number;
    readonly "limit"?: number;
    readonly "sort"?: CrmFilesGetParametersSort;
};
export declare const FilesGetAllFilesQuery: Schema.Struct<{
    readonly entity: Schema.optionalKey<Schema.Literals<readonly ["companies", "deals", "contacts"]>>;
    readonly entityIds: Schema.optionalKey<Schema.String>;
    readonly dateFrom: Schema.optionalKey<Schema.Int>;
    readonly dateTo: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
}>;
export type FilesGetAllFiles200 = globalThis.ReadonlyArray<FileData>;
export declare const FilesGetAllFiles200: Schema.$Array<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly authorId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly dealId: Schema.optionalKey<Schema.String>;
    readonly companyId: Schema.optionalKey<Schema.String>;
    readonly size: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
}>>;
export type FilesUploadAFileRequestFormData = {
    readonly "companyId"?: string;
    readonly "contactId"?: number;
    readonly "dealId"?: string;
    readonly "file": __HttpApiMultipartSingleFile;
};
export declare const FilesUploadAFileRequestFormData: Schema.Struct<{
    readonly companyId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly dealId: Schema.optionalKey<Schema.String>;
    readonly file: Schema.decodeTo<Multipart.PersistedFileSchema, Schema.$Array<Multipart.PersistedFileSchema>, never, never>;
}>;
export type FilesUploadAFile201 = FileData;
export declare const FilesUploadAFile201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly authorId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly dealId: Schema.optionalKey<Schema.String>;
    readonly companyId: Schema.optionalKey<Schema.String>;
    readonly size: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
}>;
export type FilesDownloadAFilePathParams = {
    readonly "id": string;
};
export declare const FilesDownloadAFilePathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type FilesDownloadAFile200 = Files_downloadAFile_Response_200;
export declare const FilesDownloadAFile200: Schema.Struct<{
    readonly fileUrl: Schema.optionalKey<Schema.String>;
}>;
export type FilesDeleteAFilePathParams = {
    readonly "id": string;
};
export declare const FilesDeleteAFilePathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type FilesDeleteAFile204 = {
    readonly [x: string]: Schema.Json;
};
export declare const FilesDeleteAFile204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type FilesGetFileDetailsPathParams = {
    readonly "id": string;
};
export declare const FilesGetFileDetailsPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type FilesGetFileDetails200 = FileData;
export declare const FilesGetFileDetails200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly authorId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly dealId: Schema.optionalKey<Schema.String>;
    readonly companyId: Schema.optionalKey<Schema.String>;
    readonly size: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
}>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const CompaniesGroup_base: HttpApiGroup.HttpApiGroup<"companies", HttpApiEndpoint.HttpApiEndpoint<"createACompany", "POST", "/companies", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly countryCode: Schema.optionalKey<Schema.Number>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly name: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createACompanyDealAttribute", "POST", "/crm/attributes", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributeType: Schema.Literals<readonly ["text", "user", "number", "single-select", "date", "boolean", "multi-choice"]>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly label: Schema.String;
    readonly objectType: Schema.Literals<readonly ["companies", "deals"]>;
    readonly optionsLabels: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteACompany", "DELETE", "/companies/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getACompany", "GET", "/companies/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAllCompanies", "GET", "/companies", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly "filters[attributes.name]": Schema.optionalKey<Schema.String>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.Number>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.String>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly page: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly sortBy: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
        readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getCompanyAttributes", "GET", "/crm/attributes/companies", never, never, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly internalName: Schema.optionalKey<Schema.String>;
    readonly attributeTypeName: Schema.optionalKey<Schema.String>;
    readonly label: Schema.optionalKey<Schema.String>;
    readonly attributeOptions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly isRequired: Schema.optionalKey<Schema.Boolean>;
    readonly isValueReadonly: Schema.optionalKey<Schema.Boolean>;
}>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"importCompaniesCreationAndUpdation", "POST", "/companies/import", never, never, Schema.toCodecJson<HttpApiSchema.asMultipart<Schema.Struct<{
    readonly file: Schema.optionalKey<Schema.decodeTo<Multipart.PersistedFileSchema, Schema.$Array<Multipart.PersistedFileSchema>, never, never>>;
    readonly mapping: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
}>>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly processId: Schema.optionalKey<Schema.Int>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"linkAndUnlinkCompanyWithContactAndDeal", "PATCH", "/companies/link-unlink/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly linkContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly linkDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly unlinkContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly unlinkDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateACompany", "PATCH", "/companies/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly countryCode: Schema.optionalKey<Schema.Number>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly name: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly linkedDealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, never, never>, false>;
declare class CompaniesGroup extends CompaniesGroup_base {
}
declare const DealsGroup_base: HttpApiGroup.HttpApiGroup<"deals", HttpApiEndpoint.HttpApiEndpoint<"createADeal", "POST", "/crm/deals", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly linkedCompaniesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly name: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteADeal", "DELETE", "/crm/deals/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getADeal", "GET", "/crm/deals/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly linkedCompaniesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAPipeline", "GET", "/crm/pipeline/details/:pipelineID", Schema.toCodecStringTree<Schema.Struct<{
    readonly pipelineID: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly pipeline: Schema.optionalKey<Schema.String>;
    readonly pipeline_name: Schema.optionalKey<Schema.String>;
    readonly stages: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
}>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAllDeals", "GET", "/crm/deals", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly "filters[attributes.deal_name]": Schema.optionalKey<Schema.String>;
    readonly "filters[attributes.deal_owner]": Schema.optionalKey<Schema.String>;
    readonly "filters[attributes.deal_stage]": Schema.optionalKey<Schema.String>;
    readonly "filters[attributes.pipeline]": Schema.optionalKey<Schema.String>;
    readonly "filters[linkedCompaniesIds]": Schema.optionalKey<Schema.String>;
    readonly "filters[linkedContactsIds]": Schema.optionalKey<Schema.String>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly sortBy: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
        readonly linkedCompaniesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAllPipelines", "GET", "/crm/pipeline/details/all", never, never, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly pipeline: Schema.optionalKey<Schema.String>;
    readonly pipeline_name: Schema.optionalKey<Schema.String>;
    readonly stages: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
}>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getDealAttributes", "GET", "/crm/attributes/deals", never, never, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly internalName: Schema.optionalKey<Schema.String>;
    readonly attributeTypeName: Schema.optionalKey<Schema.String>;
    readonly label: Schema.optionalKey<Schema.String>;
    readonly attributeOptions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly isRequired: Schema.optionalKey<Schema.Boolean>;
    readonly isValueReadonly: Schema.optionalKey<Schema.Boolean>;
}>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getPipelineStages", "GET", "/crm/pipeline/details", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly pipeline: Schema.optionalKey<Schema.String>;
    readonly pipeline_name: Schema.optionalKey<Schema.String>;
    readonly stages: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"importDealsCreationAndUpdation", "POST", "/crm/deals/import", never, never, Schema.toCodecJson<HttpApiSchema.asMultipart<Schema.Struct<{
    readonly file: Schema.optionalKey<Schema.decodeTo<Multipart.PersistedFileSchema, Schema.$Array<Multipart.PersistedFileSchema>, never, never>>;
    readonly mapping: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
}>>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly processId: Schema.optionalKey<Schema.Int>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"linkAndUnlinkADealWithContactsAndCompanies", "PATCH", "/crm/deals/link-unlink/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly linkCompanyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly linkContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly unlinkCompanyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly unlinkContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateADeal", "PATCH", "/crm/deals/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributes: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly linkedCompaniesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly linkedContactsIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly name: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class DealsGroup extends DealsGroup_base {
}
declare const TasksGroup_base: HttpApiGroup.HttpApiGroup<"tasks", HttpApiEndpoint.HttpApiEndpoint<"createATask", "POST", "/crm/tasks", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly assignToId: Schema.optionalKey<Schema.String>;
    readonly companiesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly date: Schema.String;
    readonly dealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly done: Schema.optionalKey<Schema.Boolean>;
    readonly duration: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.String;
    readonly notes: Schema.optionalKey<Schema.String>;
    readonly reminder: Schema.optionalKey<Schema.Struct<{
        readonly types: Schema.$Array<Schema.Literals<readonly ["email", "push"]>>;
        readonly unit: Schema.Literals<readonly ["minutes", "hours", "weeks", "days"]>;
        readonly value: Schema.Int;
    }>>;
    readonly taskTypeId: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteATask", "DELETE", "/crm/tasks/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getATask", "GET", "/crm/tasks/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly taskTypeId: Schema.String;
    readonly name: Schema.String;
    readonly companiesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly dealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly assignToId: Schema.optionalKey<Schema.String>;
    readonly date: Schema.String;
    readonly notes: Schema.optionalKey<Schema.String>;
    readonly done: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAllTaskTypes", "GET", "/crm/tasktypes", never, never, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly title: Schema.optionalKey<Schema.String>;
}>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAllTasks", "GET", "/crm/tasks", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly "filter[type]": Schema.optionalKey<Schema.String>;
    readonly "filter[status]": Schema.optionalKey<Schema.Literals<readonly ["done", "undone"]>>;
    readonly "filter[date]": Schema.optionalKey<Schema.Literals<readonly ["overdue", "today", "tomorrow", "week", "range"]>>;
    readonly "filter[assignTo]": Schema.optionalKey<Schema.String>;
    readonly "filter[contacts]": Schema.optionalKey<Schema.String>;
    readonly "filter[deals]": Schema.optionalKey<Schema.String>;
    readonly "filter[companies]": Schema.optionalKey<Schema.String>;
    readonly dateFrom: Schema.optionalKey<Schema.Int>;
    readonly dateTo: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly sortBy: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly taskTypeId: Schema.String;
        readonly name: Schema.String;
        readonly companiesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly dealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly contactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
        readonly assignToId: Schema.optionalKey<Schema.String>;
        readonly date: Schema.String;
        readonly notes: Schema.optionalKey<Schema.String>;
        readonly done: Schema.optionalKey<Schema.Boolean>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateATask", "PATCH", "/crm/tasks/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly assignToId: Schema.optionalKey<Schema.String>;
    readonly companiesIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactsIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly date: Schema.optionalKey<Schema.String>;
    readonly dealsIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly done: Schema.optionalKey<Schema.Boolean>;
    readonly duration: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly notes: Schema.optionalKey<Schema.String>;
    readonly reminder: Schema.optionalKey<Schema.Struct<{
        readonly types: Schema.$Array<Schema.Literals<readonly ["email", "push"]>>;
        readonly unit: Schema.Literals<readonly ["minutes", "hours", "weeks", "days"]>;
        readonly value: Schema.Int;
    }>>;
    readonly taskTypeId: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class TasksGroup extends TasksGroup_base {
}
declare const NotesGroup_base: HttpApiGroup.HttpApiGroup<"notes", HttpApiEndpoint.HttpApiEndpoint<"createANote", "POST", "/crm/notes", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly companyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly dealIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly text: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteANote", "DELETE", "/crm/notes/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getANote", "GET", "/crm/notes/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly text: Schema.String;
    readonly contactIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly companyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly dealIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly authorId: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAllNotes", "GET", "/crm/notes", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly entity: Schema.optionalKey<Schema.Literals<readonly ["companies", "deals", "contacts"]>>;
    readonly entityIds: Schema.optionalKey<Schema.String>;
    readonly dateFrom: Schema.optionalKey<Schema.Int>;
    readonly dateTo: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
}>>, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly text: Schema.String;
    readonly contactIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly companyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly dealIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly authorId: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateANote", "PATCH", "/crm/notes/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly companyIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly contactIds: Schema.optionalKey<Schema.$Array<Schema.Int>>;
    readonly dealIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly text: Schema.String;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class NotesGroup extends NotesGroup_base {
}
declare const FilesGroup_base: HttpApiGroup.HttpApiGroup<"files", HttpApiEndpoint.HttpApiEndpoint<"deleteAFile", "DELETE", "/crm/files/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"downloadAFile", "GET", "/crm/files/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly fileUrl: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAllFiles", "GET", "/crm/files", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly entity: Schema.optionalKey<Schema.Literals<readonly ["companies", "deals", "contacts"]>>;
    readonly entityIds: Schema.optionalKey<Schema.String>;
    readonly dateFrom: Schema.optionalKey<Schema.Int>;
    readonly dateTo: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
}>>, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly authorId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly dealId: Schema.optionalKey<Schema.String>;
    readonly companyId: Schema.optionalKey<Schema.String>;
    readonly size: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
}>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getFileDetails", "GET", "/crm/files/:id/data", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly authorId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly dealId: Schema.optionalKey<Schema.String>;
    readonly companyId: Schema.optionalKey<Schema.String>;
    readonly size: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"uploadAFile", "POST", "/crm/files", never, never, Schema.toCodecJson<HttpApiSchema.asMultipart<Schema.Struct<{
    readonly companyId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly dealId: Schema.optionalKey<Schema.String>;
    readonly file: Schema.decodeTo<Multipart.PersistedFileSchema, Schema.$Array<Multipart.PersistedFileSchema>, never, never>;
}>>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly authorId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly dealId: Schema.optionalKey<Schema.String>;
    readonly companyId: Schema.optionalKey<Schema.String>;
    readonly size: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never>, false>;
declare class FilesGroup extends FilesGroup_base {
}
declare const SalesCrm_base: HttpApi.HttpApi<"SalesCrm", typeof CompaniesGroup | typeof DealsGroup | typeof TasksGroup | typeof NotesGroup | typeof FilesGroup>;
export declare class SalesCrm extends SalesCrm_base {
}
export {};
