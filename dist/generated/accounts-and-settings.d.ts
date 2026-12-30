import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type SendersGetResponsesContentApplicationJsonSchemaSendersItemsIpsItems = {
    readonly "domain": string;
    readonly "ip": string;
    readonly "weight": number;
};
export declare const SendersGetResponsesContentApplicationJsonSchemaSendersItemsIpsItems: Schema.Struct<{
    readonly domain: Schema.String;
    readonly ip: Schema.String;
    readonly weight: Schema.Number;
}>;
export type SendersGetResponsesContentApplicationJsonSchemaSendersItems = {
    readonly "active": boolean;
    readonly "email": string;
    readonly "id": number;
    readonly "ips": globalThis.ReadonlyArray<SendersGetResponsesContentApplicationJsonSchemaSendersItemsIpsItems>;
    readonly "name": string;
};
export declare const SendersGetResponsesContentApplicationJsonSchemaSendersItems: Schema.Struct<{
    readonly active: Schema.Boolean;
    readonly email: Schema.String;
    readonly id: Schema.Number;
    readonly ips: Schema.$Array<Schema.Struct<{
        readonly domain: Schema.String;
        readonly ip: Schema.String;
        readonly weight: Schema.Number;
    }>>;
    readonly name: Schema.String;
}>;
export type Senders_getSenders_Response_200 = {
    readonly "senders"?: globalThis.ReadonlyArray<SendersGetResponsesContentApplicationJsonSchemaSendersItems>;
};
export declare const Senders_getSenders_Response_200: Schema.Struct<{
    readonly senders: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly active: Schema.Boolean;
        readonly email: Schema.String;
        readonly id: Schema.Number;
        readonly ips: Schema.$Array<Schema.Struct<{
            readonly domain: Schema.String;
            readonly ip: Schema.String;
            readonly weight: Schema.Number;
        }>>;
        readonly name: Schema.String;
    }>>>;
}>;
export type SendersPostRequestBodyContentApplicationJsonSchemaIpsItems = {
    readonly "domain": string;
    readonly "ip": string;
    readonly "weight"?: number;
};
export declare const SendersPostRequestBodyContentApplicationJsonSchemaIpsItems: Schema.Struct<{
    readonly domain: Schema.String;
    readonly ip: Schema.String;
    readonly weight: Schema.optionalKey<Schema.Number>;
}>;
export type Senders_createSender_Response_201 = {
    readonly "dkimError"?: boolean;
    readonly "id": number;
    readonly "spfError"?: boolean;
};
export declare const Senders_createSender_Response_201: Schema.Struct<{
    readonly dkimError: Schema.optionalKey<Schema.Boolean>;
    readonly id: Schema.Number;
    readonly spfError: Schema.optionalKey<Schema.Boolean>;
}>;
export type SendersSenderIdPutRequestBodyContentApplicationJsonSchemaIpsItems = {
    readonly "domain": string;
    readonly "ip": string;
    readonly "weight"?: number;
};
export declare const SendersSenderIdPutRequestBodyContentApplicationJsonSchemaIpsItems: Schema.Struct<{
    readonly domain: Schema.String;
    readonly ip: Schema.String;
    readonly weight: Schema.optionalKey<Schema.Number>;
}>;
export type SendersIpsGetResponsesContentApplicationJsonSchemaIpsItems = {
    readonly "id": number;
    readonly "active": boolean;
    readonly "domain": string;
    readonly "ip": string;
};
export declare const SendersIpsGetResponsesContentApplicationJsonSchemaIpsItems: Schema.Struct<{
    readonly id: Schema.Number;
    readonly active: Schema.Boolean;
    readonly domain: Schema.String;
    readonly ip: Schema.String;
}>;
export type Senders_getIps_Response_200 = {
    readonly "ips": globalThis.ReadonlyArray<SendersIpsGetResponsesContentApplicationJsonSchemaIpsItems>;
};
export declare const Senders_getIps_Response_200: Schema.Struct<{
    readonly ips: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly active: Schema.Boolean;
        readonly domain: Schema.String;
        readonly ip: Schema.String;
    }>>;
}>;
export type SendersSenderIdIpsGetResponsesContentApplicationJsonSchemaIpsItems = {
    readonly "domain": string;
    readonly "id": number;
    readonly "ip": string;
    readonly "weight": number;
};
export declare const SendersSenderIdIpsGetResponsesContentApplicationJsonSchemaIpsItems: Schema.Struct<{
    readonly domain: Schema.String;
    readonly id: Schema.Number;
    readonly ip: Schema.String;
    readonly weight: Schema.Number;
}>;
export type Senders_getIpsFromSender_Response_200 = {
    readonly "ips": globalThis.ReadonlyArray<SendersSenderIdIpsGetResponsesContentApplicationJsonSchemaIpsItems>;
};
export declare const Senders_getIpsFromSender_Response_200: Schema.Struct<{
    readonly ips: Schema.$Array<Schema.Struct<{
        readonly domain: Schema.String;
        readonly id: Schema.Number;
        readonly ip: Schema.String;
        readonly weight: Schema.Number;
    }>>;
}>;
export type SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItemsCreator = {
    readonly "id": string;
    readonly "email": string;
    readonly "creationDate": string;
};
export declare const SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItemsCreator: Schema.Struct<{
    readonly id: Schema.String;
    readonly email: Schema.String;
    readonly creationDate: Schema.String;
}>;
export type SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItems = {
    readonly "id": string;
    readonly "domain_name": string;
    readonly "authenticated": boolean;
    readonly "verified": boolean;
    readonly "ip"?: string | null;
    readonly "provider": string;
    readonly "creator": SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItemsCreator;
};
export declare const SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItems: Schema.Struct<{
    readonly id: Schema.String;
    readonly domain_name: Schema.String;
    readonly authenticated: Schema.Boolean;
    readonly verified: Schema.Boolean;
    readonly ip: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly provider: Schema.String;
    readonly creator: Schema.Struct<{
        readonly id: Schema.String;
        readonly email: Schema.String;
        readonly creationDate: Schema.String;
    }>;
}>;
export type Domains_getDomains_Response_200 = {
    readonly "domains": globalThis.ReadonlyArray<SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItems>;
    readonly "count": number;
    readonly "current_page": number;
    readonly "total_pages": number;
};
export declare const Domains_getDomains_Response_200: Schema.Struct<{
    readonly domains: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly domain_name: Schema.String;
        readonly authenticated: Schema.Boolean;
        readonly verified: Schema.Boolean;
        readonly ip: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly provider: Schema.String;
        readonly creator: Schema.Struct<{
            readonly id: Schema.String;
            readonly email: Schema.String;
            readonly creationDate: Schema.String;
        }>;
    }>>;
    readonly count: Schema.Int;
    readonly current_page: Schema.Int;
    readonly total_pages: Schema.Int;
}>;
export type SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode = {
    readonly "host_name": string;
    readonly "type": string;
    readonly "value": string;
    readonly "status": boolean;
};
export declare const SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode: Schema.Struct<{
    readonly host_name: Schema.String;
    readonly type: Schema.String;
    readonly value: Schema.String;
    readonly status: Schema.Boolean;
}>;
export type SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord = {
    readonly "host_name": string;
    readonly "type": string;
    readonly "value": string;
    readonly "status": boolean;
};
export declare const SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord: Schema.Struct<{
    readonly host_name: Schema.String;
    readonly type: Schema.String;
    readonly value: Schema.String;
    readonly status: Schema.Boolean;
}>;
export type SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord = {
    readonly "host_name": string;
    readonly "type": string;
    readonly "value": string;
    readonly "status": boolean;
};
export declare const SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord: Schema.Struct<{
    readonly host_name: Schema.String;
    readonly type: Schema.String;
    readonly value: Schema.String;
    readonly status: Schema.Boolean;
}>;
export type SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecords = {
    readonly "brevo_code": SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode;
    readonly "dkim_record": SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord;
    readonly "dmarc_record": SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord;
};
export declare const SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecords: Schema.Struct<{
    readonly brevo_code: Schema.Struct<{
        readonly host_name: Schema.String;
        readonly type: Schema.String;
        readonly value: Schema.String;
        readonly status: Schema.Boolean;
    }>;
    readonly dkim_record: Schema.Struct<{
        readonly host_name: Schema.String;
        readonly type: Schema.String;
        readonly value: Schema.String;
        readonly status: Schema.Boolean;
    }>;
    readonly dmarc_record: Schema.Struct<{
        readonly host_name: Schema.String;
        readonly type: Schema.String;
        readonly value: Schema.String;
        readonly status: Schema.Boolean;
    }>;
}>;
export type Domains_createDomain_Response_200 = {
    readonly "id": number;
    readonly "domain_name": string;
    readonly "domain_provider"?: string;
    readonly "message": string;
    readonly "dns_records"?: SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecords;
};
export declare const Domains_createDomain_Response_200: Schema.Struct<{
    readonly id: Schema.Number;
    readonly domain_name: Schema.String;
    readonly domain_provider: Schema.optionalKey<Schema.String>;
    readonly message: Schema.String;
    readonly dns_records: Schema.optionalKey<Schema.Struct<{
        readonly brevo_code: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dkim_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dmarc_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
    }>>;
}>;
export type SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode = {
    readonly "host_name": string;
    readonly "type": string;
    readonly "value": string;
    readonly "status": boolean;
};
export declare const SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode: Schema.Struct<{
    readonly host_name: Schema.String;
    readonly type: Schema.String;
    readonly value: Schema.String;
    readonly status: Schema.Boolean;
}>;
export type SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord = {
    readonly "host_name": string;
    readonly "type": string;
    readonly "value": string;
    readonly "status": boolean;
};
export declare const SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord: Schema.Struct<{
    readonly host_name: Schema.String;
    readonly type: Schema.String;
    readonly value: Schema.String;
    readonly status: Schema.Boolean;
}>;
export type SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord = {
    readonly "host_name": string;
    readonly "type": string;
    readonly "value": string;
    readonly "status": boolean;
};
export declare const SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord: Schema.Struct<{
    readonly host_name: Schema.String;
    readonly type: Schema.String;
    readonly value: Schema.String;
    readonly status: Schema.Boolean;
}>;
export type SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecords = {
    readonly "brevo_code": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode;
    readonly "dkim_record": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord;
    readonly "dmarc_record": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord;
};
export declare const SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecords: Schema.Struct<{
    readonly brevo_code: Schema.Struct<{
        readonly host_name: Schema.String;
        readonly type: Schema.String;
        readonly value: Schema.String;
        readonly status: Schema.Boolean;
    }>;
    readonly dkim_record: Schema.Struct<{
        readonly host_name: Schema.String;
        readonly type: Schema.String;
        readonly value: Schema.String;
        readonly status: Schema.Boolean;
    }>;
    readonly dmarc_record: Schema.Struct<{
        readonly host_name: Schema.String;
        readonly type: Schema.String;
        readonly value: Schema.String;
        readonly status: Schema.Boolean;
    }>;
}>;
export type Domains_getDomainConfiguration_Response_200 = {
    readonly "domain": string;
    readonly "verified": boolean;
    readonly "authenticated": boolean;
    readonly "dns_records": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecords;
};
export declare const Domains_getDomainConfiguration_Response_200: Schema.Struct<{
    readonly domain: Schema.String;
    readonly verified: Schema.Boolean;
    readonly authenticated: Schema.Boolean;
    readonly dns_records: Schema.Struct<{
        readonly brevo_code: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dkim_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dmarc_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
    }>;
}>;
export type Domains_deleteDomain_Response_200 = {
    readonly [x: string]: Schema.Json;
};
export declare const Domains_deleteDomain_Response_200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Domains_authenticateDomain_Response_200 = {
    readonly "domain_name": string;
    readonly "message": string;
};
export declare const Domains_authenticateDomain_Response_200: Schema.Struct<{
    readonly domain_name: Schema.String;
    readonly message: Schema.String;
}>;
export type WebhooksGetParametersType = "marketing" | "transactional" | "inbound";
export declare const WebhooksGetParametersType: Schema.Literals<readonly ["marketing", "transactional", "inbound"]>;
export type WebhooksGetParametersSort = "asc" | "desc";
export declare const WebhooksGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type GetWebhookAuth = {
    readonly [x: string]: Schema.Json;
};
export declare const GetWebhookAuth: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type GetWebhookHeadersItems = {
    readonly [x: string]: Schema.Json;
};
export declare const GetWebhookHeadersItems: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type GetWebhookType = "marketing" | "transactional" | "inbound";
export declare const GetWebhookType: Schema.Literals<readonly ["marketing", "transactional", "inbound"]>;
export type GetWebhook = {
    readonly "auth"?: GetWebhookAuth;
    readonly "batched"?: boolean;
    readonly "createdAt": string;
    readonly "description": string;
    readonly "events": globalThis.ReadonlyArray<string>;
    readonly "headers"?: globalThis.ReadonlyArray<GetWebhookHeadersItems>;
    readonly "id": number;
    readonly "modifiedAt": string;
    readonly "type": GetWebhookType;
    readonly "domain"?: string;
    readonly "url": string;
};
export declare const GetWebhook: Schema.Struct<{
    readonly auth: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly batched: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.String;
    readonly description: Schema.String;
    readonly events: Schema.$Array<Schema.String>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
    readonly id: Schema.Number;
    readonly modifiedAt: Schema.String;
    readonly type: Schema.Literals<readonly ["marketing", "transactional", "inbound"]>;
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly url: Schema.String;
}>;
export type Webhooks_getWebhooks_Response_200 = {
    readonly "webhooks": globalThis.ReadonlyArray<GetWebhook>;
};
export declare const Webhooks_getWebhooks_Response_200: Schema.Struct<{
    readonly webhooks: Schema.$Array<Schema.Struct<{
        readonly auth: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly batched: Schema.optionalKey<Schema.Boolean>;
        readonly createdAt: Schema.String;
        readonly description: Schema.String;
        readonly events: Schema.$Array<Schema.String>;
        readonly headers: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
        readonly id: Schema.Number;
        readonly modifiedAt: Schema.String;
        readonly type: Schema.Literals<readonly ["marketing", "transactional", "inbound"]>;
        readonly domain: Schema.optionalKey<Schema.String>;
        readonly url: Schema.String;
    }>>;
}>;
export type WebhooksPostRequestBodyContentApplicationJsonSchemaAuth = {
    readonly "token"?: string;
    readonly "type"?: string;
};
export declare const WebhooksPostRequestBodyContentApplicationJsonSchemaAuth: Schema.Struct<{
    readonly token: Schema.optionalKey<Schema.String>;
    readonly type: Schema.optionalKey<Schema.String>;
}>;
export type WebhooksPostRequestBodyContentApplicationJsonSchemaChannel = "email" | "sms";
export declare const WebhooksPostRequestBodyContentApplicationJsonSchemaChannel: Schema.Literals<readonly ["email", "sms"]>;
export type WebhooksPostRequestBodyContentApplicationJsonSchemaEventsItems = "sent" | "hardBounce" | "softBounce" | "blocked" | "spam" | "delivered" | "request" | "click" | "invalid" | "deferred" | "opened" | "uniqueOpened" | "unsubscribed" | "listAddition" | "contactUpdated" | "contactDeleted" | "inboundEmailProcessed" | "reply";
export declare const WebhooksPostRequestBodyContentApplicationJsonSchemaEventsItems: Schema.Literals<readonly ["sent", "hardBounce", "softBounce", "blocked", "spam", "delivered", "request", "click", "invalid", "deferred", "opened", "uniqueOpened", "unsubscribed", "listAddition", "contactUpdated", "contactDeleted", "inboundEmailProcessed", "reply"]>;
export type WebhooksPostRequestBodyContentApplicationJsonSchemaHeadersItems = {
    readonly "key"?: string;
    readonly "value"?: string;
};
export declare const WebhooksPostRequestBodyContentApplicationJsonSchemaHeadersItems: Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.String>;
}>;
export type WebhooksPostRequestBodyContentApplicationJsonSchemaType = "transactional" | "marketing" | "inbound";
export declare const WebhooksPostRequestBodyContentApplicationJsonSchemaType: Schema.Literals<readonly ["transactional", "marketing", "inbound"]>;
export type Webhooks_createWebhook_Response_201 = {
    readonly "id": number;
};
export declare const Webhooks_createWebhook_Response_201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaAuth = {
    readonly "token"?: string;
    readonly "type"?: string;
};
export declare const WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaAuth: Schema.Struct<{
    readonly token: Schema.optionalKey<Schema.String>;
    readonly type: Schema.optionalKey<Schema.String>;
}>;
export type WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaEventsItems = "sent" | "hardBounce" | "softBounce" | "blocked" | "spam" | "delivered" | "request" | "click" | "invalid" | "deferred" | "opened" | "uniqueOpened" | "unsubscribed" | "listAddition" | "contactUpdated" | "contactDeleted" | "inboundEmailProcessed" | "reply";
export declare const WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaEventsItems: Schema.Literals<readonly ["sent", "hardBounce", "softBounce", "blocked", "spam", "delivered", "request", "click", "invalid", "deferred", "opened", "uniqueOpened", "unsubscribed", "listAddition", "contactUpdated", "contactDeleted", "inboundEmailProcessed", "reply"]>;
export type WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaHeadersItems = {
    readonly "key"?: string;
    readonly "value"?: string;
};
export declare const WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaHeadersItems: Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.String>;
}>;
export type Webhooks_exportWebhooksHistory_Request = Schema.Json;
export declare const Webhooks_exportWebhooksHistory_Request: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type Webhooks_exportWebhooksHistory_Response_202 = {
    readonly "processId": number;
};
export declare const Webhooks_exportWebhooksHistory_Response_202: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type AccountGetResponsesContentApplicationJsonSchemaAddress = {
    readonly "city": string;
    readonly "country": string;
    readonly "street": string;
    readonly "zipCode": string;
};
export declare const AccountGetResponsesContentApplicationJsonSchemaAddress: Schema.Struct<{
    readonly city: Schema.String;
    readonly country: Schema.String;
    readonly street: Schema.String;
    readonly zipCode: Schema.String;
}>;
export type AccountGetResponsesContentApplicationJsonSchemaMarketingAutomation = {
    readonly "enabled": boolean;
    readonly "key"?: string;
};
export declare const AccountGetResponsesContentApplicationJsonSchemaMarketingAutomation: Schema.Struct<{
    readonly enabled: Schema.Boolean;
    readonly key: Schema.optionalKey<Schema.String>;
}>;
export type AccountGetResponsesContentApplicationJsonSchemaPlanItemsCreditsType = "sendLimit";
export declare const AccountGetResponsesContentApplicationJsonSchemaPlanItemsCreditsType: Schema.Literal<"sendLimit">;
export type AccountGetResponsesContentApplicationJsonSchemaPlanItemsType = "payAsYouGo" | "free" | "subscription" | "sms";
export declare const AccountGetResponsesContentApplicationJsonSchemaPlanItemsType: Schema.Literals<readonly ["payAsYouGo", "free", "subscription", "sms"]>;
export type AccountGetResponsesContentApplicationJsonSchemaPlanItems = {
    readonly "credits": string;
    readonly "creditsType": AccountGetResponsesContentApplicationJsonSchemaPlanItemsCreditsType;
    readonly "endDate"?: string;
    readonly "startDate"?: string;
    readonly "type": AccountGetResponsesContentApplicationJsonSchemaPlanItemsType;
};
export declare const AccountGetResponsesContentApplicationJsonSchemaPlanItems: Schema.Struct<{
    readonly credits: Schema.String;
    readonly creditsType: Schema.Literal<"sendLimit">;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly type: Schema.Literals<readonly ["payAsYouGo", "free", "subscription", "sms"]>;
}>;
export type AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsPlanCategory = "Marketing" | "Chat" | "CRM";
export declare const AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsPlanCategory: Schema.Literals<readonly ["Marketing", "Chat", "CRM"]>;
export type AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsStatus = "active" | "inactive";
export declare const AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsStatus: Schema.Literals<readonly ["active", "inactive"]>;
export type AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsUsers = {
    readonly "purchasedSeats": string;
    readonly "usedSeats": string;
};
export declare const AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsUsers: Schema.Struct<{
    readonly purchasedSeats: Schema.String;
    readonly usedSeats: Schema.String;
}>;
export type AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItems = {
    readonly "planCategory": AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsPlanCategory;
    readonly "planType": string;
    readonly "name": string;
    readonly "status": AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsStatus;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "users"?: AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsUsers | null;
    readonly "credits"?: string;
};
export declare const AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItems: Schema.Struct<{
    readonly planCategory: Schema.Literals<readonly ["Marketing", "Chat", "CRM"]>;
    readonly planType: Schema.String;
    readonly name: Schema.String;
    readonly status: Schema.Literals<readonly ["active", "inactive"]>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly users: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly purchasedSeats: Schema.String;
        readonly usedSeats: Schema.String;
    }>, Schema.Null]>>;
    readonly credits: Schema.optionalKey<Schema.String>;
}>;
export type AccountGetResponsesContentApplicationJsonSchemaRelayData = {
    readonly "port": number;
    readonly "relay": string;
    readonly "userName": string;
};
export declare const AccountGetResponsesContentApplicationJsonSchemaRelayData: Schema.Struct<{
    readonly port: Schema.Int;
    readonly relay: Schema.String;
    readonly userName: Schema.String;
}>;
export type AccountGetResponsesContentApplicationJsonSchemaRelay = {
    readonly "data": AccountGetResponsesContentApplicationJsonSchemaRelayData;
    readonly "enabled": boolean;
};
export declare const AccountGetResponsesContentApplicationJsonSchemaRelay: Schema.Struct<{
    readonly data: Schema.Struct<{
        readonly port: Schema.Int;
        readonly relay: Schema.String;
        readonly userName: Schema.String;
    }>;
    readonly enabled: Schema.Boolean;
}>;
export type Account_getAccount_Response_200 = {
    readonly "organization_id": string;
    readonly "user_id": number;
    readonly "enterprise": boolean;
    readonly "companyName": string;
    readonly "email": string;
    readonly "firstName": string;
    readonly "lastName": string;
    readonly "address"?: AccountGetResponsesContentApplicationJsonSchemaAddress;
    readonly "marketingAutomation"?: AccountGetResponsesContentApplicationJsonSchemaMarketingAutomation;
    readonly "plan": globalThis.ReadonlyArray<AccountGetResponsesContentApplicationJsonSchemaPlanItems>;
    readonly "planVerticals"?: globalThis.ReadonlyArray<AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItems>;
    readonly "relay": AccountGetResponsesContentApplicationJsonSchemaRelay;
};
export declare const Account_getAccount_Response_200: Schema.Struct<{
    readonly organization_id: Schema.String;
    readonly user_id: Schema.Int;
    readonly enterprise: Schema.Boolean;
    readonly companyName: Schema.String;
    readonly email: Schema.String;
    readonly firstName: Schema.String;
    readonly lastName: Schema.String;
    readonly address: Schema.optionalKey<Schema.Struct<{
        readonly city: Schema.String;
        readonly country: Schema.String;
        readonly street: Schema.String;
        readonly zipCode: Schema.String;
    }>>;
    readonly marketingAutomation: Schema.optionalKey<Schema.Struct<{
        readonly enabled: Schema.Boolean;
        readonly key: Schema.optionalKey<Schema.String>;
    }>>;
    readonly plan: Schema.$Array<Schema.Struct<{
        readonly credits: Schema.String;
        readonly creditsType: Schema.Literal<"sendLimit">;
        readonly endDate: Schema.optionalKey<Schema.String>;
        readonly startDate: Schema.optionalKey<Schema.String>;
        readonly type: Schema.Literals<readonly ["payAsYouGo", "free", "subscription", "sms"]>;
    }>>;
    readonly planVerticals: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly planCategory: Schema.Literals<readonly ["Marketing", "Chat", "CRM"]>;
        readonly planType: Schema.String;
        readonly name: Schema.String;
        readonly status: Schema.Literals<readonly ["active", "inactive"]>;
        readonly startDate: Schema.optionalKey<Schema.String>;
        readonly endDate: Schema.optionalKey<Schema.String>;
        readonly users: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly purchasedSeats: Schema.String;
            readonly usedSeats: Schema.String;
        }>, Schema.Null]>>;
        readonly credits: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly relay: Schema.Struct<{
        readonly data: Schema.Struct<{
            readonly port: Schema.Int;
            readonly relay: Schema.String;
            readonly userName: Schema.String;
        }>;
        readonly enabled: Schema.Boolean;
    }>;
}>;
export type OrganizationActivitiesGetResponsesContentApplicationJsonSchemaLogsItems = {
    readonly "action": string;
    readonly "date": string;
    readonly "user_agent": string;
    readonly "user_email": string;
    readonly "user_ip": string;
};
export declare const OrganizationActivitiesGetResponsesContentApplicationJsonSchemaLogsItems: Schema.Struct<{
    readonly action: Schema.String;
    readonly date: Schema.String;
    readonly user_agent: Schema.String;
    readonly user_email: Schema.String;
    readonly user_ip: Schema.String;
}>;
export type Account_getAccountActivity_Response_200 = {
    readonly "logs"?: globalThis.ReadonlyArray<OrganizationActivitiesGetResponsesContentApplicationJsonSchemaLogsItems>;
};
export declare const Account_getAccountActivity_Response_200: Schema.Struct<{
    readonly logs: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly action: Schema.String;
        readonly date: Schema.String;
        readonly user_agent: Schema.String;
        readonly user_email: Schema.String;
        readonly user_ip: Schema.String;
    }>>>;
}>;
export type CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItemsGroupsItems = {
    readonly "id"?: string;
    readonly "name"?: string;
};
export declare const CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItemsGroupsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItems = {
    readonly "active": boolean;
    readonly "companyName": string;
    readonly "createdAt": number;
    readonly "groups": globalThis.ReadonlyArray<CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItemsGroupsItems>;
    readonly "id": number;
};
export declare const CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItems: Schema.Struct<{
    readonly active: Schema.Boolean;
    readonly companyName: Schema.String;
    readonly createdAt: Schema.Number;
    readonly groups: Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly id: Schema.Number;
}>;
export type Master_account_getTheListOfAllTheSubAccountsOfTheMasterAccount_Response_200 = {
    readonly "count"?: number;
    readonly "subAccounts"?: globalThis.ReadonlyArray<CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItems>;
};
export declare const Master_account_getTheListOfAllTheSubAccountsOfTheMasterAccount_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly subAccounts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly active: Schema.Boolean;
        readonly companyName: Schema.String;
        readonly createdAt: Schema.Number;
        readonly groups: Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>;
        readonly id: Schema.Number;
    }>>>;
}>;
export type CorporateSubAccountPostRequestBodyContentApplicationJsonSchemaLanguage = "en" | "fr" | "it" | "es" | "pt" | "de";
export declare const CorporateSubAccountPostRequestBodyContentApplicationJsonSchemaLanguage: Schema.Literals<readonly ["en", "fr", "it", "es", "pt", "de"]>;
export type Master_account_createANewSubAccountUnderAMasterAccount_Response_201 = {
    readonly "id": number;
};
export declare const Master_account_createANewSubAccountUnderAMasterAccount_Response_201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaGroupsItems = {
    readonly "id"?: string;
    readonly "name"?: string;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaGroupsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsEmails = {
    readonly "quantity"?: number;
    readonly "remaining"?: number;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsEmails: Schema.Struct<{
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly remaining: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsExternalFeeds = {
    readonly "quantity"?: number;
    readonly "remaining"?: number;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsExternalFeeds: Schema.Struct<{
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly remaining: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsSms = {
    readonly "quantity"?: number;
    readonly "remaining"?: number;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsSms: Schema.Struct<{
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly remaining: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWhatsapp = {
    readonly "quantity"?: number;
    readonly "remaining"?: number;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWhatsapp: Schema.Struct<{
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly remaining: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWpSubscribers = {
    readonly "quantity"?: number;
    readonly "remaining"?: number;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWpSubscribers: Schema.Struct<{
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly remaining: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCredits = {
    readonly "emails"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsEmails;
    readonly "externalFeeds"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsExternalFeeds;
    readonly "sms"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsSms;
    readonly "whatsapp"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWhatsapp;
    readonly "wpSubscribers"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWpSubscribers;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCredits: Schema.Struct<{
    readonly emails: Schema.optionalKey<Schema.Struct<{
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly remaining: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly externalFeeds: Schema.optionalKey<Schema.Struct<{
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly remaining: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly sms: Schema.optionalKey<Schema.Struct<{
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly remaining: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly whatsapp: Schema.optionalKey<Schema.Struct<{
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly remaining: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly wpSubscribers: Schema.optionalKey<Schema.Struct<{
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly remaining: Schema.optionalKey<Schema.Number>;
    }>>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesInbox = {
    readonly "quantity"?: number;
    readonly "remaining"?: number;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesInbox: Schema.Struct<{
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly remaining: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesLandingPage = {
    readonly "quantity"?: number;
    readonly "remaining"?: number;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesLandingPage: Schema.Struct<{
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly remaining: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesSalesUsers = {
    readonly "quantity"?: number;
    readonly "remaining"?: number;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesSalesUsers: Schema.Struct<{
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly remaining: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesUsers = {
    readonly "quantity"?: number;
    readonly "remaining"?: number;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesUsers: Schema.Struct<{
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly remaining: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeatures = {
    readonly "inbox"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesInbox;
    readonly "landingPage"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesLandingPage;
    readonly "salesUsers"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesSalesUsers;
    readonly "users"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesUsers;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeatures: Schema.Struct<{
    readonly inbox: Schema.optionalKey<Schema.Struct<{
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly remaining: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly landingPage: Schema.optionalKey<Schema.Struct<{
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly remaining: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly salesUsers: Schema.optionalKey<Schema.Struct<{
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly remaining: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly users: Schema.optionalKey<Schema.Struct<{
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly remaining: Schema.optionalKey<Schema.Number>;
    }>>;
}>;
export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfo = {
    readonly "credits"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCredits;
    readonly "features"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeatures;
    readonly "planType"?: string;
};
export declare const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfo: Schema.Struct<{
    readonly credits: Schema.optionalKey<Schema.Struct<{
        readonly emails: Schema.optionalKey<Schema.Struct<{
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
        }>>;
        readonly externalFeeds: Schema.optionalKey<Schema.Struct<{
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
        }>>;
        readonly sms: Schema.optionalKey<Schema.Struct<{
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
        }>>;
        readonly whatsapp: Schema.optionalKey<Schema.Struct<{
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
        }>>;
        readonly wpSubscribers: Schema.optionalKey<Schema.Struct<{
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
        }>>;
    }>>;
    readonly features: Schema.optionalKey<Schema.Struct<{
        readonly inbox: Schema.optionalKey<Schema.Struct<{
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
        }>>;
        readonly landingPage: Schema.optionalKey<Schema.Struct<{
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
        }>>;
        readonly salesUsers: Schema.optionalKey<Schema.Struct<{
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
        }>>;
        readonly users: Schema.optionalKey<Schema.Struct<{
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
        }>>;
    }>>;
    readonly planType: Schema.optionalKey<Schema.String>;
}>;
export type Master_account_getSubAccountDetails_Response_200 = {
    readonly "companyName"?: string;
    readonly "email"?: string;
    readonly "groups"?: globalThis.ReadonlyArray<CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaGroupsItems>;
    readonly "name"?: string;
    readonly "planInfo"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfo;
};
export declare const Master_account_getSubAccountDetails_Response_200: Schema.Struct<{
    readonly companyName: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly groups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly planInfo: Schema.optionalKey<Schema.Struct<{
        readonly credits: Schema.optionalKey<Schema.Struct<{
            readonly emails: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly externalFeeds: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly sms: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly whatsapp: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly wpSubscribers: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
        }>>;
        readonly features: Schema.optionalKey<Schema.Struct<{
            readonly inbox: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly landingPage: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly salesUsers: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly users: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
        }>>;
        readonly planType: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaCredits = {
    readonly "email"?: number;
    readonly "externalFeeds"?: number;
    readonly "sms"?: string;
    readonly "whatsapp"?: string;
    readonly "wpSubscribers"?: number;
};
export declare const CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaCredits: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.Number>;
    readonly externalFeeds: Schema.optionalKey<Schema.Number>;
    readonly sms: Schema.optionalKey<Schema.String>;
    readonly whatsapp: Schema.optionalKey<Schema.String>;
    readonly wpSubscribers: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaFeatures = {
    readonly "inbox"?: number;
    readonly "landingPage"?: number;
    readonly "salesUsers"?: number;
    readonly "users"?: number;
};
export declare const CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaFeatures: Schema.Struct<{
    readonly inbox: Schema.optionalKey<Schema.Number>;
    readonly landingPage: Schema.optionalKey<Schema.Number>;
    readonly salesUsers: Schema.optionalKey<Schema.Number>;
    readonly users: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaCredits = {
    readonly "email"?: number;
    readonly "externalFeeds"?: number;
    readonly "sms"?: string;
    readonly "whatsapp"?: string;
    readonly "wpSubscribers"?: number;
};
export declare const CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaCredits: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.Number>;
    readonly externalFeeds: Schema.optionalKey<Schema.Number>;
    readonly sms: Schema.optionalKey<Schema.String>;
    readonly whatsapp: Schema.optionalKey<Schema.String>;
    readonly wpSubscribers: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaFeatures = {
    readonly "landingPage"?: number;
    readonly "salesUsers"?: number;
    readonly "users"?: number;
};
export declare const CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaFeatures: Schema.Struct<{
    readonly landingPage: Schema.optionalKey<Schema.Number>;
    readonly salesUsers: Schema.optionalKey<Schema.Number>;
    readonly users: Schema.optionalKey<Schema.Number>;
}>;
export type Master_account_updateSubAccountsPlan_Response_202 = {
    readonly [x: string]: Schema.Json;
};
export declare const Master_account_updateSubAccountsPlan_Response_202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type GetSsoToken = {
    readonly "token": string;
};
export declare const GetSsoToken: Schema.Struct<{
    readonly token: Schema.String;
}>;
export type CorporateSubAccountSsoTokenPostRequestBodyContentApplicationJsonSchemaTarget = "automation" | "email_campaign" | "contacts" | "landing_pages" | "email_transactional" | "senders" | "sms_campaign" | "sms_transactional";
export declare const CorporateSubAccountSsoTokenPostRequestBodyContentApplicationJsonSchemaTarget: Schema.Literals<readonly ["automation", "email_campaign", "contacts", "landing_pages", "email_transactional", "senders", "sms_campaign", "sms_transactional"]>;
export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoAddress = {
    readonly "countryCode"?: string;
    readonly "locality"?: string;
    readonly "postalCode"?: string;
    readonly "stateCode"?: string;
    readonly "streetAddress"?: string;
};
export declare const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoAddress: Schema.Struct<{
    readonly countryCode: Schema.optionalKey<Schema.String>;
    readonly locality: Schema.optionalKey<Schema.String>;
    readonly postalCode: Schema.optionalKey<Schema.String>;
    readonly stateCode: Schema.optionalKey<Schema.String>;
    readonly streetAddress: Schema.optionalKey<Schema.String>;
}>;
export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoName = {
    readonly "familyName"?: string;
    readonly "givenName"?: string;
};
export declare const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoName: Schema.Struct<{
    readonly familyName: Schema.optionalKey<Schema.String>;
    readonly givenName: Schema.optionalKey<Schema.String>;
}>;
export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfo = {
    readonly "address"?: CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoAddress;
    readonly "companyName"?: string;
    readonly "email"?: string;
    readonly "name"?: CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoName;
};
export declare const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfo: Schema.Struct<{
    readonly address: Schema.optionalKey<Schema.Struct<{
        readonly countryCode: Schema.optionalKey<Schema.String>;
        readonly locality: Schema.optionalKey<Schema.String>;
        readonly postalCode: Schema.optionalKey<Schema.String>;
        readonly stateCode: Schema.optionalKey<Schema.String>;
        readonly streetAddress: Schema.optionalKey<Schema.String>;
    }>>;
    readonly companyName: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.Struct<{
        readonly familyName: Schema.optionalKey<Schema.String>;
        readonly givenName: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesItems = {
    readonly "name"?: string;
    readonly "quantity"?: number;
    readonly "quantityWithOverages"?: number;
    readonly "remaining"?: number;
    readonly "unitValue"?: string;
    readonly "used"?: number;
    readonly "usedOverages"?: number;
};
export declare const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesItems: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly quantityWithOverages: Schema.optionalKey<Schema.Number>;
    readonly remaining: Schema.optionalKey<Schema.Number>;
    readonly unitValue: Schema.optionalKey<Schema.String>;
    readonly used: Schema.optionalKey<Schema.Number>;
    readonly usedOverages: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoPlanPeriod = "month" | "year";
export declare const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoPlanPeriod: Schema.Literals<readonly ["month", "year"]>;
export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfo = {
    readonly "currencyCode"?: string;
    readonly "features"?: globalThis.ReadonlyArray<CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesItems>;
    readonly "nextBillingAt"?: number;
    readonly "planPeriod"?: CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoPlanPeriod;
    readonly "price"?: number;
    readonly "subAccounts"?: number;
};
export declare const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfo: Schema.Struct<{
    readonly currencyCode: Schema.optionalKey<Schema.String>;
    readonly features: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly quantityWithOverages: Schema.optionalKey<Schema.Number>;
        readonly remaining: Schema.optionalKey<Schema.Number>;
        readonly unitValue: Schema.optionalKey<Schema.String>;
        readonly used: Schema.optionalKey<Schema.Number>;
        readonly usedOverages: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly nextBillingAt: Schema.optionalKey<Schema.Number>;
    readonly planPeriod: Schema.optionalKey<Schema.Literals<readonly ["month", "year"]>>;
    readonly price: Schema.optionalKey<Schema.Number>;
    readonly subAccounts: Schema.optionalKey<Schema.Int>;
}>;
export type Master_account_getTheDetailsOfRequestedMasterAccount_Response_200 = {
    readonly "billingInfo"?: CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfo;
    readonly "companyName"?: string;
    readonly "currencyCode"?: string;
    readonly "email"?: string;
    readonly "id"?: number;
    readonly "planInfo"?: CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfo;
    readonly "timezone"?: string;
};
export declare const Master_account_getTheDetailsOfRequestedMasterAccount_Response_200: Schema.Struct<{
    readonly billingInfo: Schema.optionalKey<Schema.Struct<{
        readonly address: Schema.optionalKey<Schema.Struct<{
            readonly countryCode: Schema.optionalKey<Schema.String>;
            readonly locality: Schema.optionalKey<Schema.String>;
            readonly postalCode: Schema.optionalKey<Schema.String>;
            readonly stateCode: Schema.optionalKey<Schema.String>;
            readonly streetAddress: Schema.optionalKey<Schema.String>;
        }>>;
        readonly companyName: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.Struct<{
            readonly familyName: Schema.optionalKey<Schema.String>;
            readonly givenName: Schema.optionalKey<Schema.String>;
        }>>;
    }>>;
    readonly companyName: Schema.optionalKey<Schema.String>;
    readonly currencyCode: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly planInfo: Schema.optionalKey<Schema.Struct<{
        readonly currencyCode: Schema.optionalKey<Schema.String>;
        readonly features: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly name: Schema.optionalKey<Schema.String>;
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly quantityWithOverages: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
            readonly unitValue: Schema.optionalKey<Schema.String>;
            readonly used: Schema.optionalKey<Schema.Number>;
            readonly usedOverages: Schema.optionalKey<Schema.Number>;
        }>>>;
        readonly nextBillingAt: Schema.optionalKey<Schema.Number>;
        readonly planPeriod: Schema.optionalKey<Schema.Literals<readonly ["month", "year"]>>;
        readonly price: Schema.optionalKey<Schema.Number>;
        readonly subAccounts: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly timezone: Schema.optionalKey<Schema.String>;
}>;
export type Master_account_createAnApiKeyForASubAccount_Response_201 = {
    readonly "key": string;
    readonly "status": string;
};
export declare const Master_account_createAnApiKeyForASubAccount_Response_201: Schema.Struct<{
    readonly key: Schema.String;
    readonly status: Schema.String;
}>;
export type CorporateSubAccountApiKeyAccessMode = "full" | "restricted";
export declare const CorporateSubAccountApiKeyAccessMode: Schema.Literals<readonly ["full", "restricted"]>;
export type CorporateSubAccountApiKeyPrivilegesItemsAction = "read" | "read_write" | "all" | "none";
export declare const CorporateSubAccountApiKeyPrivilegesItemsAction: Schema.Literals<readonly ["read", "read_write", "all", "none"]>;
export type CorporateSubAccountApiKeyPrivilegesItems = {
    readonly "resource"?: string;
    readonly "action"?: CorporateSubAccountApiKeyPrivilegesItemsAction;
};
export declare const CorporateSubAccountApiKeyPrivilegesItems: Schema.Struct<{
    readonly resource: Schema.optionalKey<Schema.String>;
    readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
}>;
export type CorporateSubAccountApiKey = {
    readonly "key"?: string;
    readonly "name"?: string;
    readonly "identifier"?: string | null;
    readonly "status"?: string;
    readonly "email"?: string | null;
    readonly "is_mcp"?: boolean;
    readonly "mcp_key"?: string | null;
    readonly "created_date"?: string | null;
    readonly "updated_date"?: string | null;
    readonly "last_used_date"?: string | null;
    readonly "expiry_at"?: string | null;
    readonly "access_mode"?: CorporateSubAccountApiKeyAccessMode | null;
    readonly "privileges"?: globalThis.ReadonlyArray<CorporateSubAccountApiKeyPrivilegesItems> | null;
};
export declare const CorporateSubAccountApiKey: Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly identifier: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly is_mcp: Schema.optionalKey<Schema.Boolean>;
    readonly mcp_key: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly created_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly updated_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly last_used_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly access_mode: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["full", "restricted"]>, Schema.Null]>>;
    readonly privileges: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>, Schema.Null]>>;
}>;
export type CorporateSubAccountApiKeyList = {
    readonly "keys"?: globalThis.ReadonlyArray<CorporateSubAccountApiKey>;
    readonly "count"?: number;
};
export declare const CorporateSubAccountApiKeyList: Schema.Struct<{
    readonly keys: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly identifier: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly status: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly is_mcp: Schema.optionalKey<Schema.Boolean>;
        readonly mcp_key: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly created_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly updated_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly last_used_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly access_mode: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["full", "restricted"]>, Schema.Null]>>;
        readonly privileges: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
            readonly resource: Schema.optionalKey<Schema.String>;
            readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
        }>>, Schema.Null]>>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Int>;
}>;
export type CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaAccessMode = "full" | "restricted";
export declare const CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaAccessMode: Schema.Literals<readonly ["full", "restricted"]>;
export type CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction = "read" | "read_write" | "all" | "none";
export declare const CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction: Schema.Literals<readonly ["read", "read_write", "all", "none"]>;
export type CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItems = {
    readonly "resource"?: string;
    readonly "action"?: CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction;
};
export declare const CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItems: Schema.Struct<{
    readonly resource: Schema.optionalKey<Schema.String>;
    readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
}>;
export type CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaAccessMode = "full" | "restricted";
export declare const CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaAccessMode: Schema.Literals<readonly ["full", "restricted"]>;
export type CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction = "read" | "read_write" | "all" | "none";
export declare const CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction: Schema.Literals<readonly ["read", "read_write", "all", "none"]>;
export type CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems = {
    readonly "resource"?: string;
    readonly "action"?: CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction;
};
export declare const CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems: Schema.Struct<{
    readonly resource: Schema.optionalKey<Schema.String>;
    readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
}>;
export type CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaStatus = "active" | "inactive";
export declare const CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaStatus: Schema.Literals<readonly ["active", "inactive"]>;
export type Master_account_deleteSubAccountApiKey_Response_200 = {
    readonly "status"?: string;
};
export declare const Master_account_deleteSubAccountApiKey_Response_200: Schema.Struct<{
    readonly status: Schema.optionalKey<Schema.String>;
}>;
export type Master_account_createANewGroupOfSubAccounts_Response_201 = {
    readonly "id"?: string;
};
export declare const Master_account_createANewGroupOfSubAccounts_Response_201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type CorporateIpGetResponsesContentApplicationJsonSchemaItems = {
    readonly "domain"?: string;
    readonly "ip"?: string;
    readonly "transactional"?: boolean;
};
export declare const CorporateIpGetResponsesContentApplicationJsonSchemaItems: Schema.Struct<{
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly ip: Schema.optionalKey<Schema.String>;
    readonly transactional: Schema.optionalKey<Schema.Boolean>;
}>;
export type Master_account_associateAnIpToSubAccounts_Response_201 = {
    readonly [x: string]: Schema.Json;
};
export declare const Master_account_associateAnIpToSubAccounts_Response_201: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type CorporateGroupIdGetResponsesContentApplicationJsonSchemaGroup = {
    readonly "createdAt"?: string;
    readonly "groupName"?: string;
    readonly "id"?: string;
};
export declare const CorporateGroupIdGetResponsesContentApplicationJsonSchemaGroup: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly groupName: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type CorporateGroupIdGetResponsesContentApplicationJsonSchemaSubAccountsItems = {
    readonly "companyName"?: string;
    readonly "createdAt"?: string;
    readonly "id"?: number;
};
export declare const CorporateGroupIdGetResponsesContentApplicationJsonSchemaSubAccountsItems: Schema.Struct<{
    readonly companyName: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
}>;
export type CorporateGroupIdGetResponsesContentApplicationJsonSchemaUsersItems = {
    readonly "email"?: string;
    readonly "firstName"?: string;
    readonly "lastName"?: string;
};
export declare const CorporateGroupIdGetResponsesContentApplicationJsonSchemaUsersItems: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly firstName: Schema.optionalKey<Schema.String>;
    readonly lastName: Schema.optionalKey<Schema.String>;
}>;
export type Master_account_getAGroupDetails_Response_200 = {
    readonly "group"?: CorporateGroupIdGetResponsesContentApplicationJsonSchemaGroup;
    readonly "sub-accounts"?: globalThis.ReadonlyArray<CorporateGroupIdGetResponsesContentApplicationJsonSchemaSubAccountsItems>;
    readonly "users"?: globalThis.ReadonlyArray<CorporateGroupIdGetResponsesContentApplicationJsonSchemaUsersItems>;
};
export declare const Master_account_getAGroupDetails_Response_200: Schema.Struct<{
    readonly group: Schema.optionalKey<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly groupName: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
    }>>;
    readonly "sub-accounts": Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly companyName: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly users: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly firstName: Schema.optionalKey<Schema.String>;
        readonly lastName: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature = "my_plan" | "api" | "user_management" | "app_management" | "sub_organization_groups" | "create_sub_organizations" | "manage_sub_organizations" | "analytics" | "security";
export declare const CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature: Schema.Literals<readonly ["my_plan", "api", "user_management", "app_management", "sub_organization_groups", "create_sub_organizations", "manage_sub_organizations", "analytics", "security"]>;
export type CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems = "all" | "none" | "create" | "edit_delete" | "download_data" | "create_alerts";
export declare const CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems: Schema.Literals<readonly ["all", "none", "create", "edit_delete", "download_data", "create_alerts"]>;
export type CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItems = {
    readonly "feature"?: CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature;
    readonly "permissions"?: globalThis.ReadonlyArray<CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems>;
};
export declare const CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItems: Schema.Struct<{
    readonly feature: Schema.optionalKey<Schema.Literals<readonly ["my_plan", "api", "user_management", "app_management", "sub_organization_groups", "create_sub_organizations", "manage_sub_organizations", "analytics", "security"]>>;
    readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["all", "none", "create", "edit_delete", "download_data", "create_alerts"]>>>;
}>;
export type Master_account_inviteAdminUser_Response_201 = {
    readonly "id"?: string;
};
export declare const Master_account_inviteAdminUser_Response_201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type CorporateUserInvitationActionEmailPutParametersAction = "resend" | "cancel";
export declare const CorporateUserInvitationActionEmailPutParametersAction: Schema.Literals<readonly ["resend", "cancel"]>;
export type Master_account_resendCancelAdminUserInvitation_Response_200 = {
    readonly "message"?: string;
};
export declare const Master_account_resendCancelAdminUserInvitation_Response_200: Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
}>;
export type CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess = {
    readonly "analytics"?: globalThis.ReadonlyArray<string>;
    readonly "api_keys"?: globalThis.ReadonlyArray<string>;
    readonly "apps_management"?: globalThis.ReadonlyArray<string>;
    readonly "create_sub_organizations"?: globalThis.ReadonlyArray<string>;
    readonly "manage_sub_organizations"?: globalThis.ReadonlyArray<string>;
    readonly "my_plan"?: globalThis.ReadonlyArray<string>;
    readonly "sub_organization_groups"?: globalThis.ReadonlyArray<string>;
    readonly "user_management"?: globalThis.ReadonlyArray<string>;
};
export declare const CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess: Schema.Struct<{
    readonly analytics: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly api_keys: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly apps_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly create_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly manage_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly my_plan: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly sub_organization_groups: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly user_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsGroups = {
    readonly "id"?: string;
    readonly "name"?: string;
};
export declare const CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsGroups: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems = {
    readonly "email": string;
    readonly "feature_access": CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess;
    readonly "groups": CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsGroups;
    readonly "is_owner": string;
    readonly "status": string;
};
export declare const CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems: Schema.Struct<{
    readonly email: Schema.String;
    readonly feature_access: Schema.Struct<{
        readonly analytics: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly api_keys: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly apps_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly create_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly manage_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly my_plan: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly sub_organization_groups: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly user_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>;
    readonly groups: Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly is_owner: Schema.String;
    readonly status: Schema.String;
}>;
export type Master_account_getCorporateInvitedUsersList_Response_200 = {
    readonly "users"?: globalThis.ReadonlyArray<CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems>;
};
export declare const Master_account_getCorporateInvitedUsersList_Response_200: Schema.Struct<{
    readonly users: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.String;
        readonly feature_access: Schema.Struct<{
            readonly analytics: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly api_keys: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly apps_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly create_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly manage_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly my_plan: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly sub_organization_groups: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly user_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>;
        readonly groups: Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>;
        readonly is_owner: Schema.String;
        readonly status: Schema.String;
    }>>>;
}>;
export type CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaFeatureAccess = {
    readonly "analytics"?: globalThis.ReadonlyArray<string>;
    readonly "api_keys"?: globalThis.ReadonlyArray<string>;
    readonly "apps_management"?: globalThis.ReadonlyArray<string>;
    readonly "create_sub_organizations"?: globalThis.ReadonlyArray<string>;
    readonly "manage_sub_organizations"?: globalThis.ReadonlyArray<string>;
    readonly "my_plan"?: globalThis.ReadonlyArray<string>;
    readonly "sub_organization_groups"?: globalThis.ReadonlyArray<string>;
    readonly "user_management"?: globalThis.ReadonlyArray<string>;
};
export declare const CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaFeatureAccess: Schema.Struct<{
    readonly analytics: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly api_keys: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly apps_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly create_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly manage_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly my_plan: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly sub_organization_groups: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly user_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaGroupsItems = {
    readonly "id"?: string;
    readonly "name"?: string;
};
export declare const CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaGroupsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type Master_account_getCorporateUserPermission_Response_200 = {
    readonly "email": string;
    readonly "feature_access": CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaFeatureAccess;
    readonly "groups": globalThis.ReadonlyArray<CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaGroupsItems>;
    readonly "status": string;
};
export declare const Master_account_getCorporateUserPermission_Response_200: Schema.Struct<{
    readonly email: Schema.String;
    readonly feature_access: Schema.Struct<{
        readonly analytics: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly api_keys: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly apps_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly create_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly manage_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly my_plan: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly sub_organization_groups: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly user_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>;
    readonly groups: Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly status: Schema.String;
}>;
export type CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature = "user_management" | "api" | "my_plan" | "apps_management" | "analytics" | "sub_organization_groups" | "create_sub_organizations" | "manage_sub_organizations" | "security";
export declare const CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature: Schema.Literals<readonly ["user_management", "api", "my_plan", "apps_management", "analytics", "sub_organization_groups", "create_sub_organizations", "manage_sub_organizations", "security"]>;
export type CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems = "all" | "none" | "create" | "edit_delete" | "create_alerts" | "download_data" | "my_looks" | "explore_create";
export declare const CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems: Schema.Literals<readonly ["all", "none", "create", "edit_delete", "create_alerts", "download_data", "my_looks", "explore_create"]>;
export type CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItems = {
    readonly "feature"?: CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature;
    readonly "permissions"?: globalThis.ReadonlyArray<CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems>;
};
export declare const CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItems: Schema.Struct<{
    readonly feature: Schema.optionalKey<Schema.Literals<readonly ["user_management", "api", "my_plan", "apps_management", "analytics", "sub_organization_groups", "create_sub_organizations", "manage_sub_organizations", "security"]>>;
    readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["all", "none", "create", "edit_delete", "create_alerts", "download_data", "my_looks", "explore_create"]>>>;
}>;
export type CorporateGroupsGetResponsesContentApplicationJsonSchemaItems = {
    readonly "groupName"?: string;
    readonly "id"?: string;
};
export declare const CorporateGroupsGetResponsesContentApplicationJsonSchemaItems: Schema.Struct<{
    readonly groupName: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess = {
    readonly "conversations"?: string;
    readonly "crm"?: string;
    readonly "marketing"?: string;
};
export declare const OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess: Schema.Struct<{
    readonly conversations: Schema.optionalKey<Schema.String>;
    readonly crm: Schema.optionalKey<Schema.String>;
    readonly marketing: Schema.optionalKey<Schema.String>;
}>;
export type OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems = {
    readonly "email": string;
    readonly "feature_access": OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess;
    readonly "is_owner": string;
    readonly "status": string;
};
export declare const OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems: Schema.Struct<{
    readonly email: Schema.String;
    readonly feature_access: Schema.Struct<{
        readonly conversations: Schema.optionalKey<Schema.String>;
        readonly crm: Schema.optionalKey<Schema.String>;
        readonly marketing: Schema.optionalKey<Schema.String>;
    }>;
    readonly is_owner: Schema.String;
    readonly status: Schema.String;
}>;
export type User_getInvitedUsersList_Response_200 = {
    readonly "users"?: globalThis.ReadonlyArray<OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems>;
};
export declare const User_getInvitedUsersList_Response_200: Schema.Struct<{
    readonly users: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.String;
        readonly feature_access: Schema.Struct<{
            readonly conversations: Schema.optionalKey<Schema.String>;
            readonly crm: Schema.optionalKey<Schema.String>;
            readonly marketing: Schema.optionalKey<Schema.String>;
        }>;
        readonly is_owner: Schema.String;
        readonly status: Schema.String;
    }>>>;
}>;
export type OrganizationUserEmailPermissionsGetResponsesContentApplicationJsonSchemaPrivilegesItems = {
    readonly "feature": string;
    readonly "permissions": globalThis.ReadonlyArray<string>;
};
export declare const OrganizationUserEmailPermissionsGetResponsesContentApplicationJsonSchemaPrivilegesItems: Schema.Struct<{
    readonly feature: Schema.String;
    readonly permissions: Schema.$Array<Schema.String>;
}>;
export type User_getUserPermission_Response_200 = {
    readonly "email": string;
    readonly "privileges": globalThis.ReadonlyArray<OrganizationUserEmailPermissionsGetResponsesContentApplicationJsonSchemaPrivilegesItems>;
    readonly "status": string;
};
export declare const User_getUserPermission_Response_200: Schema.Struct<{
    readonly email: Schema.String;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.String;
        readonly permissions: Schema.$Array<Schema.String>;
    }>>;
    readonly status: Schema.String;
}>;
export type User_putRevokeUserPermission_Response_200 = {
    readonly "credit_notes"?: globalThis.ReadonlyArray<string>;
    readonly "status": string;
};
export declare const User_putRevokeUserPermission_Response_200: Schema.Struct<{
    readonly credit_notes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly status: Schema.String;
}>;
export type OrganizationUserInvitationActionEmailPutParametersAction = "resend" | "cancel";
export declare const OrganizationUserInvitationActionEmailPutParametersAction: Schema.Literals<readonly ["resend", "cancel"]>;
export type User_putresendcancelinvitation_Response_200 = {
    readonly "credit_notes"?: globalThis.ReadonlyArray<string>;
    readonly "status": string;
};
export declare const User_putresendcancelinvitation_Response_200: Schema.Struct<{
    readonly credit_notes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly status: Schema.String;
}>;
export type InviteuserPrivilegesItemsFeature = "email_campaigns" | "sms_campaigns" | "contacts" | "templates" | "workflows" | "landing_pages" | "transactional_emails" | "smtp_api" | "user_management" | "sales_platform" | "phone" | "conversations" | "senders_domains_dedicated_ips" | "push_notifications" | "companies";
export declare const InviteuserPrivilegesItemsFeature: Schema.Literals<readonly ["email_campaigns", "sms_campaigns", "contacts", "templates", "workflows", "landing_pages", "transactional_emails", "smtp_api", "user_management", "sales_platform", "phone", "conversations", "senders_domains_dedicated_ips", "push_notifications", "companies"]>;
export type InviteuserPrivilegesItemsPermissionsItems = "create_edit_delete" | "send_schedule_suspend" | "view" | "import" | "export" | "list_and_attributes" | "forms" | "activate_deactivate" | "activate_deactivate_pause" | "settings" | "schedule_pause" | "all" | "logs" | "access" | "assign" | "configure" | "create_edit_deals" | "delete_deals" | "manage_others_deals_tasks" | "manage_owned_companies" | "manage_others_companies" | "reports" | "senders_management" | "domains_management" | "dedicated_ips_management" | "send" | "smtp" | "api_keys" | "authorized_ips" | "none";
export declare const InviteuserPrivilegesItemsPermissionsItems: Schema.Literals<readonly ["create_edit_delete", "send_schedule_suspend", "view", "import", "export", "list_and_attributes", "forms", "activate_deactivate", "activate_deactivate_pause", "settings", "schedule_pause", "all", "logs", "access", "assign", "configure", "create_edit_deals", "delete_deals", "manage_others_deals_tasks", "manage_owned_companies", "manage_others_companies", "reports", "senders_management", "domains_management", "dedicated_ips_management", "send", "smtp", "api_keys", "authorized_ips", "none"]>;
export type InviteuserPrivilegesItems = {
    readonly "feature"?: InviteuserPrivilegesItemsFeature;
    readonly "permissions"?: globalThis.ReadonlyArray<InviteuserPrivilegesItemsPermissionsItems>;
};
export declare const InviteuserPrivilegesItems: Schema.Struct<{
    readonly feature: Schema.optionalKey<Schema.Literals<readonly ["email_campaigns", "sms_campaigns", "contacts", "templates", "workflows", "landing_pages", "transactional_emails", "smtp_api", "user_management", "sales_platform", "phone", "conversations", "senders_domains_dedicated_ips", "push_notifications", "companies"]>>;
    readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["create_edit_delete", "send_schedule_suspend", "view", "import", "export", "list_and_attributes", "forms", "activate_deactivate", "activate_deactivate_pause", "settings", "schedule_pause", "all", "logs", "access", "assign", "configure", "create_edit_deals", "delete_deals", "manage_others_deals_tasks", "manage_owned_companies", "manage_others_companies", "reports", "senders_management", "domains_management", "dedicated_ips_management", "send", "smtp", "api_keys", "authorized_ips", "none"]>>>;
}>;
export type Inviteuser = {
    readonly "all_features_access": boolean;
    readonly "email": string;
    readonly "privileges": globalThis.ReadonlyArray<InviteuserPrivilegesItems>;
};
export declare const Inviteuser: Schema.Struct<{
    readonly all_features_access: Schema.Boolean;
    readonly email: Schema.String;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.optionalKey<Schema.Literals<readonly ["email_campaigns", "sms_campaigns", "contacts", "templates", "workflows", "landing_pages", "transactional_emails", "smtp_api", "user_management", "sales_platform", "phone", "conversations", "senders_domains_dedicated_ips", "push_notifications", "companies"]>>;
        readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["create_edit_delete", "send_schedule_suspend", "view", "import", "export", "list_and_attributes", "forms", "activate_deactivate", "activate_deactivate_pause", "settings", "schedule_pause", "all", "logs", "access", "assign", "configure", "create_edit_deals", "delete_deals", "manage_others_deals_tasks", "manage_owned_companies", "manage_others_companies", "reports", "senders_management", "domains_management", "dedicated_ips_management", "send", "smtp", "api_keys", "authorized_ips", "none"]>>>;
    }>>;
}>;
export type User_inviteuser_Response_200 = {
    readonly "invoice_id"?: string;
    readonly "status": string;
};
export declare const User_inviteuser_Response_200: Schema.Struct<{
    readonly invoice_id: Schema.optionalKey<Schema.String>;
    readonly status: Schema.String;
}>;
export type User_EditUserPermission_Response_200 = {
    readonly "credit_notes"?: globalThis.ReadonlyArray<string>;
    readonly "invoice_id"?: string;
    readonly "status": string;
};
export declare const User_EditUserPermission_Response_200: Schema.Struct<{
    readonly credit_notes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly invoice_id: Schema.optionalKey<Schema.String>;
    readonly status: Schema.String;
}>;
export type OrganizationRolesGetResponsesContentApplicationJsonSchemaRolesItems = {
    readonly "id": string;
    readonly "name": string;
    readonly "users_count": number;
    readonly "vertical_access"?: {
        readonly [x: string]: string;
    };
};
export declare const OrganizationRolesGetResponsesContentApplicationJsonSchemaRolesItems: Schema.Struct<{
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly users_count: Schema.Int;
    readonly vertical_access: Schema.optionalKey<Schema.$Record<Schema.String, Schema.String>>;
}>;
export type User_getCustomRoles_Response_200 = {
    readonly "count": number;
    readonly "current_page": number;
    readonly "total_pages": number;
    readonly "roles": globalThis.ReadonlyArray<OrganizationRolesGetResponsesContentApplicationJsonSchemaRolesItems>;
};
export declare const User_getCustomRoles_Response_200: Schema.Struct<{
    readonly count: Schema.Int;
    readonly current_page: Schema.Int;
    readonly total_pages: Schema.Int;
    readonly roles: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly name: Schema.String;
        readonly users_count: Schema.Int;
        readonly vertical_access: Schema.optionalKey<Schema.$Record<Schema.String, Schema.String>>;
    }>>;
}>;
export type OrganizationRolesPostRequestBodyContentApplicationJsonSchemaPrivilegesItems = {
    readonly "feature": string;
    readonly "permissions": globalThis.ReadonlyArray<string>;
};
export declare const OrganizationRolesPostRequestBodyContentApplicationJsonSchemaPrivilegesItems: Schema.Struct<{
    readonly feature: Schema.String;
    readonly permissions: Schema.$Array<Schema.String>;
}>;
export type User_createCustomRole_Response_201 = {
    readonly "id": string;
};
export declare const User_createCustomRole_Response_201: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type OrganizationRolesRoleIdGetResponsesContentApplicationJsonSchemaPrivilegesItems = {
    readonly "feature": string;
    readonly "permissions": globalThis.ReadonlyArray<string>;
};
export declare const OrganizationRolesRoleIdGetResponsesContentApplicationJsonSchemaPrivilegesItems: Schema.Struct<{
    readonly feature: Schema.String;
    readonly permissions: Schema.$Array<Schema.String>;
}>;
export type User_getCustomRole_Response_200 = {
    readonly "id": string;
    readonly "name": string;
    readonly "users_count": number;
    readonly "privileges": globalThis.ReadonlyArray<OrganizationRolesRoleIdGetResponsesContentApplicationJsonSchemaPrivilegesItems>;
};
export declare const User_getCustomRole_Response_200: Schema.Struct<{
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly users_count: Schema.Int;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.String;
        readonly permissions: Schema.$Array<Schema.String>;
    }>>;
}>;
export type OrganizationRolesRoleIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems = {
    readonly "feature": string;
    readonly "permissions": globalThis.ReadonlyArray<string>;
};
export declare const OrganizationRolesRoleIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems: Schema.Struct<{
    readonly feature: Schema.String;
    readonly permissions: Schema.$Array<Schema.String>;
}>;
export type ProcessesGetParametersSort = "asc" | "desc";
export declare const ProcessesGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsName = "IMPORTUSER" | "SEARCH_EXPORT_USERS" | "TRANS-CALC" | "TRANS-GLOBAL-CALC" | "CAMPAIGN_PROCESSING" | "LIST_EXPORT" | "CONTACT_EXPORT";
export declare const ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsName: Schema.Literals<readonly ["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]>;
export type ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsStatus = "queued" | "in_process" | "processing" | "completed" | "failed" | "cancelled";
export declare const ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsStatus: Schema.Literals<readonly ["queued", "in_process", "processing", "completed", "failed", "cancelled"]>;
export type ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfoImport = {
    readonly "invalid_emails"?: string | null;
    readonly "duplicate_contact_id"?: string | null;
    readonly "duplicate_ext_id"?: string | null;
    readonly "duplicate_email_id"?: string | null;
    readonly "duplicate_phone_id"?: string | null;
    readonly "duplicate_whatsapp_id"?: string | null;
    readonly "duplicate_landline_number_id"?: string | null;
};
export declare const ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfoImport: Schema.Struct<{
    readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
}>;
export type ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfo = {
    readonly "import"?: ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfoImport;
};
export declare const ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfo: Schema.Struct<{
    readonly import: Schema.optionalKey<Schema.Struct<{
        readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    }>>;
}>;
export type ProcessesGetResponsesContentApplicationJsonSchemaProcessesItems = {
    readonly "id": number;
    readonly "name": ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsName;
    readonly "status": ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsStatus;
    readonly "info"?: ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfo;
    readonly "export_url"?: string;
};
export declare const ProcessesGetResponsesContentApplicationJsonSchemaProcessesItems: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.Literals<readonly ["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]>;
    readonly status: Schema.Literals<readonly ["queued", "in_process", "processing", "completed", "failed", "cancelled"]>;
    readonly info: Schema.optionalKey<Schema.Struct<{
        readonly import: Schema.optionalKey<Schema.Struct<{
            readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        }>>;
    }>>;
    readonly export_url: Schema.optionalKey<Schema.String>;
}>;
export type Process_getProcesses_Response_200 = {
    readonly "count": number;
    readonly "processes": globalThis.ReadonlyArray<ProcessesGetResponsesContentApplicationJsonSchemaProcessesItems>;
};
export declare const Process_getProcesses_Response_200: Schema.Struct<{
    readonly count: Schema.Number;
    readonly processes: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.Literals<readonly ["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]>;
        readonly status: Schema.Literals<readonly ["queued", "in_process", "processing", "completed", "failed", "cancelled"]>;
        readonly info: Schema.optionalKey<Schema.Struct<{
            readonly import: Schema.optionalKey<Schema.Struct<{
                readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            }>>;
        }>>;
        readonly export_url: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type ProcessesProcessIdGetResponsesContentApplicationJsonSchemaName = "IMPORTUSER" | "SEARCH_EXPORT_USERS" | "TRANS-CALC" | "TRANS-GLOBAL-CALC" | "CAMPAIGN_PROCESSING" | "LIST_EXPORT" | "CONTACT_EXPORT";
export declare const ProcessesProcessIdGetResponsesContentApplicationJsonSchemaName: Schema.Literals<readonly ["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]>;
export type ProcessesProcessIdGetResponsesContentApplicationJsonSchemaStatus = "queued" | "in_process" | "processing" | "completed" | "failed" | "cancelled";
export declare const ProcessesProcessIdGetResponsesContentApplicationJsonSchemaStatus: Schema.Literals<readonly ["queued", "in_process", "processing", "completed", "failed", "cancelled"]>;
export type ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfoImport = {
    readonly "invalid_emails"?: string | null;
    readonly "duplicate_contact_id"?: string | null;
    readonly "duplicate_ext_id"?: string | null;
    readonly "duplicate_email_id"?: string | null;
    readonly "duplicate_phone_id"?: string | null;
    readonly "duplicate_whatsapp_id"?: string | null;
    readonly "duplicate_landline_number_id"?: string | null;
};
export declare const ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfoImport: Schema.Struct<{
    readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
}>;
export type ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfo = {
    readonly "import"?: ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfoImport;
};
export declare const ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfo: Schema.Struct<{
    readonly import: Schema.optionalKey<Schema.Struct<{
        readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    }>>;
}>;
export type Process_getProcess_Response_200 = {
    readonly "id": number;
    readonly "name": ProcessesProcessIdGetResponsesContentApplicationJsonSchemaName;
    readonly "status": ProcessesProcessIdGetResponsesContentApplicationJsonSchemaStatus;
    readonly "info"?: ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfo;
    readonly "export_url"?: string;
};
export declare const Process_getProcess_Response_200: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.Literals<readonly ["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]>;
    readonly status: Schema.Literals<readonly ["queued", "in_process", "processing", "completed", "failed", "cancelled"]>;
    readonly info: Schema.optionalKey<Schema.Struct<{
        readonly import: Schema.optionalKey<Schema.Struct<{
            readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        }>>;
    }>>;
    readonly export_url: Schema.optionalKey<Schema.String>;
}>;
export type FeedsGetParametersSort = "asc" | "desc";
export declare const FeedsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type FeedsGetParametersAuthType = "basic" | "token" | "noAuth";
export declare const FeedsGetParametersAuthType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
export type FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsAuthType = "basic" | "token" | "noAuth";
export declare const FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsAuthType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
export type FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsHeadersItems = {
    readonly "name": string;
    readonly "value": string;
};
export declare const FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsHeadersItems: Schema.Struct<{
    readonly name: Schema.String;
    readonly value: Schema.String;
}>;
export type FeedsGetResponsesContentApplicationJsonSchemaFeedsItems = {
    readonly "id": string;
    readonly "name": string;
    readonly "url": string;
    readonly "authType": FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsAuthType;
    readonly "username"?: string;
    readonly "password"?: string;
    readonly "token"?: string;
    readonly "maxRetries": number;
    readonly "cache": boolean;
    readonly "headers"?: globalThis.ReadonlyArray<FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsHeadersItems> | null;
    readonly "createdAt": string;
    readonly "modifiedAt": string;
};
export declare const FeedsGetResponsesContentApplicationJsonSchemaFeedsItems: Schema.Struct<{
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly url: Schema.String;
    readonly authType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
    readonly username: Schema.optionalKey<Schema.String>;
    readonly password: Schema.optionalKey<Schema.String>;
    readonly token: Schema.optionalKey<Schema.String>;
    readonly maxRetries: Schema.Int;
    readonly cache: Schema.Boolean;
    readonly headers: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly value: Schema.String;
    }>>, Schema.Null]>>;
    readonly createdAt: Schema.String;
    readonly modifiedAt: Schema.String;
}>;
export type External_Feeds_getAllExternalFeeds_Response_200 = {
    readonly "count": number;
    readonly "feeds": globalThis.ReadonlyArray<FeedsGetResponsesContentApplicationJsonSchemaFeedsItems>;
};
export declare const External_Feeds_getAllExternalFeeds_Response_200: Schema.Struct<{
    readonly count: Schema.Int;
    readonly feeds: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly name: Schema.String;
        readonly url: Schema.String;
        readonly authType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
        readonly username: Schema.optionalKey<Schema.String>;
        readonly password: Schema.optionalKey<Schema.String>;
        readonly token: Schema.optionalKey<Schema.String>;
        readonly maxRetries: Schema.Int;
        readonly cache: Schema.Boolean;
        readonly headers: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
            readonly name: Schema.String;
            readonly value: Schema.String;
        }>>, Schema.Null]>>;
        readonly createdAt: Schema.String;
        readonly modifiedAt: Schema.String;
    }>>;
}>;
export type FeedsPostRequestBodyContentApplicationJsonSchemaAuthType = "basic" | "token" | "noAuth";
export declare const FeedsPostRequestBodyContentApplicationJsonSchemaAuthType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
export type FeedsPostRequestBodyContentApplicationJsonSchemaHeadersItems = {
    readonly "name": string;
    readonly "value": string;
};
export declare const FeedsPostRequestBodyContentApplicationJsonSchemaHeadersItems: Schema.Struct<{
    readonly name: Schema.String;
    readonly value: Schema.String;
}>;
export type External_Feeds_createExternalFeed_Response_201 = {
    readonly "id": string;
};
export declare const External_Feeds_createExternalFeed_Response_201: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type FeedsUuidGetResponsesContentApplicationJsonSchemaAuthType = "basic" | "token" | "noAuth";
export declare const FeedsUuidGetResponsesContentApplicationJsonSchemaAuthType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
export type FeedsUuidGetResponsesContentApplicationJsonSchemaHeadersItems = {
    readonly "name": string;
    readonly "value": string;
};
export declare const FeedsUuidGetResponsesContentApplicationJsonSchemaHeadersItems: Schema.Struct<{
    readonly name: Schema.String;
    readonly value: Schema.String;
}>;
export type External_Feeds_getExternalFeedByUUID_Response_200 = {
    readonly "id": string;
    readonly "name": string;
    readonly "url": string;
    readonly "authType": FeedsUuidGetResponsesContentApplicationJsonSchemaAuthType;
    readonly "username"?: string | null;
    readonly "password"?: string | null;
    readonly "token"?: string | null;
    readonly "headers"?: globalThis.ReadonlyArray<FeedsUuidGetResponsesContentApplicationJsonSchemaHeadersItems> | null;
    readonly "maxRetries": number;
    readonly "cache": boolean;
    readonly "createdAt": string;
    readonly "modifiedAt": string;
};
export declare const External_Feeds_getExternalFeedByUUID_Response_200: Schema.Struct<{
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly url: Schema.String;
    readonly authType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
    readonly username: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly password: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly token: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly headers: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly value: Schema.String;
    }>>, Schema.Null]>>;
    readonly maxRetries: Schema.Int;
    readonly cache: Schema.Boolean;
    readonly createdAt: Schema.String;
    readonly modifiedAt: Schema.String;
}>;
export type FeedsUuidPutRequestBodyContentApplicationJsonSchemaAuthType = "basic" | "token" | "noAuth";
export declare const FeedsUuidPutRequestBodyContentApplicationJsonSchemaAuthType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
export type FeedsUuidPutRequestBodyContentApplicationJsonSchemaHeadersItems = {
    readonly "name": string;
    readonly "value": string;
};
export declare const FeedsUuidPutRequestBodyContentApplicationJsonSchemaHeadersItems: Schema.Struct<{
    readonly name: Schema.String;
    readonly value: Schema.String;
}>;
export type SendersGetSendersQuery = {
    readonly "ip"?: string;
    readonly "domain"?: string;
};
export declare const SendersGetSendersQuery: Schema.Struct<{
    readonly ip: Schema.optionalKey<Schema.String>;
    readonly domain: Schema.optionalKey<Schema.String>;
}>;
export type SendersGetSenders200 = Senders_getSenders_Response_200;
export declare const SendersGetSenders200: Schema.Struct<{
    readonly senders: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly active: Schema.Boolean;
        readonly email: Schema.String;
        readonly id: Schema.Number;
        readonly ips: Schema.$Array<Schema.Struct<{
            readonly domain: Schema.String;
            readonly ip: Schema.String;
            readonly weight: Schema.Number;
        }>>;
        readonly name: Schema.String;
    }>>>;
}>;
export type SendersCreateSenderRequestJson = {
    readonly "email": string;
    readonly "ips"?: globalThis.ReadonlyArray<SendersPostRequestBodyContentApplicationJsonSchemaIpsItems>;
    readonly "name": string;
};
export declare const SendersCreateSenderRequestJson: Schema.Struct<{
    readonly email: Schema.String;
    readonly ips: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly domain: Schema.String;
        readonly ip: Schema.String;
        readonly weight: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly name: Schema.String;
}>;
export type SendersCreateSender201 = Senders_createSender_Response_201;
export declare const SendersCreateSender201: Schema.Struct<{
    readonly dkimError: Schema.optionalKey<Schema.Boolean>;
    readonly id: Schema.Number;
    readonly spfError: Schema.optionalKey<Schema.Boolean>;
}>;
export type SendersUpdateSenderPathParams = {
    readonly "senderId": number;
};
export declare const SendersUpdateSenderPathParams: Schema.Struct<{
    readonly senderId: Schema.Number;
}>;
export type SendersUpdateSenderRequestJson = {
    readonly "email"?: string;
    readonly "ips"?: globalThis.ReadonlyArray<SendersSenderIdPutRequestBodyContentApplicationJsonSchemaIpsItems>;
    readonly "name"?: string;
};
export declare const SendersUpdateSenderRequestJson: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly ips: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly domain: Schema.String;
        readonly ip: Schema.String;
        readonly weight: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type SendersUpdateSender204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SendersUpdateSender204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SendersDeleteSenderPathParams = {
    readonly "senderId": number;
};
export declare const SendersDeleteSenderPathParams: Schema.Struct<{
    readonly senderId: Schema.Number;
}>;
export type SendersDeleteSender204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SendersDeleteSender204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SendersValidateSenderByOTPPathParams = {
    readonly "senderId": number;
};
export declare const SendersValidateSenderByOTPPathParams: Schema.Struct<{
    readonly senderId: Schema.Number;
}>;
export type SendersValidateSenderByOTPRequestJson = {
    readonly "otp": number;
};
export declare const SendersValidateSenderByOTPRequestJson: Schema.Struct<{
    readonly otp: Schema.Int;
}>;
export type SendersValidateSenderByOTP204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SendersValidateSenderByOTP204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SendersGetIps200 = Senders_getIps_Response_200;
export declare const SendersGetIps200: Schema.Struct<{
    readonly ips: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly active: Schema.Boolean;
        readonly domain: Schema.String;
        readonly ip: Schema.String;
    }>>;
}>;
export type SendersGetIpsFromSenderPathParams = {
    readonly "senderId": number;
};
export declare const SendersGetIpsFromSenderPathParams: Schema.Struct<{
    readonly senderId: Schema.Number;
}>;
export type SendersGetIpsFromSender200 = Senders_getIpsFromSender_Response_200;
export declare const SendersGetIpsFromSender200: Schema.Struct<{
    readonly ips: Schema.$Array<Schema.Struct<{
        readonly domain: Schema.String;
        readonly id: Schema.Number;
        readonly ip: Schema.String;
        readonly weight: Schema.Number;
    }>>;
}>;
export type DomainsGetDomains200 = Domains_getDomains_Response_200;
export declare const DomainsGetDomains200: Schema.Struct<{
    readonly domains: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly domain_name: Schema.String;
        readonly authenticated: Schema.Boolean;
        readonly verified: Schema.Boolean;
        readonly ip: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly provider: Schema.String;
        readonly creator: Schema.Struct<{
            readonly id: Schema.String;
            readonly email: Schema.String;
            readonly creationDate: Schema.String;
        }>;
    }>>;
    readonly count: Schema.Int;
    readonly current_page: Schema.Int;
    readonly total_pages: Schema.Int;
}>;
export type DomainsCreateDomainRequestJson = {
    readonly "name": string;
};
export declare const DomainsCreateDomainRequestJson: Schema.Struct<{
    readonly name: Schema.String;
}>;
export type DomainsCreateDomain200 = Domains_createDomain_Response_200;
export declare const DomainsCreateDomain200: Schema.Struct<{
    readonly id: Schema.Number;
    readonly domain_name: Schema.String;
    readonly domain_provider: Schema.optionalKey<Schema.String>;
    readonly message: Schema.String;
    readonly dns_records: Schema.optionalKey<Schema.Struct<{
        readonly brevo_code: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dkim_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dmarc_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
    }>>;
}>;
export type DomainsGetDomainConfigurationPathParams = {
    readonly "domainName": string;
};
export declare const DomainsGetDomainConfigurationPathParams: Schema.Struct<{
    readonly domainName: Schema.String;
}>;
export type DomainsGetDomainConfiguration200 = Domains_getDomainConfiguration_Response_200;
export declare const DomainsGetDomainConfiguration200: Schema.Struct<{
    readonly domain: Schema.String;
    readonly verified: Schema.Boolean;
    readonly authenticated: Schema.Boolean;
    readonly dns_records: Schema.Struct<{
        readonly brevo_code: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dkim_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dmarc_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
    }>;
}>;
export type DomainsDeleteDomainPathParams = {
    readonly "domainName": string;
};
export declare const DomainsDeleteDomainPathParams: Schema.Struct<{
    readonly domainName: Schema.String;
}>;
export type DomainsDeleteDomain200 = Domains_deleteDomain_Response_200;
export declare const DomainsDeleteDomain200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type DomainsAuthenticateDomainPathParams = {
    readonly "domainName": string;
};
export declare const DomainsAuthenticateDomainPathParams: Schema.Struct<{
    readonly domainName: Schema.String;
}>;
export type DomainsAuthenticateDomain200 = Domains_authenticateDomain_Response_200;
export declare const DomainsAuthenticateDomain200: Schema.Struct<{
    readonly domain_name: Schema.String;
    readonly message: Schema.String;
}>;
export type WebhooksGetWebhooksQuery = {
    readonly "type"?: WebhooksGetParametersType;
    readonly "sort"?: WebhooksGetParametersSort;
};
export declare const WebhooksGetWebhooksQuery: Schema.Struct<{
    readonly type: Schema.optionalKey<Schema.suspend<Schema.Codec<WebhooksGetParametersType, WebhooksGetParametersType, never, never>>>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<WebhooksGetParametersSort, WebhooksGetParametersSort, never, never>>>;
}>;
export type WebhooksGetWebhooks200 = Webhooks_getWebhooks_Response_200;
export declare const WebhooksGetWebhooks200: Schema.Struct<{
    readonly webhooks: Schema.$Array<Schema.Struct<{
        readonly auth: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly batched: Schema.optionalKey<Schema.Boolean>;
        readonly createdAt: Schema.String;
        readonly description: Schema.String;
        readonly events: Schema.$Array<Schema.String>;
        readonly headers: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
        readonly id: Schema.Number;
        readonly modifiedAt: Schema.String;
        readonly type: Schema.Literals<readonly ["marketing", "transactional", "inbound"]>;
        readonly domain: Schema.optionalKey<Schema.String>;
        readonly url: Schema.String;
    }>>;
}>;
export type WebhooksCreateWebhookRequestJson = {
    readonly "auth"?: WebhooksPostRequestBodyContentApplicationJsonSchemaAuth;
    readonly "batched"?: boolean;
    readonly "channel"?: WebhooksPostRequestBodyContentApplicationJsonSchemaChannel;
    readonly "description"?: string;
    readonly "domain"?: string;
    readonly "events"?: globalThis.ReadonlyArray<WebhooksPostRequestBodyContentApplicationJsonSchemaEventsItems>;
    readonly "headers"?: globalThis.ReadonlyArray<WebhooksPostRequestBodyContentApplicationJsonSchemaHeadersItems>;
    readonly "type"?: WebhooksPostRequestBodyContentApplicationJsonSchemaType;
    readonly "url": string;
};
export declare const WebhooksCreateWebhookRequestJson: Schema.Struct<{
    readonly auth: Schema.optionalKey<Schema.Struct<{
        readonly token: Schema.optionalKey<Schema.String>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>;
    readonly batched: Schema.optionalKey<Schema.Boolean>;
    readonly channel: Schema.optionalKey<Schema.suspend<Schema.Codec<WebhooksPostRequestBodyContentApplicationJsonSchemaChannel, WebhooksPostRequestBodyContentApplicationJsonSchemaChannel, never, never>>>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["sent", "hardBounce", "softBounce", "blocked", "spam", "delivered", "request", "click", "invalid", "deferred", "opened", "uniqueOpened", "unsubscribed", "listAddition", "contactUpdated", "contactDeleted", "inboundEmailProcessed", "reply"]>>>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.suspend<Schema.Codec<WebhooksPostRequestBodyContentApplicationJsonSchemaType, WebhooksPostRequestBodyContentApplicationJsonSchemaType, never, never>>>;
    readonly url: Schema.String;
}>;
export type WebhooksCreateWebhook201 = Webhooks_createWebhook_Response_201;
export declare const WebhooksCreateWebhook201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type WebhooksGetWebhookPathParams = {
    readonly "webhookId": number;
};
export declare const WebhooksGetWebhookPathParams: Schema.Struct<{
    readonly webhookId: Schema.Number;
}>;
export type WebhooksGetWebhook200 = GetWebhook;
export declare const WebhooksGetWebhook200: Schema.Struct<{
    readonly auth: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly batched: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.String;
    readonly description: Schema.String;
    readonly events: Schema.$Array<Schema.String>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
    readonly id: Schema.Number;
    readonly modifiedAt: Schema.String;
    readonly type: Schema.Literals<readonly ["marketing", "transactional", "inbound"]>;
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly url: Schema.String;
}>;
export type WebhooksUpdateWebhookPathParams = {
    readonly "webhookId": number;
};
export declare const WebhooksUpdateWebhookPathParams: Schema.Struct<{
    readonly webhookId: Schema.Number;
}>;
export type WebhooksUpdateWebhookRequestJson = {
    readonly "auth"?: WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaAuth;
    readonly "batched"?: boolean;
    readonly "description"?: string;
    readonly "domain"?: string;
    readonly "events"?: globalThis.ReadonlyArray<WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaEventsItems>;
    readonly "headers"?: globalThis.ReadonlyArray<WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaHeadersItems>;
    readonly "url"?: string;
};
export declare const WebhooksUpdateWebhookRequestJson: Schema.Struct<{
    readonly auth: Schema.optionalKey<Schema.Struct<{
        readonly token: Schema.optionalKey<Schema.String>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>;
    readonly batched: Schema.optionalKey<Schema.Boolean>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["sent", "hardBounce", "softBounce", "blocked", "spam", "delivered", "request", "click", "invalid", "deferred", "opened", "uniqueOpened", "unsubscribed", "listAddition", "contactUpdated", "contactDeleted", "inboundEmailProcessed", "reply"]>>>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type WebhooksUpdateWebhook204 = {
    readonly [x: string]: Schema.Json;
};
export declare const WebhooksUpdateWebhook204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type WebhooksDeleteWebhookPathParams = {
    readonly "webhookId": number;
};
export declare const WebhooksDeleteWebhookPathParams: Schema.Struct<{
    readonly webhookId: Schema.Number;
}>;
export type WebhooksDeleteWebhook204 = {
    readonly [x: string]: Schema.Json;
};
export declare const WebhooksDeleteWebhook204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type WebhooksExportWebhooksHistoryRequestJson = Webhooks_exportWebhooksHistory_Request;
export declare const WebhooksExportWebhooksHistoryRequestJson: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type WebhooksExportWebhooksHistory202 = Webhooks_exportWebhooksHistory_Response_202;
export declare const WebhooksExportWebhooksHistory202: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type AccountGetAccount200 = Account_getAccount_Response_200;
export declare const AccountGetAccount200: Schema.Struct<{
    readonly organization_id: Schema.String;
    readonly user_id: Schema.Int;
    readonly enterprise: Schema.Boolean;
    readonly companyName: Schema.String;
    readonly email: Schema.String;
    readonly firstName: Schema.String;
    readonly lastName: Schema.String;
    readonly address: Schema.optionalKey<Schema.Struct<{
        readonly city: Schema.String;
        readonly country: Schema.String;
        readonly street: Schema.String;
        readonly zipCode: Schema.String;
    }>>;
    readonly marketingAutomation: Schema.optionalKey<Schema.Struct<{
        readonly enabled: Schema.Boolean;
        readonly key: Schema.optionalKey<Schema.String>;
    }>>;
    readonly plan: Schema.$Array<Schema.Struct<{
        readonly credits: Schema.String;
        readonly creditsType: Schema.Literal<"sendLimit">;
        readonly endDate: Schema.optionalKey<Schema.String>;
        readonly startDate: Schema.optionalKey<Schema.String>;
        readonly type: Schema.Literals<readonly ["payAsYouGo", "free", "subscription", "sms"]>;
    }>>;
    readonly planVerticals: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly planCategory: Schema.Literals<readonly ["Marketing", "Chat", "CRM"]>;
        readonly planType: Schema.String;
        readonly name: Schema.String;
        readonly status: Schema.Literals<readonly ["active", "inactive"]>;
        readonly startDate: Schema.optionalKey<Schema.String>;
        readonly endDate: Schema.optionalKey<Schema.String>;
        readonly users: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly purchasedSeats: Schema.String;
            readonly usedSeats: Schema.String;
        }>, Schema.Null]>>;
        readonly credits: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly relay: Schema.Struct<{
        readonly data: Schema.Struct<{
            readonly port: Schema.Int;
            readonly relay: Schema.String;
            readonly userName: Schema.String;
        }>;
        readonly enabled: Schema.Boolean;
    }>;
}>;
export type AccountGetAccountActivityQuery = {
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "email"?: string;
    readonly "limit"?: number;
    readonly "offset"?: number;
};
export declare const AccountGetAccountActivityQuery: Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>;
export type AccountGetAccountActivity200 = Account_getAccountActivity_Response_200;
export declare const AccountGetAccountActivity200: Schema.Struct<{
    readonly logs: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly action: Schema.String;
        readonly date: Schema.String;
        readonly user_agent: Schema.String;
        readonly user_email: Schema.String;
        readonly user_ip: Schema.String;
    }>>>;
}>;
export type MasterAccountGetTheListOfAllTheSubAccountsOfTheMasterAccountQuery = {
    readonly "offset": number;
    readonly "limit": number;
};
export declare const MasterAccountGetTheListOfAllTheSubAccountsOfTheMasterAccountQuery: Schema.Struct<{
    readonly offset: Schema.Int;
    readonly limit: Schema.Int;
}>;
export type MasterAccountGetTheListOfAllTheSubAccountsOfTheMasterAccount200 = Master_account_getTheListOfAllTheSubAccountsOfTheMasterAccount_Response_200;
export declare const MasterAccountGetTheListOfAllTheSubAccountsOfTheMasterAccount200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly subAccounts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly active: Schema.Boolean;
        readonly companyName: Schema.String;
        readonly createdAt: Schema.Number;
        readonly groups: Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>;
        readonly id: Schema.Number;
    }>>>;
}>;
export type MasterAccountCreateANewSubAccountUnderAMasterAccountRequestJson = {
    readonly "companyName": string;
    readonly "email": string;
    readonly "groupIds"?: globalThis.ReadonlyArray<string>;
    readonly "language"?: CorporateSubAccountPostRequestBodyContentApplicationJsonSchemaLanguage;
    readonly "timezone"?: string;
};
export declare const MasterAccountCreateANewSubAccountUnderAMasterAccountRequestJson: Schema.Struct<{
    readonly companyName: Schema.String;
    readonly email: Schema.String;
    readonly groupIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly language: Schema.optionalKey<Schema.Literals<readonly ["en", "fr", "it", "es", "pt", "de"]>>;
    readonly timezone: Schema.optionalKey<Schema.String>;
}>;
export type MasterAccountCreateANewSubAccountUnderAMasterAccount201 = Master_account_createANewSubAccountUnderAMasterAccount_Response_201;
export declare const MasterAccountCreateANewSubAccountUnderAMasterAccount201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type MasterAccountGetSubAccountDetailsPathParams = {
    readonly "id": number;
};
export declare const MasterAccountGetSubAccountDetailsPathParams: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type MasterAccountGetSubAccountDetails200 = Master_account_getSubAccountDetails_Response_200;
export declare const MasterAccountGetSubAccountDetails200: Schema.Struct<{
    readonly companyName: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly groups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly planInfo: Schema.optionalKey<Schema.Struct<{
        readonly credits: Schema.optionalKey<Schema.Struct<{
            readonly emails: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly externalFeeds: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly sms: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly whatsapp: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly wpSubscribers: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
        }>>;
        readonly features: Schema.optionalKey<Schema.Struct<{
            readonly inbox: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly landingPage: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly salesUsers: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly users: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
        }>>;
        readonly planType: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type MasterAccountDeleteASubAccountPathParams = {
    readonly "id": number;
};
export declare const MasterAccountDeleteASubAccountPathParams: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type MasterAccountDeleteASubAccount204 = {
    readonly [x: string]: Schema.Json;
};
export declare const MasterAccountDeleteASubAccount204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountUpdateSubAccountPlanPathParams = {
    readonly "id": number;
};
export declare const MasterAccountUpdateSubAccountPlanPathParams: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type MasterAccountUpdateSubAccountPlanRequestJson = {
    readonly "credits"?: CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaCredits;
    readonly "features"?: CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaFeatures;
};
export declare const MasterAccountUpdateSubAccountPlanRequestJson: Schema.Struct<{
    readonly credits: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.Number>;
        readonly externalFeeds: Schema.optionalKey<Schema.Number>;
        readonly sms: Schema.optionalKey<Schema.String>;
        readonly whatsapp: Schema.optionalKey<Schema.String>;
        readonly wpSubscribers: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly features: Schema.optionalKey<Schema.Struct<{
        readonly inbox: Schema.optionalKey<Schema.Number>;
        readonly landingPage: Schema.optionalKey<Schema.Number>;
        readonly salesUsers: Schema.optionalKey<Schema.Number>;
        readonly users: Schema.optionalKey<Schema.Number>;
    }>>;
}>;
export type MasterAccountUpdateSubAccountPlan204 = {
    readonly [x: string]: Schema.Json;
};
export declare const MasterAccountUpdateSubAccountPlan204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountUpdateSubAccountsPlanRequestJson = {
    readonly "credits"?: CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaCredits;
    readonly "features"?: CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaFeatures;
    readonly "subAccountIds"?: globalThis.ReadonlyArray<number>;
};
export declare const MasterAccountUpdateSubAccountsPlanRequestJson: Schema.Struct<{
    readonly credits: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.Number>;
        readonly externalFeeds: Schema.optionalKey<Schema.Number>;
        readonly sms: Schema.optionalKey<Schema.String>;
        readonly whatsapp: Schema.optionalKey<Schema.String>;
        readonly wpSubscribers: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly features: Schema.optionalKey<Schema.Struct<{
        readonly landingPage: Schema.optionalKey<Schema.Number>;
        readonly salesUsers: Schema.optionalKey<Schema.Number>;
        readonly users: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly subAccountIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type MasterAccountUpdateSubAccountsPlan202 = Master_account_updateSubAccountsPlan_Response_202;
export declare const MasterAccountUpdateSubAccountsPlan202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountGenerateSsoTokenToAccessAdminAccountRequestJson = {
    readonly "email": string;
};
export declare const MasterAccountGenerateSsoTokenToAccessAdminAccountRequestJson: Schema.Struct<{
    readonly email: Schema.String;
}>;
export type MasterAccountGenerateSsoTokenToAccessAdminAccount200 = GetSsoToken;
export declare const MasterAccountGenerateSsoTokenToAccessAdminAccount200: Schema.Struct<{
    readonly token: Schema.String;
}>;
export type MasterAccountGenerateSsoTokenToAccessSubAccountRequestJson = {
    readonly "email"?: string;
    readonly "id": number;
    readonly "target"?: CorporateSubAccountSsoTokenPostRequestBodyContentApplicationJsonSchemaTarget;
    readonly "url"?: string;
};
export declare const MasterAccountGenerateSsoTokenToAccessSubAccountRequestJson: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.Number;
    readonly target: Schema.optionalKey<Schema.Literals<readonly ["automation", "email_campaign", "contacts", "landing_pages", "email_transactional", "senders", "sms_campaign", "sms_transactional"]>>;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type MasterAccountGenerateSsoTokenToAccessSubAccount200 = GetSsoToken;
export declare const MasterAccountGenerateSsoTokenToAccessSubAccount200: Schema.Struct<{
    readonly token: Schema.String;
}>;
export type MasterAccountGetTheDetailsOfRequestedMasterAccount200 = Master_account_getTheDetailsOfRequestedMasterAccount_Response_200;
export declare const MasterAccountGetTheDetailsOfRequestedMasterAccount200: Schema.Struct<{
    readonly billingInfo: Schema.optionalKey<Schema.Struct<{
        readonly address: Schema.optionalKey<Schema.Struct<{
            readonly countryCode: Schema.optionalKey<Schema.String>;
            readonly locality: Schema.optionalKey<Schema.String>;
            readonly postalCode: Schema.optionalKey<Schema.String>;
            readonly stateCode: Schema.optionalKey<Schema.String>;
            readonly streetAddress: Schema.optionalKey<Schema.String>;
        }>>;
        readonly companyName: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.Struct<{
            readonly familyName: Schema.optionalKey<Schema.String>;
            readonly givenName: Schema.optionalKey<Schema.String>;
        }>>;
    }>>;
    readonly companyName: Schema.optionalKey<Schema.String>;
    readonly currencyCode: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly planInfo: Schema.optionalKey<Schema.Struct<{
        readonly currencyCode: Schema.optionalKey<Schema.String>;
        readonly features: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly name: Schema.optionalKey<Schema.String>;
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly quantityWithOverages: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
            readonly unitValue: Schema.optionalKey<Schema.String>;
            readonly used: Schema.optionalKey<Schema.Number>;
            readonly usedOverages: Schema.optionalKey<Schema.Number>;
        }>>>;
        readonly nextBillingAt: Schema.optionalKey<Schema.Number>;
        readonly planPeriod: Schema.optionalKey<Schema.Literals<readonly ["month", "year"]>>;
        readonly price: Schema.optionalKey<Schema.Number>;
        readonly subAccounts: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly timezone: Schema.optionalKey<Schema.String>;
}>;
export type MasterAccountCreateAnApiKeyForASubAccountRequestJson = {
    readonly "id": number;
    readonly "name": string;
};
export declare const MasterAccountCreateAnApiKeyForASubAccountRequestJson: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
}>;
export type MasterAccountCreateAnApiKeyForASubAccount201 = Master_account_createAnApiKeyForASubAccount_Response_201;
export declare const MasterAccountCreateAnApiKeyForASubAccount201: Schema.Struct<{
    readonly key: Schema.String;
    readonly status: Schema.String;
}>;
export type MasterAccountListSubAccountApiKeysPathParams = {
    readonly "subAccountId": number;
};
export declare const MasterAccountListSubAccountApiKeysPathParams: Schema.Struct<{
    readonly subAccountId: Schema.Number;
}>;
export type MasterAccountListSubAccountApiKeys200 = CorporateSubAccountApiKeyList;
export declare const MasterAccountListSubAccountApiKeys200: Schema.Struct<{
    readonly keys: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly identifier: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly status: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly is_mcp: Schema.optionalKey<Schema.Boolean>;
        readonly mcp_key: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly created_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly updated_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly last_used_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly access_mode: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["full", "restricted"]>, Schema.Null]>>;
        readonly privileges: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
            readonly resource: Schema.optionalKey<Schema.String>;
            readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
        }>>, Schema.Null]>>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Int>;
}>;
export type MasterAccountCreateSubAccountApiKeyPathParams = {
    readonly "subAccountId": number;
};
export declare const MasterAccountCreateSubAccountApiKeyPathParams: Schema.Struct<{
    readonly subAccountId: Schema.Number;
}>;
export type MasterAccountCreateSubAccountApiKeyRequestJson = {
    readonly "name": string;
    readonly "expiry_at"?: string | null;
    readonly "access_mode"?: CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaAccessMode;
    readonly "privileges"?: globalThis.ReadonlyArray<CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItems>;
};
export declare const MasterAccountCreateSubAccountApiKeyRequestJson: Schema.Struct<{
    readonly name: Schema.String;
    readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly access_mode: Schema.optionalKey<Schema.Literals<readonly ["full", "restricted"]>>;
    readonly privileges: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>>;
}>;
export type MasterAccountCreateSubAccountApiKey200 = CorporateSubAccountApiKey;
export declare const MasterAccountCreateSubAccountApiKey200: Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly identifier: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly is_mcp: Schema.optionalKey<Schema.Boolean>;
    readonly mcp_key: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly created_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly updated_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly last_used_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly access_mode: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["full", "restricted"]>, Schema.Null]>>;
    readonly privileges: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>, Schema.Null]>>;
}>;
export type MasterAccountGetSubAccountApiKeyPathParams = {
    readonly "subAccountId": number;
    readonly "keyId": string;
};
export declare const MasterAccountGetSubAccountApiKeyPathParams: Schema.Struct<{
    readonly subAccountId: Schema.Number;
    readonly keyId: Schema.String;
}>;
export type MasterAccountGetSubAccountApiKey200 = CorporateSubAccountApiKey;
export declare const MasterAccountGetSubAccountApiKey200: Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly identifier: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly is_mcp: Schema.optionalKey<Schema.Boolean>;
    readonly mcp_key: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly created_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly updated_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly last_used_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly access_mode: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["full", "restricted"]>, Schema.Null]>>;
    readonly privileges: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>, Schema.Null]>>;
}>;
export type MasterAccountUpdateSubAccountApiKeyPathParams = {
    readonly "subAccountId": number;
    readonly "keyId": string;
};
export declare const MasterAccountUpdateSubAccountApiKeyPathParams: Schema.Struct<{
    readonly subAccountId: Schema.Number;
    readonly keyId: Schema.String;
}>;
export type MasterAccountUpdateSubAccountApiKeyRequestJson = {
    readonly "name"?: string;
    readonly "expiry_at"?: string;
    readonly "access_mode"?: CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaAccessMode;
    readonly "privileges"?: globalThis.ReadonlyArray<CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems>;
    readonly "status"?: CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaStatus;
};
export declare const MasterAccountUpdateSubAccountApiKeyRequestJson: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly expiry_at: Schema.optionalKey<Schema.String>;
    readonly access_mode: Schema.optionalKey<Schema.Literals<readonly ["full", "restricted"]>>;
    readonly privileges: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["active", "inactive"]>>;
}>;
export type MasterAccountUpdateSubAccountApiKey200 = CorporateSubAccountApiKey;
export declare const MasterAccountUpdateSubAccountApiKey200: Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly identifier: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly is_mcp: Schema.optionalKey<Schema.Boolean>;
    readonly mcp_key: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly created_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly updated_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly last_used_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly access_mode: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["full", "restricted"]>, Schema.Null]>>;
    readonly privileges: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>, Schema.Null]>>;
}>;
export type MasterAccountDeleteSubAccountApiKeyPathParams = {
    readonly "subAccountId": number;
    readonly "keyId": string;
};
export declare const MasterAccountDeleteSubAccountApiKeyPathParams: Schema.Struct<{
    readonly subAccountId: Schema.Number;
    readonly keyId: Schema.String;
}>;
export type MasterAccountDeleteSubAccountApiKey200 = Master_account_deleteSubAccountApiKey_Response_200;
export declare const MasterAccountDeleteSubAccountApiKey200: Schema.Struct<{
    readonly status: Schema.optionalKey<Schema.String>;
}>;
export type MasterAccountEnableDisableSubAccountApplicationSPathParams = {
    readonly "id": number;
};
export declare const MasterAccountEnableDisableSubAccountApplicationSPathParams: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type MasterAccountEnableDisableSubAccountApplicationSRequestJson = {
    readonly "analytics"?: boolean;
    readonly "automation"?: boolean;
    readonly "conversations"?: boolean;
    readonly "crm"?: boolean;
    readonly "email-campaigns"?: boolean;
    readonly "facebook-ads"?: boolean;
    readonly "inbox"?: boolean;
    readonly "landing-pages"?: boolean;
    readonly "meetings"?: boolean;
    readonly "sms-campaigns"?: boolean;
    readonly "transactional-emails"?: boolean;
    readonly "transactional-sms"?: boolean;
    readonly "web-push"?: boolean;
    readonly "whatsapp"?: boolean;
};
export declare const MasterAccountEnableDisableSubAccountApplicationSRequestJson: Schema.Struct<{
    readonly analytics: Schema.optionalKey<Schema.Boolean>;
    readonly automation: Schema.optionalKey<Schema.Boolean>;
    readonly conversations: Schema.optionalKey<Schema.Boolean>;
    readonly crm: Schema.optionalKey<Schema.Boolean>;
    readonly "email-campaigns": Schema.optionalKey<Schema.Boolean>;
    readonly "facebook-ads": Schema.optionalKey<Schema.Boolean>;
    readonly inbox: Schema.optionalKey<Schema.Boolean>;
    readonly "landing-pages": Schema.optionalKey<Schema.Boolean>;
    readonly meetings: Schema.optionalKey<Schema.Boolean>;
    readonly "sms-campaigns": Schema.optionalKey<Schema.Boolean>;
    readonly "transactional-emails": Schema.optionalKey<Schema.Boolean>;
    readonly "transactional-sms": Schema.optionalKey<Schema.Boolean>;
    readonly "web-push": Schema.optionalKey<Schema.Boolean>;
    readonly whatsapp: Schema.optionalKey<Schema.Boolean>;
}>;
export type MasterAccountEnableDisableSubAccountApplicationS204 = {
    readonly [x: string]: Schema.Json;
};
export declare const MasterAccountEnableDisableSubAccountApplicationS204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountCreateANewGroupOfSubAccountsRequestJson = {
    readonly "groupName": string;
    readonly "subAccountIds"?: globalThis.ReadonlyArray<number>;
};
export declare const MasterAccountCreateANewGroupOfSubAccountsRequestJson: Schema.Struct<{
    readonly groupName: Schema.String;
    readonly subAccountIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type MasterAccountCreateANewGroupOfSubAccounts201 = Master_account_createANewGroupOfSubAccounts_Response_201;
export declare const MasterAccountCreateANewGroupOfSubAccounts201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type MasterAccountListOfAllIPs200 = globalThis.ReadonlyArray<CorporateIpGetResponsesContentApplicationJsonSchemaItems>;
export declare const MasterAccountListOfAllIPs200: Schema.$Array<Schema.Struct<{
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly ip: Schema.optionalKey<Schema.String>;
    readonly transactional: Schema.optionalKey<Schema.Boolean>;
}>>;
export type MasterAccountAssociateAnIpToSubAccountsRequestJson = {
    readonly "ids": globalThis.ReadonlyArray<number>;
    readonly "ip": string;
};
export declare const MasterAccountAssociateAnIpToSubAccountsRequestJson: Schema.Struct<{
    readonly ids: Schema.$Array<Schema.Number>;
    readonly ip: Schema.String;
}>;
export type MasterAccountAssociateAnIpToSubAccounts201 = Master_account_associateAnIpToSubAccounts_Response_201;
export declare const MasterAccountAssociateAnIpToSubAccounts201: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountDissociateAnIpToSubAccountsRequestJson = {
    readonly "ids": globalThis.ReadonlyArray<number>;
    readonly "ip": string;
};
export declare const MasterAccountDissociateAnIpToSubAccountsRequestJson: Schema.Struct<{
    readonly ids: Schema.$Array<Schema.Number>;
    readonly ip: Schema.String;
}>;
export type MasterAccountDissociateAnIpToSubAccounts204 = {
    readonly [x: string]: Schema.Json;
};
export declare const MasterAccountDissociateAnIpToSubAccounts204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountGetAGroupDetailsPathParams = {
    readonly "id": string;
};
export declare const MasterAccountGetAGroupDetailsPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type MasterAccountGetAGroupDetails200 = Master_account_getAGroupDetails_Response_200;
export declare const MasterAccountGetAGroupDetails200: Schema.Struct<{
    readonly group: Schema.optionalKey<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly groupName: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
    }>>;
    readonly "sub-accounts": Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly companyName: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly users: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly firstName: Schema.optionalKey<Schema.String>;
        readonly lastName: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type MasterAccountUpdateAGroupOfSubAccountsPathParams = {
    readonly "id": string;
};
export declare const MasterAccountUpdateAGroupOfSubAccountsPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type MasterAccountUpdateAGroupOfSubAccountsRequestJson = {
    readonly "groupName"?: string;
    readonly "subAccountIds"?: globalThis.ReadonlyArray<number>;
};
export declare const MasterAccountUpdateAGroupOfSubAccountsRequestJson: Schema.Struct<{
    readonly groupName: Schema.optionalKey<Schema.String>;
    readonly subAccountIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type MasterAccountUpdateAGroupOfSubAccounts204 = {
    readonly [x: string]: Schema.Json;
};
export declare const MasterAccountUpdateAGroupOfSubAccounts204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountDeleteAGroupPathParams = {
    readonly "id": string;
};
export declare const MasterAccountDeleteAGroupPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type MasterAccountDeleteAGroup204 = {
    readonly [x: string]: Schema.Json;
};
export declare const MasterAccountDeleteAGroup204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountDeleteSubAccountFromGroupPathParams = {
    readonly "groupId": string;
};
export declare const MasterAccountDeleteSubAccountFromGroupPathParams: Schema.Struct<{
    readonly groupId: Schema.String;
}>;
export type MasterAccountDeleteSubAccountFromGroupRequestJson = {
    readonly "subAccountIds": globalThis.ReadonlyArray<number>;
};
export declare const MasterAccountDeleteSubAccountFromGroupRequestJson: Schema.Struct<{
    readonly subAccountIds: Schema.$Array<Schema.Number>;
}>;
export type MasterAccountDeleteSubAccountFromGroup204 = {
    readonly [x: string]: Schema.Json;
};
export declare const MasterAccountDeleteSubAccountFromGroup204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountInviteAdminUserRequestJson = {
    readonly "all_features_access": boolean;
    readonly "email": string;
    readonly "groupIds"?: globalThis.ReadonlyArray<string>;
    readonly "privileges": globalThis.ReadonlyArray<CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItems>;
};
export declare const MasterAccountInviteAdminUserRequestJson: Schema.Struct<{
    readonly all_features_access: Schema.Boolean;
    readonly email: Schema.String;
    readonly groupIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.optionalKey<Schema.Literals<readonly ["my_plan", "api", "user_management", "app_management", "sub_organization_groups", "create_sub_organizations", "manage_sub_organizations", "analytics", "security"]>>;
        readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["all", "none", "create", "edit_delete", "download_data", "create_alerts"]>>>;
    }>>;
}>;
export type MasterAccountInviteAdminUser201 = Master_account_inviteAdminUser_Response_201;
export declare const MasterAccountInviteAdminUser201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type MasterAccountResendCancelAdminUserInvitationPathParams = {
    readonly "action": CorporateUserInvitationActionEmailPutParametersAction;
    readonly "email": string;
};
export declare const MasterAccountResendCancelAdminUserInvitationPathParams: Schema.Struct<{
    readonly action: Schema.Literals<readonly ["resend", "cancel"]>;
    readonly email: Schema.String;
}>;
export type MasterAccountResendCancelAdminUserInvitation200 = Master_account_resendCancelAdminUserInvitation_Response_200;
export declare const MasterAccountResendCancelAdminUserInvitation200: Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
}>;
export type MasterAccountRevokeAnAdminUserPathParams = {
    readonly "email": string;
};
export declare const MasterAccountRevokeAnAdminUserPathParams: Schema.Struct<{
    readonly email: Schema.String;
}>;
export type MasterAccountRevokeAnAdminUser204 = {
    readonly [x: string]: Schema.Json;
};
export declare const MasterAccountRevokeAnAdminUser204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountGetCorporateInvitedUsersListQuery = {
    readonly "type"?: string;
    readonly "offset"?: number;
    readonly "limit"?: number;
};
export declare const MasterAccountGetCorporateInvitedUsersListQuery: Schema.Struct<{
    readonly type: Schema.optionalKey<Schema.String>;
    readonly offset: Schema.optionalKey<Schema.Int>;
    readonly limit: Schema.optionalKey<Schema.Int>;
}>;
export type MasterAccountGetCorporateInvitedUsersList200 = Master_account_getCorporateInvitedUsersList_Response_200;
export declare const MasterAccountGetCorporateInvitedUsersList200: Schema.Struct<{
    readonly users: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.String;
        readonly feature_access: Schema.Struct<{
            readonly analytics: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly api_keys: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly apps_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly create_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly manage_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly my_plan: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly sub_organization_groups: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly user_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>;
        readonly groups: Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>;
        readonly is_owner: Schema.String;
        readonly status: Schema.String;
    }>>>;
}>;
export type MasterAccountGetCorporateUserPermissionPathParams = {
    readonly "email": string;
};
export declare const MasterAccountGetCorporateUserPermissionPathParams: Schema.Struct<{
    readonly email: Schema.String;
}>;
export type MasterAccountGetCorporateUserPermission200 = Master_account_getCorporateUserPermission_Response_200;
export declare const MasterAccountGetCorporateUserPermission200: Schema.Struct<{
    readonly email: Schema.String;
    readonly feature_access: Schema.Struct<{
        readonly analytics: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly api_keys: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly apps_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly create_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly manage_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly my_plan: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly sub_organization_groups: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly user_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>;
    readonly groups: Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly status: Schema.String;
}>;
export type MasterAccountChangeAdminUserPermissionsPathParams = {
    readonly "email": string;
};
export declare const MasterAccountChangeAdminUserPermissionsPathParams: Schema.Struct<{
    readonly email: Schema.String;
}>;
export type MasterAccountChangeAdminUserPermissionsRequestJson = {
    readonly "all_features_access": boolean;
    readonly "privileges": globalThis.ReadonlyArray<CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItems>;
};
export declare const MasterAccountChangeAdminUserPermissionsRequestJson: Schema.Struct<{
    readonly all_features_access: Schema.Boolean;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.optionalKey<Schema.Literals<readonly ["user_management", "api", "my_plan", "apps_management", "analytics", "sub_organization_groups", "create_sub_organizations", "manage_sub_organizations", "security"]>>;
        readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["all", "none", "create", "edit_delete", "create_alerts", "download_data", "my_looks", "explore_create"]>>>;
    }>>;
}>;
export type MasterAccountChangeAdminUserPermissions204 = {
    readonly [x: string]: Schema.Json;
};
export declare const MasterAccountChangeAdminUserPermissions204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type MasterAccountGetSubAccountGroups200 = globalThis.ReadonlyArray<CorporateGroupsGetResponsesContentApplicationJsonSchemaItems>;
export declare const MasterAccountGetSubAccountGroups200: Schema.$Array<Schema.Struct<{
    readonly groupName: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
}>>;
export type UserGetInvitedUsersList200 = User_getInvitedUsersList_Response_200;
export declare const UserGetInvitedUsersList200: Schema.Struct<{
    readonly users: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.String;
        readonly feature_access: Schema.Struct<{
            readonly conversations: Schema.optionalKey<Schema.String>;
            readonly crm: Schema.optionalKey<Schema.String>;
            readonly marketing: Schema.optionalKey<Schema.String>;
        }>;
        readonly is_owner: Schema.String;
        readonly status: Schema.String;
    }>>>;
}>;
export type UserGetUserPermissionPathParams = {
    readonly "email": string;
};
export declare const UserGetUserPermissionPathParams: Schema.Struct<{
    readonly email: Schema.String;
}>;
export type UserGetUserPermission200 = User_getUserPermission_Response_200;
export declare const UserGetUserPermission200: Schema.Struct<{
    readonly email: Schema.String;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.String;
        readonly permissions: Schema.$Array<Schema.String>;
    }>>;
    readonly status: Schema.String;
}>;
export type UserPutRevokeUserPermissionPathParams = {
    readonly "email": string;
};
export declare const UserPutRevokeUserPermissionPathParams: Schema.Struct<{
    readonly email: Schema.String;
}>;
export type UserPutRevokeUserPermission200 = User_putRevokeUserPermission_Response_200;
export declare const UserPutRevokeUserPermission200: Schema.Struct<{
    readonly credit_notes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly status: Schema.String;
}>;
export type UserPutresendcancelinvitationPathParams = {
    readonly "action": OrganizationUserInvitationActionEmailPutParametersAction;
    readonly "email": string;
};
export declare const UserPutresendcancelinvitationPathParams: Schema.Struct<{
    readonly action: Schema.Literals<readonly ["resend", "cancel"]>;
    readonly email: Schema.String;
}>;
export type UserPutresendcancelinvitation200 = User_putresendcancelinvitation_Response_200;
export declare const UserPutresendcancelinvitation200: Schema.Struct<{
    readonly credit_notes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly status: Schema.String;
}>;
export type UserInviteuserRequestJson = Inviteuser;
export declare const UserInviteuserRequestJson: Schema.Struct<{
    readonly all_features_access: Schema.Boolean;
    readonly email: Schema.String;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.optionalKey<Schema.Literals<readonly ["email_campaigns", "sms_campaigns", "contacts", "templates", "workflows", "landing_pages", "transactional_emails", "smtp_api", "user_management", "sales_platform", "phone", "conversations", "senders_domains_dedicated_ips", "push_notifications", "companies"]>>;
        readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["create_edit_delete", "send_schedule_suspend", "view", "import", "export", "list_and_attributes", "forms", "activate_deactivate", "activate_deactivate_pause", "settings", "schedule_pause", "all", "logs", "access", "assign", "configure", "create_edit_deals", "delete_deals", "manage_others_deals_tasks", "manage_owned_companies", "manage_others_companies", "reports", "senders_management", "domains_management", "dedicated_ips_management", "send", "smtp", "api_keys", "authorized_ips", "none"]>>>;
    }>>;
}>;
export type UserInviteuser200 = User_inviteuser_Response_200;
export declare const UserInviteuser200: Schema.Struct<{
    readonly invoice_id: Schema.optionalKey<Schema.String>;
    readonly status: Schema.String;
}>;
export type UserEditUserPermissionRequestJson = Inviteuser;
export declare const UserEditUserPermissionRequestJson: Schema.Struct<{
    readonly all_features_access: Schema.Boolean;
    readonly email: Schema.String;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.optionalKey<Schema.Literals<readonly ["email_campaigns", "sms_campaigns", "contacts", "templates", "workflows", "landing_pages", "transactional_emails", "smtp_api", "user_management", "sales_platform", "phone", "conversations", "senders_domains_dedicated_ips", "push_notifications", "companies"]>>;
        readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["create_edit_delete", "send_schedule_suspend", "view", "import", "export", "list_and_attributes", "forms", "activate_deactivate", "activate_deactivate_pause", "settings", "schedule_pause", "all", "logs", "access", "assign", "configure", "create_edit_deals", "delete_deals", "manage_others_deals_tasks", "manage_owned_companies", "manage_others_companies", "reports", "senders_management", "domains_management", "dedicated_ips_management", "send", "smtp", "api_keys", "authorized_ips", "none"]>>>;
    }>>;
}>;
export type UserEditUserPermission200 = User_EditUserPermission_Response_200;
export declare const UserEditUserPermission200: Schema.Struct<{
    readonly credit_notes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly invoice_id: Schema.optionalKey<Schema.String>;
    readonly status: Schema.String;
}>;
export type UserGetCustomRolesQuery = {
    readonly "page"?: number;
    readonly "limit"?: number;
    readonly "search"?: string;
};
export declare const UserGetCustomRolesQuery: Schema.Struct<{
    readonly page: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly search: Schema.optionalKey<Schema.String>;
}>;
export type UserGetCustomRoles200 = User_getCustomRoles_Response_200;
export declare const UserGetCustomRoles200: Schema.Struct<{
    readonly count: Schema.Int;
    readonly current_page: Schema.Int;
    readonly total_pages: Schema.Int;
    readonly roles: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly name: Schema.String;
        readonly users_count: Schema.Int;
        readonly vertical_access: Schema.optionalKey<Schema.$Record<Schema.String, Schema.String>>;
    }>>;
}>;
export type UserCreateCustomRoleRequestJson = {
    readonly "name": string;
    readonly "all_features_access"?: boolean;
    readonly "privileges"?: globalThis.ReadonlyArray<OrganizationRolesPostRequestBodyContentApplicationJsonSchemaPrivilegesItems>;
};
export declare const UserCreateCustomRoleRequestJson: Schema.Struct<{
    readonly name: Schema.String;
    readonly all_features_access: Schema.optionalKey<Schema.Boolean>;
    readonly privileges: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly feature: Schema.String;
        readonly permissions: Schema.$Array<Schema.String>;
    }>>>;
}>;
export type UserCreateCustomRole201 = User_createCustomRole_Response_201;
export declare const UserCreateCustomRole201: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type UserGetCustomRolePathParams = {
    readonly "roleId": string;
};
export declare const UserGetCustomRolePathParams: Schema.Struct<{
    readonly roleId: Schema.String;
}>;
export type UserGetCustomRole200 = User_getCustomRole_Response_200;
export declare const UserGetCustomRole200: Schema.Struct<{
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly users_count: Schema.Int;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.String;
        readonly permissions: Schema.$Array<Schema.String>;
    }>>;
}>;
export type UserUpdateCustomRolePathParams = {
    readonly "roleId": string;
};
export declare const UserUpdateCustomRolePathParams: Schema.Struct<{
    readonly roleId: Schema.String;
}>;
export type UserUpdateCustomRoleRequestJson = {
    readonly "name": string;
    readonly "all_features_access"?: boolean;
    readonly "privileges"?: globalThis.ReadonlyArray<OrganizationRolesRoleIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems>;
};
export declare const UserUpdateCustomRoleRequestJson: Schema.Struct<{
    readonly name: Schema.String;
    readonly all_features_access: Schema.optionalKey<Schema.Boolean>;
    readonly privileges: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly feature: Schema.String;
        readonly permissions: Schema.$Array<Schema.String>;
    }>>>;
}>;
export type UserUpdateCustomRole204 = {
    readonly [x: string]: Schema.Json;
};
export declare const UserUpdateCustomRole204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type UserDeleteCustomRolePathParams = {
    readonly "roleId": string;
};
export declare const UserDeleteCustomRolePathParams: Schema.Struct<{
    readonly roleId: Schema.String;
}>;
export type UserDeleteCustomRole204 = {
    readonly [x: string]: Schema.Json;
};
export declare const UserDeleteCustomRole204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ProcessGetProcessesQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: ProcessesGetParametersSort;
};
export declare const ProcessGetProcessesQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ProcessesGetParametersSort, ProcessesGetParametersSort, never, never>>>;
}>;
export type ProcessGetProcesses200 = Process_getProcesses_Response_200;
export declare const ProcessGetProcesses200: Schema.Struct<{
    readonly count: Schema.Number;
    readonly processes: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.Literals<readonly ["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]>;
        readonly status: Schema.Literals<readonly ["queued", "in_process", "processing", "completed", "failed", "cancelled"]>;
        readonly info: Schema.optionalKey<Schema.Struct<{
            readonly import: Schema.optionalKey<Schema.Struct<{
                readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            }>>;
        }>>;
        readonly export_url: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type ProcessGetProcessPathParams = {
    readonly "processId": number;
};
export declare const ProcessGetProcessPathParams: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type ProcessGetProcess200 = Process_getProcess_Response_200;
export declare const ProcessGetProcess200: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.Literals<readonly ["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]>;
    readonly status: Schema.Literals<readonly ["queued", "in_process", "processing", "completed", "failed", "cancelled"]>;
    readonly info: Schema.optionalKey<Schema.Struct<{
        readonly import: Schema.optionalKey<Schema.Struct<{
            readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        }>>;
    }>>;
    readonly export_url: Schema.optionalKey<Schema.String>;
}>;
export type ExternalFeedsGetAllExternalFeedsQuery = {
    readonly "search"?: string;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "sort"?: FeedsGetParametersSort;
    readonly "authType"?: FeedsGetParametersAuthType;
    readonly "limit"?: number;
    readonly "offset"?: number;
};
export declare const ExternalFeedsGetAllExternalFeedsQuery: Schema.Struct<{
    readonly search: Schema.optionalKey<Schema.String>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<FeedsGetParametersSort, FeedsGetParametersSort, never, never>>>;
    readonly authType: Schema.optionalKey<Schema.Literals<readonly ["basic", "token", "noAuth"]>>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>;
export type ExternalFeedsGetAllExternalFeeds200 = External_Feeds_getAllExternalFeeds_Response_200;
export declare const ExternalFeedsGetAllExternalFeeds200: Schema.Struct<{
    readonly count: Schema.Int;
    readonly feeds: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly name: Schema.String;
        readonly url: Schema.String;
        readonly authType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
        readonly username: Schema.optionalKey<Schema.String>;
        readonly password: Schema.optionalKey<Schema.String>;
        readonly token: Schema.optionalKey<Schema.String>;
        readonly maxRetries: Schema.Int;
        readonly cache: Schema.Boolean;
        readonly headers: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
            readonly name: Schema.String;
            readonly value: Schema.String;
        }>>, Schema.Null]>>;
        readonly createdAt: Schema.String;
        readonly modifiedAt: Schema.String;
    }>>;
}>;
export type ExternalFeedsCreateExternalFeedRequestJson = {
    readonly "name": string;
    readonly "url": string;
    readonly "authType"?: FeedsPostRequestBodyContentApplicationJsonSchemaAuthType;
    readonly "username"?: string;
    readonly "password"?: string;
    readonly "token"?: string;
    readonly "maxRetries"?: number;
    readonly "cache"?: boolean;
    readonly "headers"?: globalThis.ReadonlyArray<FeedsPostRequestBodyContentApplicationJsonSchemaHeadersItems>;
};
export declare const ExternalFeedsCreateExternalFeedRequestJson: Schema.Struct<{
    readonly name: Schema.String;
    readonly url: Schema.String;
    readonly authType: Schema.optionalKey<Schema.suspend<Schema.Codec<FeedsPostRequestBodyContentApplicationJsonSchemaAuthType, FeedsPostRequestBodyContentApplicationJsonSchemaAuthType, never, never>>>;
    readonly username: Schema.optionalKey<Schema.String>;
    readonly password: Schema.optionalKey<Schema.String>;
    readonly token: Schema.optionalKey<Schema.String>;
    readonly maxRetries: Schema.optionalKey<Schema.Number>;
    readonly cache: Schema.optionalKey<Schema.Boolean>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly value: Schema.String;
    }>>>;
}>;
export type ExternalFeedsCreateExternalFeed201 = External_Feeds_createExternalFeed_Response_201;
export declare const ExternalFeedsCreateExternalFeed201: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type ExternalFeedsGetExternalFeedByUUIDPathParams = {
    readonly "uuid": string;
};
export declare const ExternalFeedsGetExternalFeedByUUIDPathParams: Schema.Struct<{
    readonly uuid: Schema.String;
}>;
export type ExternalFeedsGetExternalFeedByUUID200 = External_Feeds_getExternalFeedByUUID_Response_200;
export declare const ExternalFeedsGetExternalFeedByUUID200: Schema.Struct<{
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly url: Schema.String;
    readonly authType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
    readonly username: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly password: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly token: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly headers: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly value: Schema.String;
    }>>, Schema.Null]>>;
    readonly maxRetries: Schema.Int;
    readonly cache: Schema.Boolean;
    readonly createdAt: Schema.String;
    readonly modifiedAt: Schema.String;
}>;
export type ExternalFeedsUpdateExternalFeedPathParams = {
    readonly "uuid": string;
};
export declare const ExternalFeedsUpdateExternalFeedPathParams: Schema.Struct<{
    readonly uuid: Schema.String;
}>;
export type ExternalFeedsUpdateExternalFeedRequestJson = {
    readonly "name"?: string;
    readonly "url"?: string;
    readonly "authType"?: FeedsUuidPutRequestBodyContentApplicationJsonSchemaAuthType;
    readonly "username"?: string;
    readonly "password"?: string;
    readonly "token"?: string;
    readonly "headers"?: globalThis.ReadonlyArray<FeedsUuidPutRequestBodyContentApplicationJsonSchemaHeadersItems>;
    readonly "maxRetries"?: number;
    readonly "cache"?: boolean;
};
export declare const ExternalFeedsUpdateExternalFeedRequestJson: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly url: Schema.optionalKey<Schema.String>;
    readonly authType: Schema.optionalKey<Schema.Literals<readonly ["basic", "token", "noAuth"]>>;
    readonly username: Schema.optionalKey<Schema.String>;
    readonly password: Schema.optionalKey<Schema.String>;
    readonly token: Schema.optionalKey<Schema.String>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly value: Schema.String;
    }>>>;
    readonly maxRetries: Schema.optionalKey<Schema.Int>;
    readonly cache: Schema.optionalKey<Schema.Boolean>;
}>;
export type ExternalFeedsUpdateExternalFeed204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ExternalFeedsUpdateExternalFeed204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ExternalFeedsDeleteExternalFeedPathParams = {
    readonly "uuid": string;
};
export declare const ExternalFeedsDeleteExternalFeedPathParams: Schema.Struct<{
    readonly uuid: Schema.String;
}>;
export type ExternalFeedsDeleteExternalFeed204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ExternalFeedsDeleteExternalFeed204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const SendersGroup_base: HttpApiGroup.HttpApiGroup<"senders", HttpApiEndpoint.HttpApiEndpoint<"createSender", "POST", "/senders", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly email: Schema.String;
    readonly ips: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly domain: Schema.String;
        readonly ip: Schema.String;
        readonly weight: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly name: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly dkimError: Schema.optionalKey<Schema.Boolean>;
    readonly id: Schema.Number;
    readonly spfError: Schema.optionalKey<Schema.Boolean>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteSender", "DELETE", "/senders/:senderId", Schema.toCodecStringTree<Schema.Struct<{
    readonly senderId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getIps", "GET", "/senders/ips", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly ips: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly active: Schema.Boolean;
        readonly domain: Schema.String;
        readonly ip: Schema.String;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getIpsFromSender", "GET", "/senders/:senderId/ips", Schema.toCodecStringTree<Schema.Struct<{
    readonly senderId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly ips: Schema.$Array<Schema.Struct<{
        readonly domain: Schema.String;
        readonly id: Schema.Number;
        readonly ip: Schema.String;
        readonly weight: Schema.Number;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSenders", "GET", "/senders", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly ip: Schema.optionalKey<Schema.String>;
    readonly domain: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly senders: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly active: Schema.Boolean;
        readonly email: Schema.String;
        readonly id: Schema.Number;
        readonly ips: Schema.$Array<Schema.Struct<{
            readonly domain: Schema.String;
            readonly ip: Schema.String;
            readonly weight: Schema.Number;
        }>>;
        readonly name: Schema.String;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateSender", "PUT", "/senders/:senderId", Schema.toCodecStringTree<Schema.Struct<{
    readonly senderId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly ips: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly domain: Schema.String;
        readonly ip: Schema.String;
        readonly weight: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly name: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"validateSenderByOTP", "PUT", "/senders/:senderId/validate", Schema.toCodecStringTree<Schema.Struct<{
    readonly senderId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly otp: Schema.Int;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class SendersGroup extends SendersGroup_base {
}
declare const DomainsGroup_base: HttpApiGroup.HttpApiGroup<"domains", HttpApiEndpoint.HttpApiEndpoint<"authenticateDomain", "PUT", "/senders/domains/:domainName/authenticate", Schema.toCodecStringTree<Schema.Struct<{
    readonly domainName: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly domain_name: Schema.String;
    readonly message: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createDomain", "POST", "/senders/domains", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
    readonly domain_name: Schema.String;
    readonly domain_provider: Schema.optionalKey<Schema.String>;
    readonly message: Schema.String;
    readonly dns_records: Schema.optionalKey<Schema.Struct<{
        readonly brevo_code: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dkim_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dmarc_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteDomain", "DELETE", "/senders/domains/:domainName", Schema.toCodecStringTree<Schema.Struct<{
    readonly domainName: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getDomainConfiguration", "GET", "/senders/domains/:domainName", Schema.toCodecStringTree<Schema.Struct<{
    readonly domainName: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly domain: Schema.String;
    readonly verified: Schema.Boolean;
    readonly authenticated: Schema.Boolean;
    readonly dns_records: Schema.Struct<{
        readonly brevo_code: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dkim_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
        readonly dmarc_record: Schema.Struct<{
            readonly host_name: Schema.String;
            readonly type: Schema.String;
            readonly value: Schema.String;
            readonly status: Schema.Boolean;
        }>;
    }>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getDomains", "GET", "/senders/domains", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly domains: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly domain_name: Schema.String;
        readonly authenticated: Schema.Boolean;
        readonly verified: Schema.Boolean;
        readonly ip: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly provider: Schema.String;
        readonly creator: Schema.Struct<{
            readonly id: Schema.String;
            readonly email: Schema.String;
            readonly creationDate: Schema.String;
        }>;
    }>>;
    readonly count: Schema.Int;
    readonly current_page: Schema.Int;
    readonly total_pages: Schema.Int;
}>>, never, never, never>, false>;
declare class DomainsGroup extends DomainsGroup_base {
}
declare const WebhooksGroup_base: HttpApiGroup.HttpApiGroup<"webhooks", HttpApiEndpoint.HttpApiEndpoint<"createWebhook", "POST", "/webhooks", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly auth: Schema.optionalKey<Schema.Struct<{
        readonly token: Schema.optionalKey<Schema.String>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>;
    readonly batched: Schema.optionalKey<Schema.Boolean>;
    readonly channel: Schema.optionalKey<Schema.suspend<Schema.Codec<WebhooksPostRequestBodyContentApplicationJsonSchemaChannel, WebhooksPostRequestBodyContentApplicationJsonSchemaChannel, never, never>>>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["sent", "hardBounce", "softBounce", "blocked", "spam", "delivered", "request", "click", "invalid", "deferred", "opened", "uniqueOpened", "unsubscribed", "listAddition", "contactUpdated", "contactDeleted", "inboundEmailProcessed", "reply"]>>>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.suspend<Schema.Codec<WebhooksPostRequestBodyContentApplicationJsonSchemaType, WebhooksPostRequestBodyContentApplicationJsonSchemaType, never, never>>>;
    readonly url: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteWebhook", "DELETE", "/webhooks/:webhookId", Schema.toCodecStringTree<Schema.Struct<{
    readonly webhookId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"exportWebhooksHistory", "POST", "/webhooks/export", never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>]>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly processId: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getWebhook", "GET", "/webhooks/:webhookId", Schema.toCodecStringTree<Schema.Struct<{
    readonly webhookId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly auth: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly batched: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.String;
    readonly description: Schema.String;
    readonly events: Schema.$Array<Schema.String>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
    readonly id: Schema.Number;
    readonly modifiedAt: Schema.String;
    readonly type: Schema.Literals<readonly ["marketing", "transactional", "inbound"]>;
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly url: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getWebhooks", "GET", "/webhooks", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly type: Schema.optionalKey<Schema.suspend<Schema.Codec<WebhooksGetParametersType, WebhooksGetParametersType, never, never>>>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<WebhooksGetParametersSort, WebhooksGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly webhooks: Schema.$Array<Schema.Struct<{
        readonly auth: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly batched: Schema.optionalKey<Schema.Boolean>;
        readonly createdAt: Schema.String;
        readonly description: Schema.String;
        readonly events: Schema.$Array<Schema.String>;
        readonly headers: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
        readonly id: Schema.Number;
        readonly modifiedAt: Schema.String;
        readonly type: Schema.Literals<readonly ["marketing", "transactional", "inbound"]>;
        readonly domain: Schema.optionalKey<Schema.String>;
        readonly url: Schema.String;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateWebhook", "PUT", "/webhooks/:webhookId", Schema.toCodecStringTree<Schema.Struct<{
    readonly webhookId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly auth: Schema.optionalKey<Schema.Struct<{
        readonly token: Schema.optionalKey<Schema.String>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>;
    readonly batched: Schema.optionalKey<Schema.Boolean>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["sent", "hardBounce", "softBounce", "blocked", "spam", "delivered", "request", "click", "invalid", "deferred", "opened", "uniqueOpened", "unsubscribed", "listAddition", "contactUpdated", "contactDeleted", "inboundEmailProcessed", "reply"]>>>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly url: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class WebhooksGroup extends WebhooksGroup_base {
}
declare const AccountGroup_base: HttpApiGroup.HttpApiGroup<"account", HttpApiEndpoint.HttpApiEndpoint<"getAccount", "GET", "/account", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly organization_id: Schema.String;
    readonly user_id: Schema.Int;
    readonly enterprise: Schema.Boolean;
    readonly companyName: Schema.String;
    readonly email: Schema.String;
    readonly firstName: Schema.String;
    readonly lastName: Schema.String;
    readonly address: Schema.optionalKey<Schema.Struct<{
        readonly city: Schema.String;
        readonly country: Schema.String;
        readonly street: Schema.String;
        readonly zipCode: Schema.String;
    }>>;
    readonly marketingAutomation: Schema.optionalKey<Schema.Struct<{
        readonly enabled: Schema.Boolean;
        readonly key: Schema.optionalKey<Schema.String>;
    }>>;
    readonly plan: Schema.$Array<Schema.Struct<{
        readonly credits: Schema.String;
        readonly creditsType: Schema.Literal<"sendLimit">;
        readonly endDate: Schema.optionalKey<Schema.String>;
        readonly startDate: Schema.optionalKey<Schema.String>;
        readonly type: Schema.Literals<readonly ["payAsYouGo", "free", "subscription", "sms"]>;
    }>>;
    readonly planVerticals: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly planCategory: Schema.Literals<readonly ["Marketing", "Chat", "CRM"]>;
        readonly planType: Schema.String;
        readonly name: Schema.String;
        readonly status: Schema.Literals<readonly ["active", "inactive"]>;
        readonly startDate: Schema.optionalKey<Schema.String>;
        readonly endDate: Schema.optionalKey<Schema.String>;
        readonly users: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly purchasedSeats: Schema.String;
            readonly usedSeats: Schema.String;
        }>, Schema.Null]>>;
        readonly credits: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly relay: Schema.Struct<{
        readonly data: Schema.Struct<{
            readonly port: Schema.Int;
            readonly relay: Schema.String;
            readonly userName: Schema.String;
        }>;
        readonly enabled: Schema.Boolean;
    }>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAccountActivity", "GET", "/organization/activities", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly logs: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly action: Schema.String;
        readonly date: Schema.String;
        readonly user_agent: Schema.String;
        readonly user_email: Schema.String;
        readonly user_ip: Schema.String;
    }>>>;
}>>, never, never, never>, false>;
declare class AccountGroup extends AccountGroup_base {
}
declare const MasterAccountGroup_base: HttpApiGroup.HttpApiGroup<"masterAccount", HttpApiEndpoint.HttpApiEndpoint<"associateAnIpToSubAccounts", "POST", "/corporate/subAccount/ip/associate", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly ids: Schema.$Array<Schema.Number>;
    readonly ip: Schema.String;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"changeAdminUserPermissions", "PUT", "/corporate/user/:email/permissions", Schema.toCodecStringTree<Schema.Struct<{
    readonly email: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly all_features_access: Schema.Boolean;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.optionalKey<Schema.Literals<readonly ["user_management", "api", "my_plan", "apps_management", "analytics", "sub_organization_groups", "create_sub_organizations", "manage_sub_organizations", "security"]>>;
        readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["all", "none", "create", "edit_delete", "create_alerts", "download_data", "my_looks", "explore_create"]>>>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createANewGroupOfSubAccounts", "POST", "/corporate/group", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly groupName: Schema.String;
    readonly subAccountIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createANewSubAccountUnderAMasterAccount", "POST", "/corporate/subAccount", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly companyName: Schema.String;
    readonly email: Schema.String;
    readonly groupIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly language: Schema.optionalKey<Schema.Literals<readonly ["en", "fr", "it", "es", "pt", "de"]>>;
    readonly timezone: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createAnApiKeyForASubAccount", "POST", "/corporate/subAccount/key", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly key: Schema.String;
    readonly status: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createSubAccountApiKey", "POST", "/corporate/subAccount/:subAccountId/key", Schema.toCodecStringTree<Schema.Struct<{
    readonly subAccountId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
    readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly access_mode: Schema.optionalKey<Schema.Literals<readonly ["full", "restricted"]>>;
    readonly privileges: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly identifier: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly is_mcp: Schema.optionalKey<Schema.Boolean>;
    readonly mcp_key: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly created_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly updated_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly last_used_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly access_mode: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["full", "restricted"]>, Schema.Null]>>;
    readonly privileges: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>, Schema.Null]>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteAGroup", "DELETE", "/corporate/group/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteASubAccount", "DELETE", "/corporate/subAccount/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteSubAccountApiKey", "DELETE", "/corporate/subAccount/:subAccountId/key/:keyId", Schema.toCodecStringTree<Schema.Struct<{
    readonly subAccountId: Schema.Number;
    readonly keyId: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly status: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteSubAccountFromGroup", "PUT", "/corporate/group/unlink/:groupId/subAccounts", Schema.toCodecStringTree<Schema.Struct<{
    readonly groupId: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly subAccountIds: Schema.$Array<Schema.Number>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"dissociateAnIpToSubAccounts", "PUT", "/corporate/subAccount/ip/dissociate", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly ids: Schema.$Array<Schema.Number>;
    readonly ip: Schema.String;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"enableDisableSubAccountApplicationS", "PUT", "/corporate/subAccount/:id/applications/toggle", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly analytics: Schema.optionalKey<Schema.Boolean>;
    readonly automation: Schema.optionalKey<Schema.Boolean>;
    readonly conversations: Schema.optionalKey<Schema.Boolean>;
    readonly crm: Schema.optionalKey<Schema.Boolean>;
    readonly "email-campaigns": Schema.optionalKey<Schema.Boolean>;
    readonly "facebook-ads": Schema.optionalKey<Schema.Boolean>;
    readonly inbox: Schema.optionalKey<Schema.Boolean>;
    readonly "landing-pages": Schema.optionalKey<Schema.Boolean>;
    readonly meetings: Schema.optionalKey<Schema.Boolean>;
    readonly "sms-campaigns": Schema.optionalKey<Schema.Boolean>;
    readonly "transactional-emails": Schema.optionalKey<Schema.Boolean>;
    readonly "transactional-sms": Schema.optionalKey<Schema.Boolean>;
    readonly "web-push": Schema.optionalKey<Schema.Boolean>;
    readonly whatsapp: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"generateSsoTokenToAccessAdminAccount", "POST", "/corporate/ssoToken", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly email: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly token: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"generateSsoTokenToAccessSubAccount", "POST", "/corporate/subAccount/ssoToken", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.Number;
    readonly target: Schema.optionalKey<Schema.Literals<readonly ["automation", "email_campaign", "contacts", "landing_pages", "email_transactional", "senders", "sms_campaign", "sms_transactional"]>>;
    readonly url: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly token: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAGroupDetails", "GET", "/corporate/group/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly group: Schema.optionalKey<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly groupName: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
    }>>;
    readonly "sub-accounts": Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly companyName: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly users: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly firstName: Schema.optionalKey<Schema.String>;
        readonly lastName: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getCorporateInvitedUsersList", "GET", "/corporate/invited/users", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly type: Schema.optionalKey<Schema.String>;
    readonly offset: Schema.optionalKey<Schema.Int>;
    readonly limit: Schema.optionalKey<Schema.Int>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly users: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.String;
        readonly feature_access: Schema.Struct<{
            readonly analytics: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly api_keys: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly apps_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly create_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly manage_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly my_plan: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly sub_organization_groups: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly user_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>;
        readonly groups: Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>;
        readonly is_owner: Schema.String;
        readonly status: Schema.String;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getCorporateUserPermission", "GET", "/corporate/user/:email/permissions", Schema.toCodecStringTree<Schema.Struct<{
    readonly email: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly email: Schema.String;
    readonly feature_access: Schema.Struct<{
        readonly analytics: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly api_keys: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly apps_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly create_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly manage_sub_organizations: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly my_plan: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly sub_organization_groups: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly user_management: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>;
    readonly groups: Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly status: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSubAccountApiKey", "GET", "/corporate/subAccount/:subAccountId/key/:keyId", Schema.toCodecStringTree<Schema.Struct<{
    readonly subAccountId: Schema.Number;
    readonly keyId: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly identifier: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly is_mcp: Schema.optionalKey<Schema.Boolean>;
    readonly mcp_key: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly created_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly updated_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly last_used_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly access_mode: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["full", "restricted"]>, Schema.Null]>>;
    readonly privileges: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>, Schema.Null]>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSubAccountDetails", "GET", "/corporate/subAccount/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly companyName: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly groups: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly planInfo: Schema.optionalKey<Schema.Struct<{
        readonly credits: Schema.optionalKey<Schema.Struct<{
            readonly emails: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly externalFeeds: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly sms: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly whatsapp: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly wpSubscribers: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
        }>>;
        readonly features: Schema.optionalKey<Schema.Struct<{
            readonly inbox: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly landingPage: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly salesUsers: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
            readonly users: Schema.optionalKey<Schema.Struct<{
                readonly quantity: Schema.optionalKey<Schema.Number>;
                readonly remaining: Schema.optionalKey<Schema.Number>;
            }>>;
        }>>;
        readonly planType: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSubAccountGroups", "GET", "/corporate/groups", never, never, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly groupName: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
}>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getTheDetailsOfRequestedMasterAccount", "GET", "/corporate/masterAccount", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly billingInfo: Schema.optionalKey<Schema.Struct<{
        readonly address: Schema.optionalKey<Schema.Struct<{
            readonly countryCode: Schema.optionalKey<Schema.String>;
            readonly locality: Schema.optionalKey<Schema.String>;
            readonly postalCode: Schema.optionalKey<Schema.String>;
            readonly stateCode: Schema.optionalKey<Schema.String>;
            readonly streetAddress: Schema.optionalKey<Schema.String>;
        }>>;
        readonly companyName: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.Struct<{
            readonly familyName: Schema.optionalKey<Schema.String>;
            readonly givenName: Schema.optionalKey<Schema.String>;
        }>>;
    }>>;
    readonly companyName: Schema.optionalKey<Schema.String>;
    readonly currencyCode: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly planInfo: Schema.optionalKey<Schema.Struct<{
        readonly currencyCode: Schema.optionalKey<Schema.String>;
        readonly features: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly name: Schema.optionalKey<Schema.String>;
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly quantityWithOverages: Schema.optionalKey<Schema.Number>;
            readonly remaining: Schema.optionalKey<Schema.Number>;
            readonly unitValue: Schema.optionalKey<Schema.String>;
            readonly used: Schema.optionalKey<Schema.Number>;
            readonly usedOverages: Schema.optionalKey<Schema.Number>;
        }>>>;
        readonly nextBillingAt: Schema.optionalKey<Schema.Number>;
        readonly planPeriod: Schema.optionalKey<Schema.Literals<readonly ["month", "year"]>>;
        readonly price: Schema.optionalKey<Schema.Number>;
        readonly subAccounts: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly timezone: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getTheListOfAllTheSubAccountsOfTheMasterAccount", "GET", "/corporate/subAccount", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly offset: Schema.Int;
    readonly limit: Schema.Int;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly subAccounts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly active: Schema.Boolean;
        readonly companyName: Schema.String;
        readonly createdAt: Schema.Number;
        readonly groups: Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>;
        readonly id: Schema.Number;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"inviteAdminUser", "POST", "/corporate/user/invitation/send", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly all_features_access: Schema.Boolean;
    readonly email: Schema.String;
    readonly groupIds: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.optionalKey<Schema.Literals<readonly ["my_plan", "api", "user_management", "app_management", "sub_organization_groups", "create_sub_organizations", "manage_sub_organizations", "analytics", "security"]>>;
        readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["all", "none", "create", "edit_delete", "download_data", "create_alerts"]>>>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"listOfAllIPs", "GET", "/corporate/ip", never, never, never, never, Schema.toCodecJson<Schema.$Array<Schema.Struct<{
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly ip: Schema.optionalKey<Schema.String>;
    readonly transactional: Schema.optionalKey<Schema.Boolean>;
}>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"listSubAccountApiKeys", "GET", "/corporate/subAccount/:subAccountId/key", Schema.toCodecStringTree<Schema.Struct<{
    readonly subAccountId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly keys: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly key: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly identifier: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly status: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly is_mcp: Schema.optionalKey<Schema.Boolean>;
        readonly mcp_key: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly created_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly updated_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly last_used_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly access_mode: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["full", "restricted"]>, Schema.Null]>>;
        readonly privileges: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
            readonly resource: Schema.optionalKey<Schema.String>;
            readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
        }>>, Schema.Null]>>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Int>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"resendCancelAdminUserInvitation", "PUT", "/corporate/user/invitation/:action/:email", Schema.toCodecStringTree<Schema.Struct<{
    readonly action: Schema.Literals<readonly ["resend", "cancel"]>;
    readonly email: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"revokeAnAdminUser", "DELETE", "/corporate/user/revoke/:email", Schema.toCodecStringTree<Schema.Struct<{
    readonly email: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateAGroupOfSubAccounts", "PUT", "/corporate/group/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly groupName: Schema.optionalKey<Schema.String>;
    readonly subAccountIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateSubAccountApiKey", "PUT", "/corporate/subAccount/:subAccountId/key/:keyId", Schema.toCodecStringTree<Schema.Struct<{
    readonly subAccountId: Schema.Number;
    readonly keyId: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly expiry_at: Schema.optionalKey<Schema.String>;
    readonly access_mode: Schema.optionalKey<Schema.Literals<readonly ["full", "restricted"]>>;
    readonly privileges: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["active", "inactive"]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly key: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly identifier: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly is_mcp: Schema.optionalKey<Schema.Boolean>;
    readonly mcp_key: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly created_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly updated_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly last_used_date: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly expiry_at: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly access_mode: Schema.optionalKey<Schema.Union<readonly [Schema.Literals<readonly ["full", "restricted"]>, Schema.Null]>>;
    readonly privileges: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly resource: Schema.optionalKey<Schema.String>;
        readonly action: Schema.optionalKey<Schema.Literals<readonly ["read", "read_write", "all", "none"]>>;
    }>>, Schema.Null]>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateSubAccountPlan", "PUT", "/corporate/subAccount/:id/plan", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly credits: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.Number>;
        readonly externalFeeds: Schema.optionalKey<Schema.Number>;
        readonly sms: Schema.optionalKey<Schema.String>;
        readonly whatsapp: Schema.optionalKey<Schema.String>;
        readonly wpSubscribers: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly features: Schema.optionalKey<Schema.Struct<{
        readonly inbox: Schema.optionalKey<Schema.Number>;
        readonly landingPage: Schema.optionalKey<Schema.Number>;
        readonly salesUsers: Schema.optionalKey<Schema.Number>;
        readonly users: Schema.optionalKey<Schema.Number>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateSubAccountsPlan", "PUT", "/corporate/subAccounts/plan", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly credits: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.Number>;
        readonly externalFeeds: Schema.optionalKey<Schema.Number>;
        readonly sms: Schema.optionalKey<Schema.String>;
        readonly whatsapp: Schema.optionalKey<Schema.String>;
        readonly wpSubscribers: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly features: Schema.optionalKey<Schema.Struct<{
        readonly landingPage: Schema.optionalKey<Schema.Number>;
        readonly salesUsers: Schema.optionalKey<Schema.Number>;
        readonly users: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly subAccountIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class MasterAccountGroup extends MasterAccountGroup_base {
}
declare const UserGroup_base: HttpApiGroup.HttpApiGroup<"user", HttpApiEndpoint.HttpApiEndpoint<"EditUserPermission", "POST", "/organization/user/update/permissions", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly all_features_access: Schema.Boolean;
    readonly email: Schema.String;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.optionalKey<Schema.Literals<readonly ["email_campaigns", "sms_campaigns", "contacts", "templates", "workflows", "landing_pages", "transactional_emails", "smtp_api", "user_management", "sales_platform", "phone", "conversations", "senders_domains_dedicated_ips", "push_notifications", "companies"]>>;
        readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["create_edit_delete", "send_schedule_suspend", "view", "import", "export", "list_and_attributes", "forms", "activate_deactivate", "activate_deactivate_pause", "settings", "schedule_pause", "all", "logs", "access", "assign", "configure", "create_edit_deals", "delete_deals", "manage_others_deals_tasks", "manage_owned_companies", "manage_others_companies", "reports", "senders_management", "domains_management", "dedicated_ips_management", "send", "smtp", "api_keys", "authorized_ips", "none"]>>>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly credit_notes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly invoice_id: Schema.optionalKey<Schema.String>;
    readonly status: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createCustomRole", "POST", "/organization/roles", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
    readonly all_features_access: Schema.optionalKey<Schema.Boolean>;
    readonly privileges: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly feature: Schema.String;
        readonly permissions: Schema.$Array<Schema.String>;
    }>>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteCustomRole", "DELETE", "/organization/roles/:roleId", Schema.toCodecStringTree<Schema.Struct<{
    readonly roleId: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getCustomRole", "GET", "/organization/roles/:roleId", Schema.toCodecStringTree<Schema.Struct<{
    readonly roleId: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly users_count: Schema.Int;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.String;
        readonly permissions: Schema.$Array<Schema.String>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getCustomRoles", "GET", "/organization/roles", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly page: Schema.optionalKey<Schema.Number>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly search: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.Int;
    readonly current_page: Schema.Int;
    readonly total_pages: Schema.Int;
    readonly roles: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly name: Schema.String;
        readonly users_count: Schema.Int;
        readonly vertical_access: Schema.optionalKey<Schema.$Record<Schema.String, Schema.String>>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getInvitedUsersList", "GET", "/organization/invited/users", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly users: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.String;
        readonly feature_access: Schema.Struct<{
            readonly conversations: Schema.optionalKey<Schema.String>;
            readonly crm: Schema.optionalKey<Schema.String>;
            readonly marketing: Schema.optionalKey<Schema.String>;
        }>;
        readonly is_owner: Schema.String;
        readonly status: Schema.String;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getUserPermission", "GET", "/organization/user/:email/permissions", Schema.toCodecStringTree<Schema.Struct<{
    readonly email: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly email: Schema.String;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.String;
        readonly permissions: Schema.$Array<Schema.String>;
    }>>;
    readonly status: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"inviteuser", "POST", "/organization/user/invitation/send", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly all_features_access: Schema.Boolean;
    readonly email: Schema.String;
    readonly privileges: Schema.$Array<Schema.Struct<{
        readonly feature: Schema.optionalKey<Schema.Literals<readonly ["email_campaigns", "sms_campaigns", "contacts", "templates", "workflows", "landing_pages", "transactional_emails", "smtp_api", "user_management", "sales_platform", "phone", "conversations", "senders_domains_dedicated_ips", "push_notifications", "companies"]>>;
        readonly permissions: Schema.optionalKey<Schema.$Array<Schema.Literals<readonly ["create_edit_delete", "send_schedule_suspend", "view", "import", "export", "list_and_attributes", "forms", "activate_deactivate", "activate_deactivate_pause", "settings", "schedule_pause", "all", "logs", "access", "assign", "configure", "create_edit_deals", "delete_deals", "manage_others_deals_tasks", "manage_owned_companies", "manage_others_companies", "reports", "senders_management", "domains_management", "dedicated_ips_management", "send", "smtp", "api_keys", "authorized_ips", "none"]>>>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly invoice_id: Schema.optionalKey<Schema.String>;
    readonly status: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"putRevokeUserPermission", "PUT", "/organization/user/invitation/revoke/:email", Schema.toCodecStringTree<Schema.Struct<{
    readonly email: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly credit_notes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly status: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"putresendcancelinvitation", "PUT", "/organization/user/invitation/:action/:email", Schema.toCodecStringTree<Schema.Struct<{
    readonly action: Schema.Literals<readonly ["resend", "cancel"]>;
    readonly email: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly credit_notes: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly status: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateCustomRole", "PUT", "/organization/roles/:roleId", Schema.toCodecStringTree<Schema.Struct<{
    readonly roleId: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
    readonly all_features_access: Schema.optionalKey<Schema.Boolean>;
    readonly privileges: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly feature: Schema.String;
        readonly permissions: Schema.$Array<Schema.String>;
    }>>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class UserGroup extends UserGroup_base {
}
declare const ProcessGroup_base: HttpApiGroup.HttpApiGroup<"process", HttpApiEndpoint.HttpApiEndpoint<"getProcess", "GET", "/processes/:processId", Schema.toCodecStringTree<Schema.Struct<{
    readonly processId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.Literals<readonly ["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]>;
    readonly status: Schema.Literals<readonly ["queued", "in_process", "processing", "completed", "failed", "cancelled"]>;
    readonly info: Schema.optionalKey<Schema.Struct<{
        readonly import: Schema.optionalKey<Schema.Struct<{
            readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        }>>;
    }>>;
    readonly export_url: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getProcesses", "GET", "/processes", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ProcessesGetParametersSort, ProcessesGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.Number;
    readonly processes: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly name: Schema.Literals<readonly ["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]>;
        readonly status: Schema.Literals<readonly ["queued", "in_process", "processing", "completed", "failed", "cancelled"]>;
        readonly info: Schema.optionalKey<Schema.Struct<{
            readonly import: Schema.optionalKey<Schema.Struct<{
                readonly invalid_emails: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_contact_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_ext_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_email_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_phone_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_whatsapp_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
                readonly duplicate_landline_number_id: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
            }>>;
        }>>;
        readonly export_url: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, never, never>, false>;
declare class ProcessGroup extends ProcessGroup_base {
}
declare const ExternalFeedsGroup_base: HttpApiGroup.HttpApiGroup<"externalFeeds", HttpApiEndpoint.HttpApiEndpoint<"createExternalFeed", "POST", "/feeds", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
    readonly url: Schema.String;
    readonly authType: Schema.optionalKey<Schema.suspend<Schema.Codec<FeedsPostRequestBodyContentApplicationJsonSchemaAuthType, FeedsPostRequestBodyContentApplicationJsonSchemaAuthType, never, never>>>;
    readonly username: Schema.optionalKey<Schema.String>;
    readonly password: Schema.optionalKey<Schema.String>;
    readonly token: Schema.optionalKey<Schema.String>;
    readonly maxRetries: Schema.optionalKey<Schema.Number>;
    readonly cache: Schema.optionalKey<Schema.Boolean>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly value: Schema.String;
    }>>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteExternalFeed", "DELETE", "/feeds/:uuid", Schema.toCodecStringTree<Schema.Struct<{
    readonly uuid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAllExternalFeeds", "GET", "/feeds", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly search: Schema.optionalKey<Schema.String>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<FeedsGetParametersSort, FeedsGetParametersSort, never, never>>>;
    readonly authType: Schema.optionalKey<Schema.Literals<readonly ["basic", "token", "noAuth"]>>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.Int;
    readonly feeds: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly name: Schema.String;
        readonly url: Schema.String;
        readonly authType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
        readonly username: Schema.optionalKey<Schema.String>;
        readonly password: Schema.optionalKey<Schema.String>;
        readonly token: Schema.optionalKey<Schema.String>;
        readonly maxRetries: Schema.Int;
        readonly cache: Schema.Boolean;
        readonly headers: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
            readonly name: Schema.String;
            readonly value: Schema.String;
        }>>, Schema.Null]>>;
        readonly createdAt: Schema.String;
        readonly modifiedAt: Schema.String;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getExternalFeedByUUID", "GET", "/feeds/:uuid", Schema.toCodecStringTree<Schema.Struct<{
    readonly uuid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly url: Schema.String;
    readonly authType: Schema.Literals<readonly ["basic", "token", "noAuth"]>;
    readonly username: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly password: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly token: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly headers: Schema.optionalKey<Schema.Union<readonly [Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly value: Schema.String;
    }>>, Schema.Null]>>;
    readonly maxRetries: Schema.Int;
    readonly cache: Schema.Boolean;
    readonly createdAt: Schema.String;
    readonly modifiedAt: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateExternalFeed", "PUT", "/feeds/:uuid", Schema.toCodecStringTree<Schema.Struct<{
    readonly uuid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly url: Schema.optionalKey<Schema.String>;
    readonly authType: Schema.optionalKey<Schema.Literals<readonly ["basic", "token", "noAuth"]>>;
    readonly username: Schema.optionalKey<Schema.String>;
    readonly password: Schema.optionalKey<Schema.String>;
    readonly token: Schema.optionalKey<Schema.String>;
    readonly headers: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly value: Schema.String;
    }>>>;
    readonly maxRetries: Schema.optionalKey<Schema.Int>;
    readonly cache: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class ExternalFeedsGroup extends ExternalFeedsGroup_base {
}
declare const AccountsAndSettings_base: HttpApi.HttpApi<"AccountsAndSettings", typeof SendersGroup | typeof DomainsGroup | typeof WebhooksGroup | typeof AccountGroup | typeof MasterAccountGroup | typeof UserGroup | typeof ProcessGroup | typeof ExternalFeedsGroup>;
export declare class AccountsAndSettings extends AccountsAndSettings_base {
}
export {};
