import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type SendersGetResponsesContentApplicationJsonSchemaSendersItemsIpsItems = { readonly "domain": string, readonly "ip": string, readonly "weight": number }

export const SendersGetResponsesContentApplicationJsonSchemaSendersItemsIpsItems = Schema.Struct({ "domain": Schema.String, "ip": Schema.String, "weight": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "SendersGetResponsesContentApplicationJsonSchemaSendersItemsIpsItems" })

export type SendersGetResponsesContentApplicationJsonSchemaSendersItems = { readonly "active": boolean, readonly "email": string, readonly "id": number, readonly "ips": globalThis.ReadonlyArray<SendersGetResponsesContentApplicationJsonSchemaSendersItemsIpsItems>, readonly "name": string }

export const SendersGetResponsesContentApplicationJsonSchemaSendersItems = Schema.Struct({ "active": Schema.Boolean, "email": Schema.String.annotate({ "format": "email" }), "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "ips": Schema.Array(SendersGetResponsesContentApplicationJsonSchemaSendersItemsIpsItems), "name": Schema.String }).annotate({ "identifier": "SendersGetResponsesContentApplicationJsonSchemaSendersItems" })

export type Senders_getSenders_Response_200 = { readonly "senders"?: globalThis.ReadonlyArray<SendersGetResponsesContentApplicationJsonSchemaSendersItems> }

export const Senders_getSenders_Response_200 = Schema.Struct({ "senders": Schema.optionalKey(Schema.Array(SendersGetResponsesContentApplicationJsonSchemaSendersItems)) }).annotate({ "identifier": "Senders_getSenders_Response_200" })

export type SendersPostRequestBodyContentApplicationJsonSchemaIpsItems = { readonly "domain": string, readonly "ip": string, readonly "weight"?: number }

export const SendersPostRequestBodyContentApplicationJsonSchemaIpsItems = Schema.Struct({ "domain": Schema.String, "ip": Schema.String, "weight": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))) }).annotate({ "identifier": "SendersPostRequestBodyContentApplicationJsonSchemaIpsItems" })

export type Senders_createSender_Response_201 = { readonly "dkimError"?: boolean, readonly "id": number, readonly "spfError"?: boolean }

export const Senders_createSender_Response_201 = Schema.Struct({ "dkimError": Schema.optionalKey(Schema.Boolean), "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "spfError": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "Senders_createSender_Response_201" })

export type SendersSenderIdPutRequestBodyContentApplicationJsonSchemaIpsItems = { readonly "domain": string, readonly "ip": string, readonly "weight"?: number }

export const SendersSenderIdPutRequestBodyContentApplicationJsonSchemaIpsItems = Schema.Struct({ "domain": Schema.String, "ip": Schema.String, "weight": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))) }).annotate({ "identifier": "SendersSenderIdPutRequestBodyContentApplicationJsonSchemaIpsItems" })

export type SendersIpsGetResponsesContentApplicationJsonSchemaIpsItems = { readonly "id": number, readonly "active": boolean, readonly "domain": string, readonly "ip": string }

export const SendersIpsGetResponsesContentApplicationJsonSchemaIpsItems = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "active": Schema.Boolean, "domain": Schema.String, "ip": Schema.String }).annotate({ "identifier": "SendersIpsGetResponsesContentApplicationJsonSchemaIpsItems" })

export type Senders_getIps_Response_200 = { readonly "ips": globalThis.ReadonlyArray<SendersIpsGetResponsesContentApplicationJsonSchemaIpsItems> }

export const Senders_getIps_Response_200 = Schema.Struct({ "ips": Schema.Array(SendersIpsGetResponsesContentApplicationJsonSchemaIpsItems) }).annotate({ "identifier": "Senders_getIps_Response_200" })

export type SendersSenderIdIpsGetResponsesContentApplicationJsonSchemaIpsItems = { readonly "domain": string, readonly "id": number, readonly "ip": string, readonly "weight": number }

export const SendersSenderIdIpsGetResponsesContentApplicationJsonSchemaIpsItems = Schema.Struct({ "domain": Schema.String, "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "ip": Schema.String, "weight": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "SendersSenderIdIpsGetResponsesContentApplicationJsonSchemaIpsItems" })

export type Senders_getIpsFromSender_Response_200 = { readonly "ips": globalThis.ReadonlyArray<SendersSenderIdIpsGetResponsesContentApplicationJsonSchemaIpsItems> }

export const Senders_getIpsFromSender_Response_200 = Schema.Struct({ "ips": Schema.Array(SendersSenderIdIpsGetResponsesContentApplicationJsonSchemaIpsItems) }).annotate({ "identifier": "Senders_getIpsFromSender_Response_200" })

export type SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItemsCreator = { readonly "id": string, readonly "email": string, readonly "creationDate": string }

export const SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItemsCreator = Schema.Struct({ "id": Schema.String, "email": Schema.String, "creationDate": Schema.String.annotate({ "format": "date-time" }) }).annotate({ "identifier": "SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItemsCreator" })

export type SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItems = { readonly "id": string, readonly "domain_name": string, readonly "authenticated": boolean, readonly "verified": boolean, readonly "ip"?: string | null, readonly "provider": string, readonly "creator": SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItemsCreator }

export const SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItems = Schema.Struct({ "id": Schema.String, "domain_name": Schema.String, "authenticated": Schema.Boolean, "verified": Schema.Boolean, "ip": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "provider": Schema.String, "creator": SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItemsCreator }).annotate({ "identifier": "SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItems" })

export type Domains_getDomains_Response_200 = { readonly "domains": globalThis.ReadonlyArray<SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItems>, readonly "count": number, readonly "current_page": number, readonly "total_pages": number }

export const Domains_getDomains_Response_200 = Schema.Struct({ "domains": Schema.Array(SendersDomainsGetResponsesContentApplicationJsonSchemaDomainsItems), "count": Schema.Int, "current_page": Schema.Int, "total_pages": Schema.Int }).annotate({ "identifier": "Domains_getDomains_Response_200" })

export type SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode = { readonly "host_name": string, readonly "type": string, readonly "value": string, readonly "status": boolean }

export const SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode = Schema.Struct({ "host_name": Schema.String, "type": Schema.String, "value": Schema.String, "status": Schema.Boolean }).annotate({ "identifier": "SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode" })

export type SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord = { readonly "host_name": string, readonly "type": string, readonly "value": string, readonly "status": boolean }

export const SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord = Schema.Struct({ "host_name": Schema.String, "type": Schema.String, "value": Schema.String, "status": Schema.Boolean }).annotate({ "identifier": "SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord" })

export type SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord = { readonly "host_name": string, readonly "type": string, readonly "value": string, readonly "status": boolean }

export const SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord = Schema.Struct({ "host_name": Schema.String, "type": Schema.String, "value": Schema.String, "status": Schema.Boolean }).annotate({ "identifier": "SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord" })

export type SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecords = { readonly "brevo_code": SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode, readonly "dkim_record": SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord, readonly "dmarc_record": SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord }

export const SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecords = Schema.Struct({ "brevo_code": SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode, "dkim_record": SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord, "dmarc_record": SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord }).annotate({ "identifier": "SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecords" })

export type Domains_createDomain_Response_200 = { readonly "id": number, readonly "domain_name": string, readonly "domain_provider"?: string, readonly "message": string, readonly "dns_records"?: SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecords }

export const Domains_createDomain_Response_200 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "domain_name": Schema.String, "domain_provider": Schema.optionalKey(Schema.String), "message": Schema.String, "dns_records": Schema.optionalKey(SendersDomainsPostResponsesContentApplicationJsonSchemaDnsRecords) }).annotate({ "identifier": "Domains_createDomain_Response_200" })

export type SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode = { readonly "host_name": string, readonly "type": string, readonly "value": string, readonly "status": boolean }

export const SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode = Schema.Struct({ "host_name": Schema.String, "type": Schema.String, "value": Schema.String, "status": Schema.Boolean }).annotate({ "identifier": "SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode" })

export type SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord = { readonly "host_name": string, readonly "type": string, readonly "value": string, readonly "status": boolean }

export const SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord = Schema.Struct({ "host_name": Schema.String, "type": Schema.String, "value": Schema.String, "status": Schema.Boolean }).annotate({ "identifier": "SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord" })

export type SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord = { readonly "host_name": string, readonly "type": string, readonly "value": string, readonly "status": boolean }

export const SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord = Schema.Struct({ "host_name": Schema.String, "type": Schema.String, "value": Schema.String, "status": Schema.Boolean }).annotate({ "identifier": "SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord" })

export type SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecords = { readonly "brevo_code": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode, readonly "dkim_record": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord, readonly "dmarc_record": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord }

export const SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecords = Schema.Struct({ "brevo_code": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsBrevoCode, "dkim_record": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDkimRecord, "dmarc_record": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecordsDmarcRecord }).annotate({ "identifier": "SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecords" })

export type Domains_getDomainConfiguration_Response_200 = { readonly "domain": string, readonly "verified": boolean, readonly "authenticated": boolean, readonly "dns_records": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecords }

export const Domains_getDomainConfiguration_Response_200 = Schema.Struct({ "domain": Schema.String, "verified": Schema.Boolean, "authenticated": Schema.Boolean, "dns_records": SendersDomainsDomainNameGetResponsesContentApplicationJsonSchemaDnsRecords }).annotate({ "identifier": "Domains_getDomainConfiguration_Response_200" })

export type Domains_deleteDomain_Response_200 = { readonly [x: string]: Schema.Json }

export const Domains_deleteDomain_Response_200 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Domains_deleteDomain_Response_200" })

export type Domains_authenticateDomain_Response_200 = { readonly "domain_name": string, readonly "message": string }

export const Domains_authenticateDomain_Response_200 = Schema.Struct({ "domain_name": Schema.String, "message": Schema.String }).annotate({ "identifier": "Domains_authenticateDomain_Response_200" })

export type WebhooksGetParametersType = "marketing" | "transactional" | "inbound"

export const WebhooksGetParametersType = Schema.Literals(["marketing", "transactional", "inbound"]).annotate({ "default": "transactional", "identifier": "WebhooksGetParametersType" })

export type WebhooksGetParametersSort = "asc" | "desc"

export const WebhooksGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "WebhooksGetParametersSort" })

export type GetWebhookAuth = { readonly [x: string]: Schema.Json }

export const GetWebhookAuth = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "GetWebhookAuth" })

export type GetWebhookHeadersItems = { readonly [x: string]: Schema.Json }

export const GetWebhookHeadersItems = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "GetWebhookHeadersItems" })

export type GetWebhookType = "marketing" | "transactional" | "inbound"

export const GetWebhookType = Schema.Literals(["marketing", "transactional", "inbound"]).annotate({ "identifier": "GetWebhookType" })

export type GetWebhook = { readonly "auth"?: GetWebhookAuth, readonly "batched"?: boolean, readonly "createdAt": string, readonly "description": string, readonly "events": globalThis.ReadonlyArray<string>, readonly "headers"?: globalThis.ReadonlyArray<GetWebhookHeadersItems>, readonly "id": number, readonly "modifiedAt": string, readonly "type": GetWebhookType, readonly "domain"?: string, readonly "url": string }

export const GetWebhook = Schema.Struct({ "auth": Schema.optionalKey(GetWebhookAuth), "batched": Schema.optionalKey(Schema.Boolean), "createdAt": Schema.String, "description": Schema.String, "events": Schema.Array(Schema.String), "headers": Schema.optionalKey(Schema.Array(GetWebhookHeadersItems)), "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "modifiedAt": Schema.String, "type": GetWebhookType, "domain": Schema.optionalKey(Schema.String), "url": Schema.String.annotate({ "format": "url" }) }).annotate({ "identifier": "getWebhook" })

export type Webhooks_getWebhooks_Response_200 = { readonly "webhooks": globalThis.ReadonlyArray<GetWebhook> }

export const Webhooks_getWebhooks_Response_200 = Schema.Struct({ "webhooks": Schema.Array(GetWebhook) }).annotate({ "identifier": "Webhooks_getWebhooks_Response_200" })

export type WebhooksPostRequestBodyContentApplicationJsonSchemaAuth = { readonly "token"?: string, readonly "type"?: string }

export const WebhooksPostRequestBodyContentApplicationJsonSchemaAuth = Schema.Struct({ "token": Schema.optionalKey(Schema.String), "type": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "WebhooksPostRequestBodyContentApplicationJsonSchemaAuth" })

export type WebhooksPostRequestBodyContentApplicationJsonSchemaChannel = "email" | "sms"

export const WebhooksPostRequestBodyContentApplicationJsonSchemaChannel = Schema.Literals(["email", "sms"]).annotate({ "default": "email", "identifier": "WebhooksPostRequestBodyContentApplicationJsonSchemaChannel" })

export type WebhooksPostRequestBodyContentApplicationJsonSchemaEventsItems = "sent" | "hardBounce" | "softBounce" | "blocked" | "spam" | "delivered" | "request" | "click" | "invalid" | "deferred" | "opened" | "uniqueOpened" | "unsubscribed" | "listAddition" | "contactUpdated" | "contactDeleted" | "inboundEmailProcessed" | "reply"

export const WebhooksPostRequestBodyContentApplicationJsonSchemaEventsItems = Schema.Literals(["sent", "hardBounce", "softBounce", "blocked", "spam", "delivered", "request", "click", "invalid", "deferred", "opened", "uniqueOpened", "unsubscribed", "listAddition", "contactUpdated", "contactDeleted", "inboundEmailProcessed", "reply"]).annotate({ "identifier": "WebhooksPostRequestBodyContentApplicationJsonSchemaEventsItems" })

export type WebhooksPostRequestBodyContentApplicationJsonSchemaHeadersItems = { readonly "key"?: string, readonly "value"?: string }

export const WebhooksPostRequestBodyContentApplicationJsonSchemaHeadersItems = Schema.Struct({ "key": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "WebhooksPostRequestBodyContentApplicationJsonSchemaHeadersItems" })

export type WebhooksPostRequestBodyContentApplicationJsonSchemaType = "transactional" | "marketing" | "inbound"

export const WebhooksPostRequestBodyContentApplicationJsonSchemaType = Schema.Literals(["transactional", "marketing", "inbound"]).annotate({ "default": "transactional", "identifier": "WebhooksPostRequestBodyContentApplicationJsonSchemaType" })

export type Webhooks_createWebhook_Response_201 = { readonly "id": number }

export const Webhooks_createWebhook_Response_201 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Webhooks_createWebhook_Response_201" })

export type WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaAuth = { readonly "token"?: string, readonly "type"?: string }

export const WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaAuth = Schema.Struct({ "token": Schema.optionalKey(Schema.String), "type": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaAuth" })

export type WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaEventsItems = "sent" | "hardBounce" | "softBounce" | "blocked" | "spam" | "delivered" | "request" | "click" | "invalid" | "deferred" | "opened" | "uniqueOpened" | "unsubscribed" | "listAddition" | "contactUpdated" | "contactDeleted" | "inboundEmailProcessed" | "reply"

export const WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaEventsItems = Schema.Literals(["sent", "hardBounce", "softBounce", "blocked", "spam", "delivered", "request", "click", "invalid", "deferred", "opened", "uniqueOpened", "unsubscribed", "listAddition", "contactUpdated", "contactDeleted", "inboundEmailProcessed", "reply"]).annotate({ "identifier": "WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaEventsItems" })

export type WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaHeadersItems = { readonly "key"?: string, readonly "value"?: string }

export const WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaHeadersItems = Schema.Struct({ "key": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaHeadersItems" })

export type Webhooks_exportWebhooksHistory_Request = Schema.Json

export const Webhooks_exportWebhooksHistory_Request = Schema.Union([Schema.Json.annotate({ "expected": "JSON value" })], { mode: "oneOf" }).annotate({ "identifier": "Webhooks_exportWebhooksHistory_Request" })

export type Webhooks_exportWebhooksHistory_Response_202 = { readonly "processId": number }

export const Webhooks_exportWebhooksHistory_Response_202 = Schema.Struct({ "processId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Webhooks_exportWebhooksHistory_Response_202" })

export type AccountGetResponsesContentApplicationJsonSchemaAddress = { readonly "city": string, readonly "country": string, readonly "street": string, readonly "zipCode": string }

export const AccountGetResponsesContentApplicationJsonSchemaAddress = Schema.Struct({ "city": Schema.String, "country": Schema.String, "street": Schema.String, "zipCode": Schema.String }).annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaAddress" })

export type AccountGetResponsesContentApplicationJsonSchemaMarketingAutomation = { readonly "enabled": boolean, readonly "key"?: string }

export const AccountGetResponsesContentApplicationJsonSchemaMarketingAutomation = Schema.Struct({ "enabled": Schema.Boolean, "key": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaMarketingAutomation" })

export type AccountGetResponsesContentApplicationJsonSchemaPlanItemsCreditsType = "sendLimit"

export const AccountGetResponsesContentApplicationJsonSchemaPlanItemsCreditsType = Schema.Literal("sendLimit").annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaPlanItemsCreditsType" })

export type AccountGetResponsesContentApplicationJsonSchemaPlanItemsType = "payAsYouGo" | "free" | "subscription" | "sms"

export const AccountGetResponsesContentApplicationJsonSchemaPlanItemsType = Schema.Literals(["payAsYouGo", "free", "subscription", "sms"]).annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaPlanItemsType" })

export type AccountGetResponsesContentApplicationJsonSchemaPlanItems = { readonly "credits": string, readonly "creditsType": AccountGetResponsesContentApplicationJsonSchemaPlanItemsCreditsType, readonly "endDate"?: string, readonly "startDate"?: string, readonly "type": AccountGetResponsesContentApplicationJsonSchemaPlanItemsType }

export const AccountGetResponsesContentApplicationJsonSchemaPlanItems = Schema.Struct({ "credits": Schema.String, "creditsType": AccountGetResponsesContentApplicationJsonSchemaPlanItemsCreditsType, "endDate": Schema.optionalKey(Schema.String), "startDate": Schema.optionalKey(Schema.String), "type": AccountGetResponsesContentApplicationJsonSchemaPlanItemsType }).annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaPlanItems" })

export type AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsPlanCategory = "Marketing" | "Chat" | "CRM"

export const AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsPlanCategory = Schema.Literals(["Marketing", "Chat", "CRM"]).annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsPlanCategory" })

export type AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsStatus = "active" | "inactive"

export const AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsStatus = Schema.Literals(["active", "inactive"]).annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsStatus" })

export type AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsUsers = { readonly "purchasedSeats": string, readonly "usedSeats": string }

export const AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsUsers = Schema.Struct({ "purchasedSeats": Schema.String, "usedSeats": Schema.String }).annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsUsers" })

export type AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItems = { readonly "planCategory": AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsPlanCategory, readonly "planType": string, readonly "name": string, readonly "status": AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsStatus, readonly "startDate"?: string, readonly "endDate"?: string, readonly "users"?: AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsUsers | null, readonly "credits"?: string }

export const AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItems = Schema.Struct({ "planCategory": AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsPlanCategory, "planType": Schema.String, "name": Schema.String, "status": AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsStatus, "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "users": Schema.optionalKey(Schema.Union([AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItemsUsers, Schema.Null], { mode: "oneOf" })), "credits": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItems" })

export type AccountGetResponsesContentApplicationJsonSchemaRelayData = { readonly "port": number, readonly "relay": string, readonly "userName": string }

export const AccountGetResponsesContentApplicationJsonSchemaRelayData = Schema.Struct({ "port": Schema.Int, "relay": Schema.String, "userName": Schema.String.annotate({ "format": "email" }) }).annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaRelayData" })

export type AccountGetResponsesContentApplicationJsonSchemaRelay = { readonly "data": AccountGetResponsesContentApplicationJsonSchemaRelayData, readonly "enabled": boolean }

export const AccountGetResponsesContentApplicationJsonSchemaRelay = Schema.Struct({ "data": AccountGetResponsesContentApplicationJsonSchemaRelayData, "enabled": Schema.Boolean }).annotate({ "identifier": "AccountGetResponsesContentApplicationJsonSchemaRelay" })

export type Account_getAccount_Response_200 = { readonly "organization_id": string, readonly "user_id": number, readonly "enterprise": boolean, readonly "companyName": string, readonly "email": string, readonly "firstName": string, readonly "lastName": string, readonly "address"?: AccountGetResponsesContentApplicationJsonSchemaAddress, readonly "marketingAutomation"?: AccountGetResponsesContentApplicationJsonSchemaMarketingAutomation, readonly "plan": globalThis.ReadonlyArray<AccountGetResponsesContentApplicationJsonSchemaPlanItems>, readonly "planVerticals"?: globalThis.ReadonlyArray<AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItems>, readonly "relay": AccountGetResponsesContentApplicationJsonSchemaRelay }

export const Account_getAccount_Response_200 = Schema.Struct({ "organization_id": Schema.String, "user_id": Schema.Int, "enterprise": Schema.Boolean, "companyName": Schema.String, "email": Schema.String.annotate({ "format": "email" }), "firstName": Schema.String, "lastName": Schema.String, "address": Schema.optionalKey(AccountGetResponsesContentApplicationJsonSchemaAddress), "marketingAutomation": Schema.optionalKey(AccountGetResponsesContentApplicationJsonSchemaMarketingAutomation), "plan": Schema.Array(AccountGetResponsesContentApplicationJsonSchemaPlanItems), "planVerticals": Schema.optionalKey(Schema.Array(AccountGetResponsesContentApplicationJsonSchemaPlanVerticalsItems)), "relay": AccountGetResponsesContentApplicationJsonSchemaRelay }).annotate({ "identifier": "Account_getAccount_Response_200" })

export type OrganizationActivitiesGetResponsesContentApplicationJsonSchemaLogsItems = { readonly "action": string, readonly "date": string, readonly "user_agent": string, readonly "user_email": string, readonly "user_ip": string }

export const OrganizationActivitiesGetResponsesContentApplicationJsonSchemaLogsItems = Schema.Struct({ "action": Schema.String, "date": Schema.String, "user_agent": Schema.String, "user_email": Schema.String, "user_ip": Schema.String }).annotate({ "identifier": "OrganizationActivitiesGetResponsesContentApplicationJsonSchemaLogsItems" })

export type Account_getAccountActivity_Response_200 = { readonly "logs"?: globalThis.ReadonlyArray<OrganizationActivitiesGetResponsesContentApplicationJsonSchemaLogsItems> }

export const Account_getAccountActivity_Response_200 = Schema.Struct({ "logs": Schema.optionalKey(Schema.Array(OrganizationActivitiesGetResponsesContentApplicationJsonSchemaLogsItems)) }).annotate({ "identifier": "Account_getAccountActivity_Response_200" })

export type CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItemsGroupsItems = { readonly "id"?: string, readonly "name"?: string }

export const CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItemsGroupsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItemsGroupsItems" })

export type CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItems = { readonly "active": boolean, readonly "companyName": string, readonly "createdAt": number, readonly "groups": globalThis.ReadonlyArray<CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItemsGroupsItems>, readonly "id": number }

export const CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItems = Schema.Struct({ "active": Schema.Boolean, "companyName": Schema.String, "createdAt": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "groups": Schema.Array(CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItemsGroupsItems), "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItems" })

export type Master_account_getTheListOfAllTheSubAccountsOfTheMasterAccount_Response_200 = { readonly "count"?: number, readonly "subAccounts"?: globalThis.ReadonlyArray<CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItems> }

export const Master_account_getTheListOfAllTheSubAccountsOfTheMasterAccount_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Int), "subAccounts": Schema.optionalKey(Schema.Array(CorporateSubAccountGetResponsesContentApplicationJsonSchemaSubAccountsItems)) }).annotate({ "identifier": "Master_account_getTheListOfAllTheSubAccountsOfTheMasterAccount_Response_200" })

export type CorporateSubAccountPostRequestBodyContentApplicationJsonSchemaLanguage = "en" | "fr" | "it" | "es" | "pt" | "de"

export const CorporateSubAccountPostRequestBodyContentApplicationJsonSchemaLanguage = Schema.Literals(["en", "fr", "it", "es", "pt", "de"]).annotate({ "identifier": "CorporateSubAccountPostRequestBodyContentApplicationJsonSchemaLanguage" })

export type Master_account_createANewSubAccountUnderAMasterAccount_Response_201 = { readonly "id": number }

export const Master_account_createANewSubAccountUnderAMasterAccount_Response_201 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Master_account_createANewSubAccountUnderAMasterAccount_Response_201" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaGroupsItems = { readonly "id"?: string, readonly "name"?: string }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaGroupsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaGroupsItems" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsEmails = { readonly "quantity"?: number, readonly "remaining"?: number }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsEmails = Schema.Struct({ "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "remaining": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsEmails" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsExternalFeeds = { readonly "quantity"?: number, readonly "remaining"?: number }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsExternalFeeds = Schema.Struct({ "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "remaining": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsExternalFeeds" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsSms = { readonly "quantity"?: number, readonly "remaining"?: number }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsSms = Schema.Struct({ "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "remaining": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsSms" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWhatsapp = { readonly "quantity"?: number, readonly "remaining"?: number }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWhatsapp = Schema.Struct({ "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "remaining": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWhatsapp" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWpSubscribers = { readonly "quantity"?: number, readonly "remaining"?: number }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWpSubscribers = Schema.Struct({ "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "remaining": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWpSubscribers" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCredits = { readonly "emails"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsEmails, readonly "externalFeeds"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsExternalFeeds, readonly "sms"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsSms, readonly "whatsapp"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWhatsapp, readonly "wpSubscribers"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWpSubscribers }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCredits = Schema.Struct({ "emails": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsEmails), "externalFeeds": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsExternalFeeds), "sms": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsSms), "whatsapp": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWhatsapp), "wpSubscribers": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCreditsWpSubscribers) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCredits" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesInbox = { readonly "quantity"?: number, readonly "remaining"?: number }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesInbox = Schema.Struct({ "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "remaining": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesInbox" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesLandingPage = { readonly "quantity"?: number, readonly "remaining"?: number }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesLandingPage = Schema.Struct({ "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "remaining": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesLandingPage" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesSalesUsers = { readonly "quantity"?: number, readonly "remaining"?: number }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesSalesUsers = Schema.Struct({ "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "remaining": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesSalesUsers" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesUsers = { readonly "quantity"?: number, readonly "remaining"?: number }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesUsers = Schema.Struct({ "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "remaining": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesUsers" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeatures = { readonly "inbox"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesInbox, readonly "landingPage"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesLandingPage, readonly "salesUsers"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesSalesUsers, readonly "users"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesUsers }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeatures = Schema.Struct({ "inbox": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesInbox), "landingPage": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesLandingPage), "salesUsers": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesSalesUsers), "users": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesUsers) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeatures" })

export type CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfo = { readonly "credits"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCredits, readonly "features"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeatures, readonly "planType"?: string }

export const CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfo = Schema.Struct({ "credits": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoCredits), "features": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfoFeatures), "planType": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfo" })

export type Master_account_getSubAccountDetails_Response_200 = { readonly "companyName"?: string, readonly "email"?: string, readonly "groups"?: globalThis.ReadonlyArray<CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaGroupsItems>, readonly "name"?: string, readonly "planInfo"?: CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfo }

export const Master_account_getSubAccountDetails_Response_200 = Schema.Struct({ "companyName": Schema.optionalKey(Schema.String), "email": Schema.optionalKey(Schema.String), "groups": Schema.optionalKey(Schema.Array(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaGroupsItems)), "name": Schema.optionalKey(Schema.String), "planInfo": Schema.optionalKey(CorporateSubAccountIdGetResponsesContentApplicationJsonSchemaPlanInfo) }).annotate({ "identifier": "Master_account_getSubAccountDetails_Response_200" })

export type CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaCredits = { readonly "email"?: number, readonly "externalFeeds"?: number, readonly "sms"?: string, readonly "whatsapp"?: string, readonly "wpSubscribers"?: number }

export const CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaCredits = Schema.Struct({ "email": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "externalFeeds": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sms": Schema.optionalKey(Schema.String), "whatsapp": Schema.optionalKey(Schema.String), "wpSubscribers": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaCredits" })

export type CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaFeatures = { readonly "inbox"?: number, readonly "landingPage"?: number, readonly "salesUsers"?: number, readonly "users"?: number }

export const CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaFeatures = Schema.Struct({ "inbox": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "landingPage": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "salesUsers": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "users": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaFeatures" })

export type CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaCredits = { readonly "email"?: number, readonly "externalFeeds"?: number, readonly "sms"?: string, readonly "whatsapp"?: string, readonly "wpSubscribers"?: number }

export const CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaCredits = Schema.Struct({ "email": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "externalFeeds": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sms": Schema.optionalKey(Schema.String), "whatsapp": Schema.optionalKey(Schema.String), "wpSubscribers": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaCredits" })

export type CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaFeatures = { readonly "landingPage"?: number, readonly "salesUsers"?: number, readonly "users"?: number }

export const CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaFeatures = Schema.Struct({ "landingPage": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "salesUsers": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "users": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaFeatures" })

export type Master_account_updateSubAccountsPlan_Response_202 = { readonly [x: string]: Schema.Json }

export const Master_account_updateSubAccountsPlan_Response_202 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Master_account_updateSubAccountsPlan_Response_202" })

export type GetSsoToken = { readonly "token": string }

export const GetSsoToken = Schema.Struct({ "token": Schema.String }).annotate({ "identifier": "getSsoToken" })

export type CorporateSubAccountSsoTokenPostRequestBodyContentApplicationJsonSchemaTarget = "automation" | "email_campaign" | "contacts" | "landing_pages" | "email_transactional" | "senders" | "sms_campaign" | "sms_transactional"

export const CorporateSubAccountSsoTokenPostRequestBodyContentApplicationJsonSchemaTarget = Schema.Literals(["automation", "email_campaign", "contacts", "landing_pages", "email_transactional", "senders", "sms_campaign", "sms_transactional"]).annotate({ "identifier": "CorporateSubAccountSsoTokenPostRequestBodyContentApplicationJsonSchemaTarget" })

export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoAddress = { readonly "countryCode"?: string, readonly "locality"?: string, readonly "postalCode"?: string, readonly "stateCode"?: string, readonly "streetAddress"?: string }

export const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoAddress = Schema.Struct({ "countryCode": Schema.optionalKey(Schema.String), "locality": Schema.optionalKey(Schema.String), "postalCode": Schema.optionalKey(Schema.String), "stateCode": Schema.optionalKey(Schema.String), "streetAddress": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoAddress" })

export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoName = { readonly "familyName"?: string, readonly "givenName"?: string }

export const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoName = Schema.Struct({ "familyName": Schema.optionalKey(Schema.String), "givenName": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoName" })

export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfo = { readonly "address"?: CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoAddress, readonly "companyName"?: string, readonly "email"?: string, readonly "name"?: CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoName }

export const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfo = Schema.Struct({ "address": Schema.optionalKey(CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoAddress), "companyName": Schema.optionalKey(Schema.String), "email": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfoName) }).annotate({ "identifier": "CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfo" })

export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesItems = { readonly "name"?: string, readonly "quantity"?: number, readonly "quantityWithOverages"?: number, readonly "remaining"?: number, readonly "unitValue"?: string, readonly "used"?: number, readonly "usedOverages"?: number }

export const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesItems = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "quantityWithOverages": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "remaining": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "unitValue": Schema.optionalKey(Schema.String), "used": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "usedOverages": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesItems" })

export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoPlanPeriod = "month" | "year"

export const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoPlanPeriod = Schema.Literals(["month", "year"]).annotate({ "identifier": "CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoPlanPeriod" })

export type CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfo = { readonly "currencyCode"?: string, readonly "features"?: globalThis.ReadonlyArray<CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesItems>, readonly "nextBillingAt"?: number, readonly "planPeriod"?: CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoPlanPeriod, readonly "price"?: number, readonly "subAccounts"?: number }

export const CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfo = Schema.Struct({ "currencyCode": Schema.optionalKey(Schema.String), "features": Schema.optionalKey(Schema.Array(CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoFeaturesItems)), "nextBillingAt": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "planPeriod": Schema.optionalKey(CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfoPlanPeriod), "price": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "subAccounts": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfo" })

export type Master_account_getTheDetailsOfRequestedMasterAccount_Response_200 = { readonly "billingInfo"?: CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfo, readonly "companyName"?: string, readonly "currencyCode"?: string, readonly "email"?: string, readonly "id"?: number, readonly "planInfo"?: CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfo, readonly "timezone"?: string }

export const Master_account_getTheDetailsOfRequestedMasterAccount_Response_200 = Schema.Struct({ "billingInfo": Schema.optionalKey(CorporateMasterAccountGetResponsesContentApplicationJsonSchemaBillingInfo), "companyName": Schema.optionalKey(Schema.String), "currencyCode": Schema.optionalKey(Schema.String), "email": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "planInfo": Schema.optionalKey(CorporateMasterAccountGetResponsesContentApplicationJsonSchemaPlanInfo), "timezone": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Master_account_getTheDetailsOfRequestedMasterAccount_Response_200" })

export type Master_account_createAnApiKeyForASubAccount_Response_201 = { readonly "key": string, readonly "status": string }

export const Master_account_createAnApiKeyForASubAccount_Response_201 = Schema.Struct({ "key": Schema.String, "status": Schema.String }).annotate({ "identifier": "Master_account_createAnApiKeyForASubAccount_Response_201" })

export type CorporateSubAccountApiKeyAccessMode = "full" | "restricted"

export const CorporateSubAccountApiKeyAccessMode = Schema.Literals(["full", "restricted"]).annotate({ "identifier": "CorporateSubAccountApiKeyAccessMode" })

export type CorporateSubAccountApiKeyPrivilegesItemsAction = "read" | "read_write" | "all" | "none"

export const CorporateSubAccountApiKeyPrivilegesItemsAction = Schema.Literals(["read", "read_write", "all", "none"]).annotate({ "identifier": "CorporateSubAccountApiKeyPrivilegesItemsAction" })

export type CorporateSubAccountApiKeyPrivilegesItems = { readonly "resource"?: string, readonly "action"?: CorporateSubAccountApiKeyPrivilegesItemsAction }

export const CorporateSubAccountApiKeyPrivilegesItems = Schema.Struct({ "resource": Schema.optionalKey(Schema.String), "action": Schema.optionalKey(CorporateSubAccountApiKeyPrivilegesItemsAction) }).annotate({ "identifier": "CorporateSubAccountApiKeyPrivilegesItems" })

export type CorporateSubAccountApiKey = { readonly "key"?: string, readonly "name"?: string, readonly "identifier"?: string | null, readonly "status"?: string, readonly "email"?: string | null, readonly "is_mcp"?: boolean, readonly "mcp_key"?: string | null, readonly "created_date"?: string | null, readonly "updated_date"?: string | null, readonly "last_used_date"?: string | null, readonly "expiry_at"?: string | null, readonly "access_mode"?: CorporateSubAccountApiKeyAccessMode | null, readonly "privileges"?: globalThis.ReadonlyArray<CorporateSubAccountApiKeyPrivilegesItems> | null }

export const CorporateSubAccountApiKey = Schema.Struct({ "key": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String), "identifier": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "status": Schema.optionalKey(Schema.String), "email": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null]).annotate({ "format": "email" })), "is_mcp": Schema.optionalKey(Schema.Boolean), "mcp_key": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "created_date": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null]).annotate({ "format": "date-time" })), "updated_date": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null]).annotate({ "format": "date-time" })), "last_used_date": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null]).annotate({ "format": "date-time" })), "expiry_at": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null]).annotate({ "format": "date-time" })), "access_mode": Schema.optionalKey(Schema.Union([CorporateSubAccountApiKeyAccessMode, Schema.Null], { mode: "oneOf" })), "privileges": Schema.optionalKey(Schema.Union([Schema.Array(CorporateSubAccountApiKeyPrivilegesItems), Schema.Null])) }).annotate({ "identifier": "corporateSubAccountApiKey" })

export type CorporateSubAccountApiKeyList = { readonly "keys"?: globalThis.ReadonlyArray<CorporateSubAccountApiKey>, readonly "count"?: number }

export const CorporateSubAccountApiKeyList = Schema.Struct({ "keys": Schema.optionalKey(Schema.Array(CorporateSubAccountApiKey)), "count": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "corporateSubAccountApiKeyList" })

export type CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaAccessMode = "full" | "restricted"

export const CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaAccessMode = Schema.Literals(["full", "restricted"]).annotate({ "identifier": "CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaAccessMode" })

export type CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction = "read" | "read_write" | "all" | "none"

export const CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction = Schema.Literals(["read", "read_write", "all", "none"]).annotate({ "identifier": "CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction" })

export type CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItems = { readonly "resource"?: string, readonly "action"?: CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction }

export const CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItems = Schema.Struct({ "resource": Schema.optionalKey(Schema.String), "action": Schema.optionalKey(CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction) }).annotate({ "identifier": "CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItems" })

export type CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaAccessMode = "full" | "restricted"

export const CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaAccessMode = Schema.Literals(["full", "restricted"]).annotate({ "identifier": "CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaAccessMode" })

export type CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction = "read" | "read_write" | "all" | "none"

export const CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction = Schema.Literals(["read", "read_write", "all", "none"]).annotate({ "identifier": "CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction" })

export type CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems = { readonly "resource"?: string, readonly "action"?: CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction }

export const CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems = Schema.Struct({ "resource": Schema.optionalKey(Schema.String), "action": Schema.optionalKey(CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsAction) }).annotate({ "identifier": "CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems" })

export type CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaStatus = "active" | "inactive"

export const CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaStatus = Schema.Literals(["active", "inactive"]).annotate({ "identifier": "CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaStatus" })

export type Master_account_deleteSubAccountApiKey_Response_200 = { readonly "status"?: string }

export const Master_account_deleteSubAccountApiKey_Response_200 = Schema.Struct({ "status": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Master_account_deleteSubAccountApiKey_Response_200" })

export type Master_account_createANewGroupOfSubAccounts_Response_201 = { readonly "id"?: string }

export const Master_account_createANewGroupOfSubAccounts_Response_201 = Schema.Struct({ "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Master_account_createANewGroupOfSubAccounts_Response_201" })

export type CorporateIpGetResponsesContentApplicationJsonSchemaItems = { readonly "domain"?: string, readonly "ip"?: string, readonly "transactional"?: boolean }

export const CorporateIpGetResponsesContentApplicationJsonSchemaItems = Schema.Struct({ "domain": Schema.optionalKey(Schema.String), "ip": Schema.optionalKey(Schema.String), "transactional": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "CorporateIpGetResponsesContentApplicationJsonSchemaItems" })

export type Master_account_associateAnIpToSubAccounts_Response_201 = { readonly [x: string]: Schema.Json }

export const Master_account_associateAnIpToSubAccounts_Response_201 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Master_account_associateAnIpToSubAccounts_Response_201" })

export type CorporateGroupIdGetResponsesContentApplicationJsonSchemaGroup = { readonly "createdAt"?: string, readonly "groupName"?: string, readonly "id"?: string }

export const CorporateGroupIdGetResponsesContentApplicationJsonSchemaGroup = Schema.Struct({ "createdAt": Schema.optionalKey(Schema.String), "groupName": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CorporateGroupIdGetResponsesContentApplicationJsonSchemaGroup" })

export type CorporateGroupIdGetResponsesContentApplicationJsonSchemaSubAccountsItems = { readonly "companyName"?: string, readonly "createdAt"?: string, readonly "id"?: number }

export const CorporateGroupIdGetResponsesContentApplicationJsonSchemaSubAccountsItems = Schema.Struct({ "companyName": Schema.optionalKey(Schema.String), "createdAt": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "CorporateGroupIdGetResponsesContentApplicationJsonSchemaSubAccountsItems" })

export type CorporateGroupIdGetResponsesContentApplicationJsonSchemaUsersItems = { readonly "email"?: string, readonly "firstName"?: string, readonly "lastName"?: string }

export const CorporateGroupIdGetResponsesContentApplicationJsonSchemaUsersItems = Schema.Struct({ "email": Schema.optionalKey(Schema.String), "firstName": Schema.optionalKey(Schema.String), "lastName": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CorporateGroupIdGetResponsesContentApplicationJsonSchemaUsersItems" })

export type Master_account_getAGroupDetails_Response_200 = { readonly "group"?: CorporateGroupIdGetResponsesContentApplicationJsonSchemaGroup, readonly "sub-accounts"?: globalThis.ReadonlyArray<CorporateGroupIdGetResponsesContentApplicationJsonSchemaSubAccountsItems>, readonly "users"?: globalThis.ReadonlyArray<CorporateGroupIdGetResponsesContentApplicationJsonSchemaUsersItems> }

export const Master_account_getAGroupDetails_Response_200 = Schema.Struct({ "group": Schema.optionalKey(CorporateGroupIdGetResponsesContentApplicationJsonSchemaGroup), "sub-accounts": Schema.optionalKey(Schema.Array(CorporateGroupIdGetResponsesContentApplicationJsonSchemaSubAccountsItems)), "users": Schema.optionalKey(Schema.Array(CorporateGroupIdGetResponsesContentApplicationJsonSchemaUsersItems)) }).annotate({ "identifier": "Master_account_getAGroupDetails_Response_200" })

export type CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature = "my_plan" | "api" | "user_management" | "app_management" | "sub_organization_groups" | "create_sub_organizations" | "manage_sub_organizations" | "analytics" | "security"

export const CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature = Schema.Literals(["my_plan", "api", "user_management", "app_management", "sub_organization_groups", "create_sub_organizations", "manage_sub_organizations", "analytics", "security"]).annotate({ "identifier": "CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature" })

export type CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems = "all" | "none" | "create" | "edit_delete" | "download_data" | "create_alerts"

export const CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems = Schema.Literals(["all", "none", "create", "edit_delete", "download_data", "create_alerts"]).annotate({ "identifier": "CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems" })

export type CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItems = { readonly "feature"?: CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature, readonly "permissions"?: globalThis.ReadonlyArray<CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems> }

export const CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItems = Schema.Struct({ "feature": Schema.optionalKey(CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature), "permissions": Schema.optionalKey(Schema.Array(CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems)) }).annotate({ "identifier": "CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItems" })

export type Master_account_inviteAdminUser_Response_201 = { readonly "id"?: string }

export const Master_account_inviteAdminUser_Response_201 = Schema.Struct({ "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Master_account_inviteAdminUser_Response_201" })

export type CorporateUserInvitationActionEmailPutParametersAction = "resend" | "cancel"

export const CorporateUserInvitationActionEmailPutParametersAction = Schema.Literals(["resend", "cancel"]).annotate({ "identifier": "CorporateUserInvitationActionEmailPutParametersAction" })

export type Master_account_resendCancelAdminUserInvitation_Response_200 = { readonly "message"?: string }

export const Master_account_resendCancelAdminUserInvitation_Response_200 = Schema.Struct({ "message": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Master_account_resendCancelAdminUserInvitation_Response_200" })

export type CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess = { readonly "analytics"?: globalThis.ReadonlyArray<string>, readonly "api_keys"?: globalThis.ReadonlyArray<string>, readonly "apps_management"?: globalThis.ReadonlyArray<string>, readonly "create_sub_organizations"?: globalThis.ReadonlyArray<string>, readonly "manage_sub_organizations"?: globalThis.ReadonlyArray<string>, readonly "my_plan"?: globalThis.ReadonlyArray<string>, readonly "sub_organization_groups"?: globalThis.ReadonlyArray<string>, readonly "user_management"?: globalThis.ReadonlyArray<string> }

export const CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess = Schema.Struct({ "analytics": Schema.optionalKey(Schema.Array(Schema.String)), "api_keys": Schema.optionalKey(Schema.Array(Schema.String)), "apps_management": Schema.optionalKey(Schema.Array(Schema.String)), "create_sub_organizations": Schema.optionalKey(Schema.Array(Schema.String)), "manage_sub_organizations": Schema.optionalKey(Schema.Array(Schema.String)), "my_plan": Schema.optionalKey(Schema.Array(Schema.String)), "sub_organization_groups": Schema.optionalKey(Schema.Array(Schema.String)), "user_management": Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({ "identifier": "CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess" })

export type CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsGroups = { readonly "id"?: string, readonly "name"?: string }

export const CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsGroups = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsGroups" })

export type CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems = { readonly "email": string, readonly "feature_access": CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess, readonly "groups": CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsGroups, readonly "is_owner": string, readonly "status": string }

export const CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems = Schema.Struct({ "email": Schema.String, "feature_access": CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess, "groups": CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsGroups, "is_owner": Schema.String, "status": Schema.String }).annotate({ "identifier": "CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems" })

export type Master_account_getCorporateInvitedUsersList_Response_200 = { readonly "users"?: globalThis.ReadonlyArray<CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems> }

export const Master_account_getCorporateInvitedUsersList_Response_200 = Schema.Struct({ "users": Schema.optionalKey(Schema.Array(CorporateInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems)) }).annotate({ "identifier": "Master_account_getCorporateInvitedUsersList_Response_200" })

export type CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaFeatureAccess = { readonly "analytics"?: globalThis.ReadonlyArray<string>, readonly "api_keys"?: globalThis.ReadonlyArray<string>, readonly "apps_management"?: globalThis.ReadonlyArray<string>, readonly "create_sub_organizations"?: globalThis.ReadonlyArray<string>, readonly "manage_sub_organizations"?: globalThis.ReadonlyArray<string>, readonly "my_plan"?: globalThis.ReadonlyArray<string>, readonly "sub_organization_groups"?: globalThis.ReadonlyArray<string>, readonly "user_management"?: globalThis.ReadonlyArray<string> }

export const CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaFeatureAccess = Schema.Struct({ "analytics": Schema.optionalKey(Schema.Array(Schema.String)), "api_keys": Schema.optionalKey(Schema.Array(Schema.String)), "apps_management": Schema.optionalKey(Schema.Array(Schema.String)), "create_sub_organizations": Schema.optionalKey(Schema.Array(Schema.String)), "manage_sub_organizations": Schema.optionalKey(Schema.Array(Schema.String)), "my_plan": Schema.optionalKey(Schema.Array(Schema.String)), "sub_organization_groups": Schema.optionalKey(Schema.Array(Schema.String)), "user_management": Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({ "identifier": "CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaFeatureAccess" })

export type CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaGroupsItems = { readonly "id"?: string, readonly "name"?: string }

export const CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaGroupsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaGroupsItems" })

export type Master_account_getCorporateUserPermission_Response_200 = { readonly "email": string, readonly "feature_access": CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaFeatureAccess, readonly "groups": globalThis.ReadonlyArray<CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaGroupsItems>, readonly "status": string }

export const Master_account_getCorporateUserPermission_Response_200 = Schema.Struct({ "email": Schema.String, "feature_access": CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaFeatureAccess, "groups": Schema.Array(CorporateUserEmailPermissionsGetResponsesContentApplicationJsonSchemaGroupsItems), "status": Schema.String }).annotate({ "identifier": "Master_account_getCorporateUserPermission_Response_200" })

export type CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature = "user_management" | "api" | "my_plan" | "apps_management" | "analytics" | "sub_organization_groups" | "create_sub_organizations" | "manage_sub_organizations" | "security"

export const CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature = Schema.Literals(["user_management", "api", "my_plan", "apps_management", "analytics", "sub_organization_groups", "create_sub_organizations", "manage_sub_organizations", "security"]).annotate({ "identifier": "CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature" })

export type CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems = "all" | "none" | "create" | "edit_delete" | "create_alerts" | "download_data" | "my_looks" | "explore_create"

export const CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems = Schema.Literals(["all", "none", "create", "edit_delete", "create_alerts", "download_data", "my_looks", "explore_create"]).annotate({ "identifier": "CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems" })

export type CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItems = { readonly "feature"?: CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature, readonly "permissions"?: globalThis.ReadonlyArray<CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems> }

export const CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItems = Schema.Struct({ "feature": Schema.optionalKey(CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsFeature), "permissions": Schema.optionalKey(Schema.Array(CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItemsPermissionsItems)) }).annotate({ "identifier": "CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItems" })

export type CorporateGroupsGetResponsesContentApplicationJsonSchemaItems = { readonly "groupName"?: string, readonly "id"?: string }

export const CorporateGroupsGetResponsesContentApplicationJsonSchemaItems = Schema.Struct({ "groupName": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CorporateGroupsGetResponsesContentApplicationJsonSchemaItems" })

export type OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess = { readonly "conversations"?: string, readonly "crm"?: string, readonly "marketing"?: string }

export const OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess = Schema.Struct({ "conversations": Schema.optionalKey(Schema.String), "crm": Schema.optionalKey(Schema.String), "marketing": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess" })

export type OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems = { readonly "email": string, readonly "feature_access": OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess, readonly "is_owner": string, readonly "status": string }

export const OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems = Schema.Struct({ "email": Schema.String, "feature_access": OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItemsFeatureAccess, "is_owner": Schema.String, "status": Schema.String }).annotate({ "identifier": "OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems" })

export type User_getInvitedUsersList_Response_200 = { readonly "users"?: globalThis.ReadonlyArray<OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems> }

export const User_getInvitedUsersList_Response_200 = Schema.Struct({ "users": Schema.optionalKey(Schema.Array(OrganizationInvitedUsersGetResponsesContentApplicationJsonSchemaUsersItems)) }).annotate({ "identifier": "User_getInvitedUsersList_Response_200" })

export type OrganizationUserEmailPermissionsGetResponsesContentApplicationJsonSchemaPrivilegesItems = { readonly "feature": string, readonly "permissions": globalThis.ReadonlyArray<string> }

export const OrganizationUserEmailPermissionsGetResponsesContentApplicationJsonSchemaPrivilegesItems = Schema.Struct({ "feature": Schema.String, "permissions": Schema.Array(Schema.String) }).annotate({ "identifier": "OrganizationUserEmailPermissionsGetResponsesContentApplicationJsonSchemaPrivilegesItems" })

export type User_getUserPermission_Response_200 = { readonly "email": string, readonly "privileges": globalThis.ReadonlyArray<OrganizationUserEmailPermissionsGetResponsesContentApplicationJsonSchemaPrivilegesItems>, readonly "status": string }

export const User_getUserPermission_Response_200 = Schema.Struct({ "email": Schema.String, "privileges": Schema.Array(OrganizationUserEmailPermissionsGetResponsesContentApplicationJsonSchemaPrivilegesItems), "status": Schema.String }).annotate({ "identifier": "User_getUserPermission_Response_200" })

export type User_putRevokeUserPermission_Response_200 = { readonly "credit_notes"?: globalThis.ReadonlyArray<string>, readonly "status": string }

export const User_putRevokeUserPermission_Response_200 = Schema.Struct({ "credit_notes": Schema.optionalKey(Schema.Array(Schema.String)), "status": Schema.String }).annotate({ "identifier": "User_putRevokeUserPermission_Response_200" })

export type OrganizationUserInvitationActionEmailPutParametersAction = "resend" | "cancel"

export const OrganizationUserInvitationActionEmailPutParametersAction = Schema.Literals(["resend", "cancel"]).annotate({ "identifier": "OrganizationUserInvitationActionEmailPutParametersAction" })

export type User_putresendcancelinvitation_Response_200 = { readonly "credit_notes"?: globalThis.ReadonlyArray<string>, readonly "status": string }

export const User_putresendcancelinvitation_Response_200 = Schema.Struct({ "credit_notes": Schema.optionalKey(Schema.Array(Schema.String)), "status": Schema.String }).annotate({ "identifier": "User_putresendcancelinvitation_Response_200" })

export type InviteuserPrivilegesItemsFeature = "email_campaigns" | "sms_campaigns" | "contacts" | "templates" | "workflows" | "landing_pages" | "transactional_emails" | "smtp_api" | "user_management" | "sales_platform" | "phone" | "conversations" | "senders_domains_dedicated_ips" | "push_notifications" | "companies"

export const InviteuserPrivilegesItemsFeature = Schema.Literals(["email_campaigns", "sms_campaigns", "contacts", "templates", "workflows", "landing_pages", "transactional_emails", "smtp_api", "user_management", "sales_platform", "phone", "conversations", "senders_domains_dedicated_ips", "push_notifications", "companies"]).annotate({ "identifier": "InviteuserPrivilegesItemsFeature" })

export type InviteuserPrivilegesItemsPermissionsItems = "create_edit_delete" | "send_schedule_suspend" | "view" | "import" | "export" | "list_and_attributes" | "forms" | "activate_deactivate" | "activate_deactivate_pause" | "settings" | "schedule_pause" | "all" | "logs" | "access" | "assign" | "configure" | "create_edit_deals" | "delete_deals" | "manage_others_deals_tasks" | "manage_owned_companies" | "manage_others_companies" | "reports" | "senders_management" | "domains_management" | "dedicated_ips_management" | "send" | "smtp" | "api_keys" | "authorized_ips" | "none"

export const InviteuserPrivilegesItemsPermissionsItems = Schema.Literals(["create_edit_delete", "send_schedule_suspend", "view", "import", "export", "list_and_attributes", "forms", "activate_deactivate", "activate_deactivate_pause", "settings", "schedule_pause", "all", "logs", "access", "assign", "configure", "create_edit_deals", "delete_deals", "manage_others_deals_tasks", "manage_owned_companies", "manage_others_companies", "reports", "senders_management", "domains_management", "dedicated_ips_management", "send", "smtp", "api_keys", "authorized_ips", "none"]).annotate({ "identifier": "InviteuserPrivilegesItemsPermissionsItems" })

export type InviteuserPrivilegesItems = { readonly "feature"?: InviteuserPrivilegesItemsFeature, readonly "permissions"?: globalThis.ReadonlyArray<InviteuserPrivilegesItemsPermissionsItems> }

export const InviteuserPrivilegesItems = Schema.Struct({ "feature": Schema.optionalKey(InviteuserPrivilegesItemsFeature), "permissions": Schema.optionalKey(Schema.Array(InviteuserPrivilegesItemsPermissionsItems)) }).annotate({ "identifier": "InviteuserPrivilegesItems" })

export type Inviteuser = { readonly "all_features_access": boolean, readonly "email": string, readonly "privileges": globalThis.ReadonlyArray<InviteuserPrivilegesItems> }

export const Inviteuser = Schema.Struct({ "all_features_access": Schema.Boolean, "email": Schema.String.annotate({ "format": "email" }), "privileges": Schema.Array(InviteuserPrivilegesItems) }).annotate({ "identifier": "inviteuser" })

export type User_inviteuser_Response_200 = { readonly "invoice_id"?: string, readonly "status": string }

export const User_inviteuser_Response_200 = Schema.Struct({ "invoice_id": Schema.optionalKey(Schema.String), "status": Schema.String }).annotate({ "identifier": "User_inviteuser_Response_200" })

export type User_EditUserPermission_Response_200 = { readonly "credit_notes"?: globalThis.ReadonlyArray<string>, readonly "invoice_id"?: string, readonly "status": string }

export const User_EditUserPermission_Response_200 = Schema.Struct({ "credit_notes": Schema.optionalKey(Schema.Array(Schema.String)), "invoice_id": Schema.optionalKey(Schema.String), "status": Schema.String }).annotate({ "identifier": "User_EditUserPermission_Response_200" })

export type OrganizationRolesGetResponsesContentApplicationJsonSchemaRolesItems = { readonly "id": string, readonly "name": string, readonly "users_count": number, readonly "vertical_access"?: { readonly [x: string]: string } }

export const OrganizationRolesGetResponsesContentApplicationJsonSchemaRolesItems = Schema.Struct({ "id": Schema.String, "name": Schema.String, "users_count": Schema.Int, "vertical_access": Schema.optionalKey(Schema.Record(Schema.String, Schema.String)) }).annotate({ "identifier": "OrganizationRolesGetResponsesContentApplicationJsonSchemaRolesItems" })

export type User_getCustomRoles_Response_200 = { readonly "count": number, readonly "current_page": number, readonly "total_pages": number, readonly "roles": globalThis.ReadonlyArray<OrganizationRolesGetResponsesContentApplicationJsonSchemaRolesItems> }

export const User_getCustomRoles_Response_200 = Schema.Struct({ "count": Schema.Int, "current_page": Schema.Int, "total_pages": Schema.Int, "roles": Schema.Array(OrganizationRolesGetResponsesContentApplicationJsonSchemaRolesItems) }).annotate({ "identifier": "User_getCustomRoles_Response_200" })

export type OrganizationRolesPostRequestBodyContentApplicationJsonSchemaPrivilegesItems = { readonly "feature": string, readonly "permissions": globalThis.ReadonlyArray<string> }

export const OrganizationRolesPostRequestBodyContentApplicationJsonSchemaPrivilegesItems = Schema.Struct({ "feature": Schema.String, "permissions": Schema.Array(Schema.String) }).annotate({ "identifier": "OrganizationRolesPostRequestBodyContentApplicationJsonSchemaPrivilegesItems" })

export type User_createCustomRole_Response_201 = { readonly "id": string }

export const User_createCustomRole_Response_201 = Schema.Struct({ "id": Schema.String }).annotate({ "identifier": "User_createCustomRole_Response_201" })

export type OrganizationRolesRoleIdGetResponsesContentApplicationJsonSchemaPrivilegesItems = { readonly "feature": string, readonly "permissions": globalThis.ReadonlyArray<string> }

export const OrganizationRolesRoleIdGetResponsesContentApplicationJsonSchemaPrivilegesItems = Schema.Struct({ "feature": Schema.String, "permissions": Schema.Array(Schema.String) }).annotate({ "identifier": "OrganizationRolesRoleIdGetResponsesContentApplicationJsonSchemaPrivilegesItems" })

export type User_getCustomRole_Response_200 = { readonly "id": string, readonly "name": string, readonly "users_count": number, readonly "privileges": globalThis.ReadonlyArray<OrganizationRolesRoleIdGetResponsesContentApplicationJsonSchemaPrivilegesItems> }

export const User_getCustomRole_Response_200 = Schema.Struct({ "id": Schema.String, "name": Schema.String, "users_count": Schema.Int, "privileges": Schema.Array(OrganizationRolesRoleIdGetResponsesContentApplicationJsonSchemaPrivilegesItems) }).annotate({ "identifier": "User_getCustomRole_Response_200" })

export type OrganizationRolesRoleIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems = { readonly "feature": string, readonly "permissions": globalThis.ReadonlyArray<string> }

export const OrganizationRolesRoleIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems = Schema.Struct({ "feature": Schema.String, "permissions": Schema.Array(Schema.String) }).annotate({ "identifier": "OrganizationRolesRoleIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems" })

export type ProcessesGetParametersSort = "asc" | "desc"

export const ProcessesGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "ProcessesGetParametersSort" })

export type ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsName = "IMPORTUSER" | "SEARCH_EXPORT_USERS" | "TRANS-CALC" | "TRANS-GLOBAL-CALC" | "CAMPAIGN_PROCESSING" | "LIST_EXPORT" | "CONTACT_EXPORT"

export const ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsName = Schema.Literals(["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]).annotate({ "identifier": "ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsName" })

export type ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsStatus = "queued" | "in_process" | "processing" | "completed" | "failed" | "cancelled"

export const ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsStatus = Schema.Literals(["queued", "in_process", "processing", "completed", "failed", "cancelled"]).annotate({ "identifier": "ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsStatus" })

export type ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfoImport = { readonly "invalid_emails"?: string | null, readonly "duplicate_contact_id"?: string | null, readonly "duplicate_ext_id"?: string | null, readonly "duplicate_email_id"?: string | null, readonly "duplicate_phone_id"?: string | null, readonly "duplicate_whatsapp_id"?: string | null, readonly "duplicate_landline_number_id"?: string | null }

export const ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfoImport = Schema.Struct({ "invalid_emails": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_contact_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_ext_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_email_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_phone_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_whatsapp_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_landline_number_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])) }).annotate({ "identifier": "ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfoImport" })

export type ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfo = { readonly "import"?: ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfoImport }

export const ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfo = Schema.Struct({ "import": Schema.optionalKey(ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfoImport) }).annotate({ "identifier": "ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfo" })

export type ProcessesGetResponsesContentApplicationJsonSchemaProcessesItems = { readonly "id": number, readonly "name": ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsName, readonly "status": ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsStatus, readonly "info"?: ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfo, readonly "export_url"?: string }

export const ProcessesGetResponsesContentApplicationJsonSchemaProcessesItems = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsName, "status": ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsStatus, "info": Schema.optionalKey(ProcessesGetResponsesContentApplicationJsonSchemaProcessesItemsInfo), "export_url": Schema.optionalKey(Schema.String.annotate({ "format": "url" })) }).annotate({ "identifier": "ProcessesGetResponsesContentApplicationJsonSchemaProcessesItems" })

export type Process_getProcesses_Response_200 = { readonly "count": number, readonly "processes": globalThis.ReadonlyArray<ProcessesGetResponsesContentApplicationJsonSchemaProcessesItems> }

export const Process_getProcesses_Response_200 = Schema.Struct({ "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "processes": Schema.Array(ProcessesGetResponsesContentApplicationJsonSchemaProcessesItems) }).annotate({ "identifier": "Process_getProcesses_Response_200" })

export type ProcessesProcessIdGetResponsesContentApplicationJsonSchemaName = "IMPORTUSER" | "SEARCH_EXPORT_USERS" | "TRANS-CALC" | "TRANS-GLOBAL-CALC" | "CAMPAIGN_PROCESSING" | "LIST_EXPORT" | "CONTACT_EXPORT"

export const ProcessesProcessIdGetResponsesContentApplicationJsonSchemaName = Schema.Literals(["IMPORTUSER", "SEARCH_EXPORT_USERS", "TRANS-CALC", "TRANS-GLOBAL-CALC", "CAMPAIGN_PROCESSING", "LIST_EXPORT", "CONTACT_EXPORT"]).annotate({ "identifier": "ProcessesProcessIdGetResponsesContentApplicationJsonSchemaName" })

export type ProcessesProcessIdGetResponsesContentApplicationJsonSchemaStatus = "queued" | "in_process" | "processing" | "completed" | "failed" | "cancelled"

export const ProcessesProcessIdGetResponsesContentApplicationJsonSchemaStatus = Schema.Literals(["queued", "in_process", "processing", "completed", "failed", "cancelled"]).annotate({ "identifier": "ProcessesProcessIdGetResponsesContentApplicationJsonSchemaStatus" })

export type ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfoImport = { readonly "invalid_emails"?: string | null, readonly "duplicate_contact_id"?: string | null, readonly "duplicate_ext_id"?: string | null, readonly "duplicate_email_id"?: string | null, readonly "duplicate_phone_id"?: string | null, readonly "duplicate_whatsapp_id"?: string | null, readonly "duplicate_landline_number_id"?: string | null }

export const ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfoImport = Schema.Struct({ "invalid_emails": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_contact_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_ext_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_email_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_phone_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_whatsapp_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "duplicate_landline_number_id": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])) }).annotate({ "identifier": "ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfoImport" })

export type ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfo = { readonly "import"?: ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfoImport }

export const ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfo = Schema.Struct({ "import": Schema.optionalKey(ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfoImport) }).annotate({ "identifier": "ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfo" })

export type Process_getProcess_Response_200 = { readonly "id": number, readonly "name": ProcessesProcessIdGetResponsesContentApplicationJsonSchemaName, readonly "status": ProcessesProcessIdGetResponsesContentApplicationJsonSchemaStatus, readonly "info"?: ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfo, readonly "export_url"?: string }

export const Process_getProcess_Response_200 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": ProcessesProcessIdGetResponsesContentApplicationJsonSchemaName, "status": ProcessesProcessIdGetResponsesContentApplicationJsonSchemaStatus, "info": Schema.optionalKey(ProcessesProcessIdGetResponsesContentApplicationJsonSchemaInfo), "export_url": Schema.optionalKey(Schema.String.annotate({ "format": "url" })) }).annotate({ "identifier": "Process_getProcess_Response_200" })

export type FeedsGetParametersSort = "asc" | "desc"

export const FeedsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "FeedsGetParametersSort" })

export type FeedsGetParametersAuthType = "basic" | "token" | "noAuth"

export const FeedsGetParametersAuthType = Schema.Literals(["basic", "token", "noAuth"]).annotate({ "identifier": "FeedsGetParametersAuthType" })

export type FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsAuthType = "basic" | "token" | "noAuth"

export const FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsAuthType = Schema.Literals(["basic", "token", "noAuth"]).annotate({ "identifier": "FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsAuthType" })

export type FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsHeadersItems = { readonly "name": string, readonly "value": string }

export const FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsHeadersItems = Schema.Struct({ "name": Schema.String, "value": Schema.String }).annotate({ "identifier": "FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsHeadersItems" })

export type FeedsGetResponsesContentApplicationJsonSchemaFeedsItems = { readonly "id": string, readonly "name": string, readonly "url": string, readonly "authType": FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsAuthType, readonly "username"?: string, readonly "password"?: string, readonly "token"?: string, readonly "maxRetries": number, readonly "cache": boolean, readonly "headers"?: globalThis.ReadonlyArray<FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsHeadersItems> | null, readonly "createdAt": string, readonly "modifiedAt": string }

export const FeedsGetResponsesContentApplicationJsonSchemaFeedsItems = Schema.Struct({ "id": Schema.String.annotate({ "format": "uuidv4" }), "name": Schema.String, "url": Schema.String.annotate({ "format": "url" }), "authType": FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsAuthType, "username": Schema.optionalKey(Schema.String), "password": Schema.optionalKey(Schema.String), "token": Schema.optionalKey(Schema.String), "maxRetries": Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(5).annotate({ "expected": "a value less than or equal to 5" })), "cache": Schema.Boolean, "headers": Schema.optionalKey(Schema.Union([Schema.Array(FeedsGetResponsesContentApplicationJsonSchemaFeedsItemsHeadersItems), Schema.Null])), "createdAt": Schema.String.annotate({ "format": "date-time" }), "modifiedAt": Schema.String.annotate({ "format": "date-time" }) }).annotate({ "identifier": "FeedsGetResponsesContentApplicationJsonSchemaFeedsItems" })

export type External_Feeds_getAllExternalFeeds_Response_200 = { readonly "count": number, readonly "feeds": globalThis.ReadonlyArray<FeedsGetResponsesContentApplicationJsonSchemaFeedsItems> }

export const External_Feeds_getAllExternalFeeds_Response_200 = Schema.Struct({ "count": Schema.Int, "feeds": Schema.Array(FeedsGetResponsesContentApplicationJsonSchemaFeedsItems) }).annotate({ "identifier": "External_Feeds_getAllExternalFeeds_Response_200" })

export type FeedsPostRequestBodyContentApplicationJsonSchemaAuthType = "basic" | "token" | "noAuth"

export const FeedsPostRequestBodyContentApplicationJsonSchemaAuthType = Schema.Literals(["basic", "token", "noAuth"]).annotate({ "default": "noAuth", "identifier": "FeedsPostRequestBodyContentApplicationJsonSchemaAuthType" })

export type FeedsPostRequestBodyContentApplicationJsonSchemaHeadersItems = { readonly "name": string, readonly "value": string }

export const FeedsPostRequestBodyContentApplicationJsonSchemaHeadersItems = Schema.Struct({ "name": Schema.String, "value": Schema.String }).annotate({ "identifier": "FeedsPostRequestBodyContentApplicationJsonSchemaHeadersItems" })

export type External_Feeds_createExternalFeed_Response_201 = { readonly "id": string }

export const External_Feeds_createExternalFeed_Response_201 = Schema.Struct({ "id": Schema.String.annotate({ "format": "uuidv4" }) }).annotate({ "identifier": "External_Feeds_createExternalFeed_Response_201" })

export type FeedsUuidGetResponsesContentApplicationJsonSchemaAuthType = "basic" | "token" | "noAuth"

export const FeedsUuidGetResponsesContentApplicationJsonSchemaAuthType = Schema.Literals(["basic", "token", "noAuth"]).annotate({ "identifier": "FeedsUuidGetResponsesContentApplicationJsonSchemaAuthType" })

export type FeedsUuidGetResponsesContentApplicationJsonSchemaHeadersItems = { readonly "name": string, readonly "value": string }

export const FeedsUuidGetResponsesContentApplicationJsonSchemaHeadersItems = Schema.Struct({ "name": Schema.String, "value": Schema.String }).annotate({ "identifier": "FeedsUuidGetResponsesContentApplicationJsonSchemaHeadersItems" })

export type External_Feeds_getExternalFeedByUUID_Response_200 = { readonly "id": string, readonly "name": string, readonly "url": string, readonly "authType": FeedsUuidGetResponsesContentApplicationJsonSchemaAuthType, readonly "username"?: string | null, readonly "password"?: string | null, readonly "token"?: string | null, readonly "headers"?: globalThis.ReadonlyArray<FeedsUuidGetResponsesContentApplicationJsonSchemaHeadersItems> | null, readonly "maxRetries": number, readonly "cache": boolean, readonly "createdAt": string, readonly "modifiedAt": string }

export const External_Feeds_getExternalFeedByUUID_Response_200 = Schema.Struct({ "id": Schema.String.annotate({ "format": "uuidv4" }), "name": Schema.String, "url": Schema.String.annotate({ "format": "url" }), "authType": FeedsUuidGetResponsesContentApplicationJsonSchemaAuthType, "username": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "password": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "token": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "headers": Schema.optionalKey(Schema.Union([Schema.Array(FeedsUuidGetResponsesContentApplicationJsonSchemaHeadersItems), Schema.Null])), "maxRetries": Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(5).annotate({ "expected": "a value less than or equal to 5" })), "cache": Schema.Boolean, "createdAt": Schema.String.annotate({ "format": "date-time" }), "modifiedAt": Schema.String.annotate({ "format": "date-time" }) }).annotate({ "identifier": "External_Feeds_getExternalFeedByUUID_Response_200" })

export type FeedsUuidPutRequestBodyContentApplicationJsonSchemaAuthType = "basic" | "token" | "noAuth"

export const FeedsUuidPutRequestBodyContentApplicationJsonSchemaAuthType = Schema.Literals(["basic", "token", "noAuth"]).annotate({ "identifier": "FeedsUuidPutRequestBodyContentApplicationJsonSchemaAuthType" })

export type FeedsUuidPutRequestBodyContentApplicationJsonSchemaHeadersItems = { readonly "name": string, readonly "value": string }

export const FeedsUuidPutRequestBodyContentApplicationJsonSchemaHeadersItems = Schema.Struct({ "name": Schema.String, "value": Schema.String }).annotate({ "identifier": "FeedsUuidPutRequestBodyContentApplicationJsonSchemaHeadersItems" })

export type SendersGetSendersQuery = { readonly "ip"?: string, readonly "domain"?: string }

export const SendersGetSendersQuery = Schema.Struct({ "ip": Schema.optionalKey(Schema.String), "domain": Schema.optionalKey(Schema.String) })

export type SendersGetSenders200 = Senders_getSenders_Response_200

export const SendersGetSenders200 = Senders_getSenders_Response_200

export type SendersCreateSenderRequestJson = { readonly "email": string, readonly "ips"?: globalThis.ReadonlyArray<SendersPostRequestBodyContentApplicationJsonSchemaIpsItems>, readonly "name": string }

export const SendersCreateSenderRequestJson = Schema.Struct({ "email": Schema.String.annotate({ "format": "email" }), "ips": Schema.optionalKey(Schema.Array(SendersPostRequestBodyContentApplicationJsonSchemaIpsItems)), "name": Schema.String })

export type SendersCreateSender201 = Senders_createSender_Response_201

export const SendersCreateSender201 = Senders_createSender_Response_201

export type SendersUpdateSenderPathParams = { readonly "senderId": number }

export const SendersUpdateSenderPathParams = Schema.Struct({ "senderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SendersUpdateSenderRequestJson = { readonly "email"?: string, readonly "ips"?: globalThis.ReadonlyArray<SendersSenderIdPutRequestBodyContentApplicationJsonSchemaIpsItems>, readonly "name"?: string }

export const SendersUpdateSenderRequestJson = Schema.Struct({ "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "ips": Schema.optionalKey(Schema.Array(SendersSenderIdPutRequestBodyContentApplicationJsonSchemaIpsItems)), "name": Schema.optionalKey(Schema.String) })

export type SendersUpdateSender204 = { readonly [x: string]: Schema.Json }

export const SendersUpdateSender204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SendersDeleteSenderPathParams = { readonly "senderId": number }

export const SendersDeleteSenderPathParams = Schema.Struct({ "senderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SendersDeleteSender204 = { readonly [x: string]: Schema.Json }

export const SendersDeleteSender204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SendersValidateSenderByOTPPathParams = { readonly "senderId": number }

export const SendersValidateSenderByOTPPathParams = Schema.Struct({ "senderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SendersValidateSenderByOTPRequestJson = { readonly "otp": number }

export const SendersValidateSenderByOTPRequestJson = Schema.Struct({ "otp": Schema.Int.check(Schema.isGreaterThanOrEqualTo(100000).annotate({ "expected": "a value greater than or equal to 100000" })).check(Schema.isLessThanOrEqualTo(999999).annotate({ "expected": "a value less than or equal to 999999" })) })

export type SendersValidateSenderByOTP204 = { readonly [x: string]: Schema.Json }

export const SendersValidateSenderByOTP204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SendersGetIps200 = Senders_getIps_Response_200

export const SendersGetIps200 = Senders_getIps_Response_200

export type SendersGetIpsFromSenderPathParams = { readonly "senderId": number }

export const SendersGetIpsFromSenderPathParams = Schema.Struct({ "senderId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type SendersGetIpsFromSender200 = Senders_getIpsFromSender_Response_200

export const SendersGetIpsFromSender200 = Senders_getIpsFromSender_Response_200

export type DomainsGetDomains200 = Domains_getDomains_Response_200

export const DomainsGetDomains200 = Domains_getDomains_Response_200

export type DomainsCreateDomainRequestJson = { readonly "name": string }

export const DomainsCreateDomainRequestJson = Schema.Struct({ "name": Schema.String.annotate({ "format": "hostname" }) })

export type DomainsCreateDomain200 = Domains_createDomain_Response_200

export const DomainsCreateDomain200 = Domains_createDomain_Response_200

export type DomainsGetDomainConfigurationPathParams = { readonly "domainName": string }

export const DomainsGetDomainConfigurationPathParams = Schema.Struct({ "domainName": Schema.String })

export type DomainsGetDomainConfiguration200 = Domains_getDomainConfiguration_Response_200

export const DomainsGetDomainConfiguration200 = Domains_getDomainConfiguration_Response_200

export type DomainsDeleteDomainPathParams = { readonly "domainName": string }

export const DomainsDeleteDomainPathParams = Schema.Struct({ "domainName": Schema.String })

export type DomainsDeleteDomain200 = Domains_deleteDomain_Response_200

export const DomainsDeleteDomain200 = Domains_deleteDomain_Response_200

export type DomainsAuthenticateDomainPathParams = { readonly "domainName": string }

export const DomainsAuthenticateDomainPathParams = Schema.Struct({ "domainName": Schema.String })

export type DomainsAuthenticateDomain200 = Domains_authenticateDomain_Response_200

export const DomainsAuthenticateDomain200 = Domains_authenticateDomain_Response_200

export type WebhooksGetWebhooksQuery = { readonly "type"?: WebhooksGetParametersType, readonly "sort"?: WebhooksGetParametersSort }

export const WebhooksGetWebhooksQuery = Schema.Struct({ "type": Schema.optionalKey(Schema.suspend((): Schema.Codec<WebhooksGetParametersType> => WebhooksGetParametersType).annotate({ "default": "transactional" })), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<WebhooksGetParametersSort> => WebhooksGetParametersSort).annotate({ "default": "desc" })) })

export type WebhooksGetWebhooks200 = Webhooks_getWebhooks_Response_200

export const WebhooksGetWebhooks200 = Webhooks_getWebhooks_Response_200

export type WebhooksCreateWebhookRequestJson = { readonly "auth"?: WebhooksPostRequestBodyContentApplicationJsonSchemaAuth, readonly "batched"?: boolean, readonly "channel"?: WebhooksPostRequestBodyContentApplicationJsonSchemaChannel, readonly "description"?: string, readonly "domain"?: string, readonly "events"?: globalThis.ReadonlyArray<WebhooksPostRequestBodyContentApplicationJsonSchemaEventsItems>, readonly "headers"?: globalThis.ReadonlyArray<WebhooksPostRequestBodyContentApplicationJsonSchemaHeadersItems>, readonly "type"?: WebhooksPostRequestBodyContentApplicationJsonSchemaType, readonly "url": string }

export const WebhooksCreateWebhookRequestJson = Schema.Struct({ "auth": Schema.optionalKey(WebhooksPostRequestBodyContentApplicationJsonSchemaAuth), "batched": Schema.optionalKey(Schema.Boolean), "channel": Schema.optionalKey(Schema.suspend((): Schema.Codec<WebhooksPostRequestBodyContentApplicationJsonSchemaChannel> => WebhooksPostRequestBodyContentApplicationJsonSchemaChannel).annotate({ "default": "email" })), "description": Schema.optionalKey(Schema.String), "domain": Schema.optionalKey(Schema.String), "events": Schema.optionalKey(Schema.Array(WebhooksPostRequestBodyContentApplicationJsonSchemaEventsItems)), "headers": Schema.optionalKey(Schema.Array(WebhooksPostRequestBodyContentApplicationJsonSchemaHeadersItems)), "type": Schema.optionalKey(Schema.suspend((): Schema.Codec<WebhooksPostRequestBodyContentApplicationJsonSchemaType> => WebhooksPostRequestBodyContentApplicationJsonSchemaType).annotate({ "default": "transactional" })), "url": Schema.String.annotate({ "format": "url" }) })

export type WebhooksCreateWebhook201 = Webhooks_createWebhook_Response_201

export const WebhooksCreateWebhook201 = Webhooks_createWebhook_Response_201

export type WebhooksGetWebhookPathParams = { readonly "webhookId": number }

export const WebhooksGetWebhookPathParams = Schema.Struct({ "webhookId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type WebhooksGetWebhook200 = GetWebhook

export const WebhooksGetWebhook200 = GetWebhook

export type WebhooksUpdateWebhookPathParams = { readonly "webhookId": number }

export const WebhooksUpdateWebhookPathParams = Schema.Struct({ "webhookId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type WebhooksUpdateWebhookRequestJson = { readonly "auth"?: WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaAuth, readonly "batched"?: boolean, readonly "description"?: string, readonly "domain"?: string, readonly "events"?: globalThis.ReadonlyArray<WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaEventsItems>, readonly "headers"?: globalThis.ReadonlyArray<WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaHeadersItems>, readonly "url"?: string }

export const WebhooksUpdateWebhookRequestJson = Schema.Struct({ "auth": Schema.optionalKey(WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaAuth), "batched": Schema.optionalKey(Schema.Boolean), "description": Schema.optionalKey(Schema.String), "domain": Schema.optionalKey(Schema.String), "events": Schema.optionalKey(Schema.Array(WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaEventsItems)), "headers": Schema.optionalKey(Schema.Array(WebhooksWebhookIdPutRequestBodyContentApplicationJsonSchemaHeadersItems)), "url": Schema.optionalKey(Schema.String.annotate({ "format": "url" })) })

export type WebhooksUpdateWebhook204 = { readonly [x: string]: Schema.Json }

export const WebhooksUpdateWebhook204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type WebhooksDeleteWebhookPathParams = { readonly "webhookId": number }

export const WebhooksDeleteWebhookPathParams = Schema.Struct({ "webhookId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type WebhooksDeleteWebhook204 = { readonly [x: string]: Schema.Json }

export const WebhooksDeleteWebhook204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type WebhooksExportWebhooksHistoryRequestJson = Webhooks_exportWebhooksHistory_Request

export const WebhooksExportWebhooksHistoryRequestJson = Webhooks_exportWebhooksHistory_Request

export type WebhooksExportWebhooksHistory202 = Webhooks_exportWebhooksHistory_Response_202

export const WebhooksExportWebhooksHistory202 = Webhooks_exportWebhooksHistory_Response_202

export type AccountGetAccount200 = Account_getAccount_Response_200

export const AccountGetAccount200 = Account_getAccount_Response_200

export type AccountGetAccountActivityQuery = { readonly "startDate"?: string, readonly "endDate"?: string, readonly "email"?: string, readonly "limit"?: number, readonly "offset"?: number }

export const AccountGetAccountActivityQuery = Schema.Struct({ "startDate": Schema.optionalKey(Schema.String), "endDate": Schema.optionalKey(Schema.String), "email": Schema.optionalKey(Schema.String), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) })

export type AccountGetAccountActivity200 = Account_getAccountActivity_Response_200

export const AccountGetAccountActivity200 = Account_getAccountActivity_Response_200

export type MasterAccountGetTheListOfAllTheSubAccountsOfTheMasterAccountQuery = { readonly "offset": number, readonly "limit": number }

export const MasterAccountGetTheListOfAllTheSubAccountsOfTheMasterAccountQuery = Schema.Struct({ "offset": Schema.Int, "limit": Schema.Int })

export type MasterAccountGetTheListOfAllTheSubAccountsOfTheMasterAccount200 = Master_account_getTheListOfAllTheSubAccountsOfTheMasterAccount_Response_200

export const MasterAccountGetTheListOfAllTheSubAccountsOfTheMasterAccount200 = Master_account_getTheListOfAllTheSubAccountsOfTheMasterAccount_Response_200

export type MasterAccountCreateANewSubAccountUnderAMasterAccountRequestJson = { readonly "companyName": string, readonly "email": string, readonly "groupIds"?: globalThis.ReadonlyArray<string>, readonly "language"?: CorporateSubAccountPostRequestBodyContentApplicationJsonSchemaLanguage, readonly "timezone"?: string }

export const MasterAccountCreateANewSubAccountUnderAMasterAccountRequestJson = Schema.Struct({ "companyName": Schema.String, "email": Schema.String, "groupIds": Schema.optionalKey(Schema.Array(Schema.String)), "language": Schema.optionalKey(CorporateSubAccountPostRequestBodyContentApplicationJsonSchemaLanguage), "timezone": Schema.optionalKey(Schema.String) })

export type MasterAccountCreateANewSubAccountUnderAMasterAccount201 = Master_account_createANewSubAccountUnderAMasterAccount_Response_201

export const MasterAccountCreateANewSubAccountUnderAMasterAccount201 = Master_account_createANewSubAccountUnderAMasterAccount_Response_201

export type MasterAccountGetSubAccountDetailsPathParams = { readonly "id": number }

export const MasterAccountGetSubAccountDetailsPathParams = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type MasterAccountGetSubAccountDetails200 = Master_account_getSubAccountDetails_Response_200

export const MasterAccountGetSubAccountDetails200 = Master_account_getSubAccountDetails_Response_200

export type MasterAccountDeleteASubAccountPathParams = { readonly "id": number }

export const MasterAccountDeleteASubAccountPathParams = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type MasterAccountDeleteASubAccount204 = { readonly [x: string]: Schema.Json }

export const MasterAccountDeleteASubAccount204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type MasterAccountUpdateSubAccountPlanPathParams = { readonly "id": number }

export const MasterAccountUpdateSubAccountPlanPathParams = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type MasterAccountUpdateSubAccountPlanRequestJson = { readonly "credits"?: CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaCredits, readonly "features"?: CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaFeatures }

export const MasterAccountUpdateSubAccountPlanRequestJson = Schema.Struct({ "credits": Schema.optionalKey(CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaCredits), "features": Schema.optionalKey(CorporateSubAccountIdPlanPutRequestBodyContentApplicationJsonSchemaFeatures) })

export type MasterAccountUpdateSubAccountPlan204 = { readonly [x: string]: Schema.Json }

export const MasterAccountUpdateSubAccountPlan204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type MasterAccountUpdateSubAccountsPlanRequestJson = { readonly "credits"?: CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaCredits, readonly "features"?: CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaFeatures, readonly "subAccountIds"?: globalThis.ReadonlyArray<number> }

export const MasterAccountUpdateSubAccountsPlanRequestJson = Schema.Struct({ "credits": Schema.optionalKey(CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaCredits), "features": Schema.optionalKey(CorporateSubAccountsPlanPutRequestBodyContentApplicationJsonSchemaFeatures), "subAccountIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))) })

export type MasterAccountUpdateSubAccountsPlan202 = Master_account_updateSubAccountsPlan_Response_202

export const MasterAccountUpdateSubAccountsPlan202 = Master_account_updateSubAccountsPlan_Response_202

export type MasterAccountGenerateSsoTokenToAccessAdminAccountRequestJson = { readonly "email": string }

export const MasterAccountGenerateSsoTokenToAccessAdminAccountRequestJson = Schema.Struct({ "email": Schema.String })

export type MasterAccountGenerateSsoTokenToAccessAdminAccount200 = GetSsoToken

export const MasterAccountGenerateSsoTokenToAccessAdminAccount200 = GetSsoToken

export type MasterAccountGenerateSsoTokenToAccessSubAccountRequestJson = { readonly "email"?: string, readonly "id": number, readonly "target"?: CorporateSubAccountSsoTokenPostRequestBodyContentApplicationJsonSchemaTarget, readonly "url"?: string }

export const MasterAccountGenerateSsoTokenToAccessSubAccountRequestJson = Schema.Struct({ "email": Schema.optionalKey(Schema.String), "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "target": Schema.optionalKey(CorporateSubAccountSsoTokenPostRequestBodyContentApplicationJsonSchemaTarget), "url": Schema.optionalKey(Schema.String) })

export type MasterAccountGenerateSsoTokenToAccessSubAccount200 = GetSsoToken

export const MasterAccountGenerateSsoTokenToAccessSubAccount200 = GetSsoToken

export type MasterAccountGetTheDetailsOfRequestedMasterAccount200 = Master_account_getTheDetailsOfRequestedMasterAccount_Response_200

export const MasterAccountGetTheDetailsOfRequestedMasterAccount200 = Master_account_getTheDetailsOfRequestedMasterAccount_Response_200

export type MasterAccountCreateAnApiKeyForASubAccountRequestJson = { readonly "id": number, readonly "name": string }

export const MasterAccountCreateAnApiKeyForASubAccountRequestJson = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": Schema.String })

export type MasterAccountCreateAnApiKeyForASubAccount201 = Master_account_createAnApiKeyForASubAccount_Response_201

export const MasterAccountCreateAnApiKeyForASubAccount201 = Master_account_createAnApiKeyForASubAccount_Response_201

export type MasterAccountListSubAccountApiKeysPathParams = { readonly "subAccountId": number }

export const MasterAccountListSubAccountApiKeysPathParams = Schema.Struct({ "subAccountId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type MasterAccountListSubAccountApiKeys200 = CorporateSubAccountApiKeyList

export const MasterAccountListSubAccountApiKeys200 = CorporateSubAccountApiKeyList

export type MasterAccountCreateSubAccountApiKeyPathParams = { readonly "subAccountId": number }

export const MasterAccountCreateSubAccountApiKeyPathParams = Schema.Struct({ "subAccountId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type MasterAccountCreateSubAccountApiKeyRequestJson = { readonly "name": string, readonly "expiry_at"?: string | null, readonly "access_mode"?: CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaAccessMode, readonly "privileges"?: globalThis.ReadonlyArray<CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItems> }

export const MasterAccountCreateSubAccountApiKeyRequestJson = Schema.Struct({ "name": Schema.String.check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" })).check(Schema.isMaxCodePoints(100).annotate({ "expected": "a string with at most 100 code points" })), "expiry_at": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null]).annotate({ "format": "date-time" })), "access_mode": Schema.optionalKey(CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaAccessMode), "privileges": Schema.optionalKey(Schema.Array(CorporateSubAccountSubAccountIdKeyPostRequestBodyContentApplicationJsonSchemaPrivilegesItems)) })

export type MasterAccountCreateSubAccountApiKey200 = CorporateSubAccountApiKey

export const MasterAccountCreateSubAccountApiKey200 = CorporateSubAccountApiKey

export type MasterAccountGetSubAccountApiKeyPathParams = { readonly "subAccountId": number, readonly "keyId": string }

export const MasterAccountGetSubAccountApiKeyPathParams = Schema.Struct({ "subAccountId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "keyId": Schema.String.check(Schema.isMinCodePoints(6).annotate({ "expected": "a string with at least 6 code points" })).check(Schema.isMaxCodePoints(6).annotate({ "expected": "a string with at most 6 code points" })).check(Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9]{6}$", "u")).annotate({ "expected": "a string matching the RegExp ^[A-Za-z0-9]{6}$" })) })

export type MasterAccountGetSubAccountApiKey200 = CorporateSubAccountApiKey

export const MasterAccountGetSubAccountApiKey200 = CorporateSubAccountApiKey

export type MasterAccountUpdateSubAccountApiKeyPathParams = { readonly "subAccountId": number, readonly "keyId": string }

export const MasterAccountUpdateSubAccountApiKeyPathParams = Schema.Struct({ "subAccountId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "keyId": Schema.String.check(Schema.isMinCodePoints(6).annotate({ "expected": "a string with at least 6 code points" })).check(Schema.isMaxCodePoints(6).annotate({ "expected": "a string with at most 6 code points" })).check(Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9]{6}$", "u")).annotate({ "expected": "a string matching the RegExp ^[A-Za-z0-9]{6}$" })) })

export type MasterAccountUpdateSubAccountApiKeyRequestJson = { readonly "name"?: string, readonly "expiry_at"?: string, readonly "access_mode"?: CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaAccessMode, readonly "privileges"?: globalThis.ReadonlyArray<CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems>, readonly "status"?: CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaStatus }

export const MasterAccountUpdateSubAccountApiKeyRequestJson = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "expiry_at": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "access_mode": Schema.optionalKey(CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaAccessMode), "privileges": Schema.optionalKey(Schema.Array(CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems)), "status": Schema.optionalKey(CorporateSubAccountSubAccountIdKeyKeyIdPutRequestBodyContentApplicationJsonSchemaStatus) })

export type MasterAccountUpdateSubAccountApiKey200 = CorporateSubAccountApiKey

export const MasterAccountUpdateSubAccountApiKey200 = CorporateSubAccountApiKey

export type MasterAccountDeleteSubAccountApiKeyPathParams = { readonly "subAccountId": number, readonly "keyId": string }

export const MasterAccountDeleteSubAccountApiKeyPathParams = Schema.Struct({ "subAccountId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "keyId": Schema.String.check(Schema.isMinCodePoints(6).annotate({ "expected": "a string with at least 6 code points" })).check(Schema.isMaxCodePoints(6).annotate({ "expected": "a string with at most 6 code points" })).check(Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9]{6}$", "u")).annotate({ "expected": "a string matching the RegExp ^[A-Za-z0-9]{6}$" })) })

export type MasterAccountDeleteSubAccountApiKey200 = Master_account_deleteSubAccountApiKey_Response_200

export const MasterAccountDeleteSubAccountApiKey200 = Master_account_deleteSubAccountApiKey_Response_200

export type MasterAccountEnableDisableSubAccountApplicationSPathParams = { readonly "id": number }

export const MasterAccountEnableDisableSubAccountApplicationSPathParams = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type MasterAccountEnableDisableSubAccountApplicationSRequestJson = { readonly "analytics"?: boolean, readonly "automation"?: boolean, readonly "conversations"?: boolean, readonly "crm"?: boolean, readonly "email-campaigns"?: boolean, readonly "facebook-ads"?: boolean, readonly "inbox"?: boolean, readonly "landing-pages"?: boolean, readonly "meetings"?: boolean, readonly "sms-campaigns"?: boolean, readonly "transactional-emails"?: boolean, readonly "transactional-sms"?: boolean, readonly "web-push"?: boolean, readonly "whatsapp"?: boolean }

export const MasterAccountEnableDisableSubAccountApplicationSRequestJson = Schema.Struct({ "analytics": Schema.optionalKey(Schema.Boolean), "automation": Schema.optionalKey(Schema.Boolean), "conversations": Schema.optionalKey(Schema.Boolean), "crm": Schema.optionalKey(Schema.Boolean), "email-campaigns": Schema.optionalKey(Schema.Boolean), "facebook-ads": Schema.optionalKey(Schema.Boolean), "inbox": Schema.optionalKey(Schema.Boolean), "landing-pages": Schema.optionalKey(Schema.Boolean), "meetings": Schema.optionalKey(Schema.Boolean), "sms-campaigns": Schema.optionalKey(Schema.Boolean), "transactional-emails": Schema.optionalKey(Schema.Boolean), "transactional-sms": Schema.optionalKey(Schema.Boolean), "web-push": Schema.optionalKey(Schema.Boolean), "whatsapp": Schema.optionalKey(Schema.Boolean) })

export type MasterAccountEnableDisableSubAccountApplicationS204 = { readonly [x: string]: Schema.Json }

export const MasterAccountEnableDisableSubAccountApplicationS204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type MasterAccountCreateANewGroupOfSubAccountsRequestJson = { readonly "groupName": string, readonly "subAccountIds"?: globalThis.ReadonlyArray<number> }

export const MasterAccountCreateANewGroupOfSubAccountsRequestJson = Schema.Struct({ "groupName": Schema.String, "subAccountIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))) })

export type MasterAccountCreateANewGroupOfSubAccounts201 = Master_account_createANewGroupOfSubAccounts_Response_201

export const MasterAccountCreateANewGroupOfSubAccounts201 = Master_account_createANewGroupOfSubAccounts_Response_201

export type MasterAccountListOfAllIPs200 = globalThis.ReadonlyArray<CorporateIpGetResponsesContentApplicationJsonSchemaItems>

export const MasterAccountListOfAllIPs200 = Schema.Array(CorporateIpGetResponsesContentApplicationJsonSchemaItems)

export type MasterAccountAssociateAnIpToSubAccountsRequestJson = { readonly "ids": globalThis.ReadonlyArray<number>, readonly "ip": string }

export const MasterAccountAssociateAnIpToSubAccountsRequestJson = Schema.Struct({ "ids": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "ip": Schema.String })

export type MasterAccountAssociateAnIpToSubAccounts201 = Master_account_associateAnIpToSubAccounts_Response_201

export const MasterAccountAssociateAnIpToSubAccounts201 = Master_account_associateAnIpToSubAccounts_Response_201

export type MasterAccountDissociateAnIpToSubAccountsRequestJson = { readonly "ids": globalThis.ReadonlyArray<number>, readonly "ip": string }

export const MasterAccountDissociateAnIpToSubAccountsRequestJson = Schema.Struct({ "ids": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "ip": Schema.String })

export type MasterAccountDissociateAnIpToSubAccounts204 = { readonly [x: string]: Schema.Json }

export const MasterAccountDissociateAnIpToSubAccounts204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type MasterAccountGetAGroupDetailsPathParams = { readonly "id": string }

export const MasterAccountGetAGroupDetailsPathParams = Schema.Struct({ "id": Schema.String })

export type MasterAccountGetAGroupDetails200 = Master_account_getAGroupDetails_Response_200

export const MasterAccountGetAGroupDetails200 = Master_account_getAGroupDetails_Response_200

export type MasterAccountUpdateAGroupOfSubAccountsPathParams = { readonly "id": string }

export const MasterAccountUpdateAGroupOfSubAccountsPathParams = Schema.Struct({ "id": Schema.String })

export type MasterAccountUpdateAGroupOfSubAccountsRequestJson = { readonly "groupName"?: string, readonly "subAccountIds"?: globalThis.ReadonlyArray<number> }

export const MasterAccountUpdateAGroupOfSubAccountsRequestJson = Schema.Struct({ "groupName": Schema.optionalKey(Schema.String), "subAccountIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))) })

export type MasterAccountUpdateAGroupOfSubAccounts204 = { readonly [x: string]: Schema.Json }

export const MasterAccountUpdateAGroupOfSubAccounts204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type MasterAccountDeleteAGroupPathParams = { readonly "id": string }

export const MasterAccountDeleteAGroupPathParams = Schema.Struct({ "id": Schema.String })

export type MasterAccountDeleteAGroup204 = { readonly [x: string]: Schema.Json }

export const MasterAccountDeleteAGroup204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type MasterAccountDeleteSubAccountFromGroupPathParams = { readonly "groupId": string }

export const MasterAccountDeleteSubAccountFromGroupPathParams = Schema.Struct({ "groupId": Schema.String })

export type MasterAccountDeleteSubAccountFromGroupRequestJson = { readonly "subAccountIds": globalThis.ReadonlyArray<number> }

export const MasterAccountDeleteSubAccountFromGroupRequestJson = Schema.Struct({ "subAccountIds": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) })

export type MasterAccountDeleteSubAccountFromGroup204 = { readonly [x: string]: Schema.Json }

export const MasterAccountDeleteSubAccountFromGroup204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type MasterAccountInviteAdminUserRequestJson = { readonly "all_features_access": boolean, readonly "email": string, readonly "groupIds"?: globalThis.ReadonlyArray<string>, readonly "privileges": globalThis.ReadonlyArray<CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItems> }

export const MasterAccountInviteAdminUserRequestJson = Schema.Struct({ "all_features_access": Schema.Boolean, "email": Schema.String.annotate({ "format": "email" }), "groupIds": Schema.optionalKey(Schema.Array(Schema.String)), "privileges": Schema.Array(CorporateUserInvitationSendPostRequestBodyContentApplicationJsonSchemaPrivilegesItems) })

export type MasterAccountInviteAdminUser201 = Master_account_inviteAdminUser_Response_201

export const MasterAccountInviteAdminUser201 = Master_account_inviteAdminUser_Response_201

export type MasterAccountResendCancelAdminUserInvitationPathParams = { readonly "action": CorporateUserInvitationActionEmailPutParametersAction, readonly "email": string }

export const MasterAccountResendCancelAdminUserInvitationPathParams = Schema.Struct({ "action": CorporateUserInvitationActionEmailPutParametersAction, "email": Schema.String })

export type MasterAccountResendCancelAdminUserInvitation200 = Master_account_resendCancelAdminUserInvitation_Response_200

export const MasterAccountResendCancelAdminUserInvitation200 = Master_account_resendCancelAdminUserInvitation_Response_200

export type MasterAccountRevokeAnAdminUserPathParams = { readonly "email": string }

export const MasterAccountRevokeAnAdminUserPathParams = Schema.Struct({ "email": Schema.String })

export type MasterAccountRevokeAnAdminUser204 = { readonly [x: string]: Schema.Json }

export const MasterAccountRevokeAnAdminUser204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type MasterAccountGetCorporateInvitedUsersListQuery = { readonly "type"?: string, readonly "offset"?: number, readonly "limit"?: number }

export const MasterAccountGetCorporateInvitedUsersListQuery = Schema.Struct({ "type": Schema.optionalKey(Schema.String), "offset": Schema.optionalKey(Schema.Int), "limit": Schema.optionalKey(Schema.Int) })

export type MasterAccountGetCorporateInvitedUsersList200 = Master_account_getCorporateInvitedUsersList_Response_200

export const MasterAccountGetCorporateInvitedUsersList200 = Master_account_getCorporateInvitedUsersList_Response_200

export type MasterAccountGetCorporateUserPermissionPathParams = { readonly "email": string }

export const MasterAccountGetCorporateUserPermissionPathParams = Schema.Struct({ "email": Schema.String })

export type MasterAccountGetCorporateUserPermission200 = Master_account_getCorporateUserPermission_Response_200

export const MasterAccountGetCorporateUserPermission200 = Master_account_getCorporateUserPermission_Response_200

export type MasterAccountChangeAdminUserPermissionsPathParams = { readonly "email": string }

export const MasterAccountChangeAdminUserPermissionsPathParams = Schema.Struct({ "email": Schema.String })

export type MasterAccountChangeAdminUserPermissionsRequestJson = { readonly "all_features_access": boolean, readonly "privileges": globalThis.ReadonlyArray<CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItems> }

export const MasterAccountChangeAdminUserPermissionsRequestJson = Schema.Struct({ "all_features_access": Schema.Boolean, "privileges": Schema.Array(CorporateUserEmailPermissionsPutRequestBodyContentApplicationJsonSchemaPrivilegesItems) })

export type MasterAccountChangeAdminUserPermissions204 = { readonly [x: string]: Schema.Json }

export const MasterAccountChangeAdminUserPermissions204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type MasterAccountGetSubAccountGroups200 = globalThis.ReadonlyArray<CorporateGroupsGetResponsesContentApplicationJsonSchemaItems>

export const MasterAccountGetSubAccountGroups200 = Schema.Array(CorporateGroupsGetResponsesContentApplicationJsonSchemaItems)

export type UserGetInvitedUsersList200 = User_getInvitedUsersList_Response_200

export const UserGetInvitedUsersList200 = User_getInvitedUsersList_Response_200

export type UserGetUserPermissionPathParams = { readonly "email": string }

export const UserGetUserPermissionPathParams = Schema.Struct({ "email": Schema.String })

export type UserGetUserPermission200 = User_getUserPermission_Response_200

export const UserGetUserPermission200 = User_getUserPermission_Response_200

export type UserPutRevokeUserPermissionPathParams = { readonly "email": string }

export const UserPutRevokeUserPermissionPathParams = Schema.Struct({ "email": Schema.String })

export type UserPutRevokeUserPermission200 = User_putRevokeUserPermission_Response_200

export const UserPutRevokeUserPermission200 = User_putRevokeUserPermission_Response_200

export type UserPutresendcancelinvitationPathParams = { readonly "action": OrganizationUserInvitationActionEmailPutParametersAction, readonly "email": string }

export const UserPutresendcancelinvitationPathParams = Schema.Struct({ "action": OrganizationUserInvitationActionEmailPutParametersAction, "email": Schema.String })

export type UserPutresendcancelinvitation200 = User_putresendcancelinvitation_Response_200

export const UserPutresendcancelinvitation200 = User_putresendcancelinvitation_Response_200

export type UserInviteuserRequestJson = Inviteuser

export const UserInviteuserRequestJson = Inviteuser

export type UserInviteuser200 = User_inviteuser_Response_200

export const UserInviteuser200 = User_inviteuser_Response_200

export type UserEditUserPermissionRequestJson = Inviteuser

export const UserEditUserPermissionRequestJson = Inviteuser

export type UserEditUserPermission200 = User_EditUserPermission_Response_200

export const UserEditUserPermission200 = User_EditUserPermission_Response_200

export type UserGetCustomRolesQuery = { readonly "page"?: number, readonly "limit"?: number, readonly "search"?: string }

export const UserGetCustomRolesQuery = Schema.Struct({ "page": Schema.optionalKey(Schema.Number.annotate({ "default": 1 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(500).annotate({ "expected": "a value less than or equal to 500" }))), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(500).annotate({ "expected": "a value less than or equal to 500" }))), "search": Schema.optionalKey(Schema.String) })

export type UserGetCustomRoles200 = User_getCustomRoles_Response_200

export const UserGetCustomRoles200 = User_getCustomRoles_Response_200

export type UserCreateCustomRoleRequestJson = { readonly "name": string, readonly "all_features_access"?: boolean, readonly "privileges"?: globalThis.ReadonlyArray<OrganizationRolesPostRequestBodyContentApplicationJsonSchemaPrivilegesItems> }

export const UserCreateCustomRoleRequestJson = Schema.Struct({ "name": Schema.String.check(Schema.isMaxCodePoints(256).annotate({ "expected": "a string with at most 256 code points" })), "all_features_access": Schema.optionalKey(Schema.Boolean), "privileges": Schema.optionalKey(Schema.Array(OrganizationRolesPostRequestBodyContentApplicationJsonSchemaPrivilegesItems)) })

export type UserCreateCustomRole201 = User_createCustomRole_Response_201

export const UserCreateCustomRole201 = User_createCustomRole_Response_201

export type UserGetCustomRolePathParams = { readonly "roleId": string }

export const UserGetCustomRolePathParams = Schema.Struct({ "roleId": Schema.String })

export type UserGetCustomRole200 = User_getCustomRole_Response_200

export const UserGetCustomRole200 = User_getCustomRole_Response_200

export type UserUpdateCustomRolePathParams = { readonly "roleId": string }

export const UserUpdateCustomRolePathParams = Schema.Struct({ "roleId": Schema.String })

export type UserUpdateCustomRoleRequestJson = { readonly "name": string, readonly "all_features_access"?: boolean, readonly "privileges"?: globalThis.ReadonlyArray<OrganizationRolesRoleIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems> }

export const UserUpdateCustomRoleRequestJson = Schema.Struct({ "name": Schema.String.check(Schema.isMaxCodePoints(256).annotate({ "expected": "a string with at most 256 code points" })), "all_features_access": Schema.optionalKey(Schema.Boolean), "privileges": Schema.optionalKey(Schema.Array(OrganizationRolesRoleIdPutRequestBodyContentApplicationJsonSchemaPrivilegesItems)) })

export type UserUpdateCustomRole204 = { readonly [x: string]: Schema.Json }

export const UserUpdateCustomRole204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type UserDeleteCustomRolePathParams = { readonly "roleId": string }

export const UserDeleteCustomRolePathParams = Schema.Struct({ "roleId": Schema.String })

export type UserDeleteCustomRole204 = { readonly [x: string]: Schema.Json }

export const UserDeleteCustomRole204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ProcessGetProcessesQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: ProcessesGetParametersSort }

export const ProcessGetProcessesQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(50).annotate({ "expected": "a value less than or equal to 50" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<ProcessesGetParametersSort> => ProcessesGetParametersSort).annotate({ "default": "desc" })) })

export type ProcessGetProcesses200 = Process_getProcesses_Response_200

export const ProcessGetProcesses200 = Process_getProcesses_Response_200

export type ProcessGetProcessPathParams = { readonly "processId": number }

export const ProcessGetProcessPathParams = Schema.Struct({ "processId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) })

export type ProcessGetProcess200 = Process_getProcess_Response_200

export const ProcessGetProcess200 = Process_getProcess_Response_200

export type ExternalFeedsGetAllExternalFeedsQuery = { readonly "search"?: string, readonly "startDate"?: string, readonly "endDate"?: string, readonly "sort"?: FeedsGetParametersSort, readonly "authType"?: FeedsGetParametersAuthType, readonly "limit"?: number, readonly "offset"?: number }

export const ExternalFeedsGetAllExternalFeedsQuery = Schema.Struct({ "search": Schema.optionalKey(Schema.String), "startDate": Schema.optionalKey(Schema.String.annotate({ "format": "date" })), "endDate": Schema.optionalKey(Schema.String.annotate({ "format": "date" })), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<FeedsGetParametersSort> => FeedsGetParametersSort).annotate({ "default": "desc" })), "authType": Schema.optionalKey(FeedsGetParametersAuthType), "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(500).annotate({ "expected": "a value less than or equal to 500" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) })

export type ExternalFeedsGetAllExternalFeeds200 = External_Feeds_getAllExternalFeeds_Response_200

export const ExternalFeedsGetAllExternalFeeds200 = External_Feeds_getAllExternalFeeds_Response_200

export type ExternalFeedsCreateExternalFeedRequestJson = { readonly "name": string, readonly "url": string, readonly "authType"?: FeedsPostRequestBodyContentApplicationJsonSchemaAuthType, readonly "username"?: string, readonly "password"?: string, readonly "token"?: string, readonly "maxRetries"?: number, readonly "cache"?: boolean, readonly "headers"?: globalThis.ReadonlyArray<FeedsPostRequestBodyContentApplicationJsonSchemaHeadersItems> }

export const ExternalFeedsCreateExternalFeedRequestJson = Schema.Struct({ "name": Schema.String, "url": Schema.String.annotate({ "format": "url" }), "authType": Schema.optionalKey(Schema.suspend((): Schema.Codec<FeedsPostRequestBodyContentApplicationJsonSchemaAuthType> => FeedsPostRequestBodyContentApplicationJsonSchemaAuthType).annotate({ "default": "noAuth" })), "username": Schema.optionalKey(Schema.String), "password": Schema.optionalKey(Schema.String), "token": Schema.optionalKey(Schema.String), "maxRetries": Schema.optionalKey(Schema.Number.annotate({ "default": 5 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(5).annotate({ "expected": "a value less than or equal to 5" }))), "cache": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })), "headers": Schema.optionalKey(Schema.Array(FeedsPostRequestBodyContentApplicationJsonSchemaHeadersItems)) })

export type ExternalFeedsCreateExternalFeed201 = External_Feeds_createExternalFeed_Response_201

export const ExternalFeedsCreateExternalFeed201 = External_Feeds_createExternalFeed_Response_201

export type ExternalFeedsGetExternalFeedByUUIDPathParams = { readonly "uuid": string }

export const ExternalFeedsGetExternalFeedByUUIDPathParams = Schema.Struct({ "uuid": Schema.String.annotate({ "format": "uuidv4" }) })

export type ExternalFeedsGetExternalFeedByUUID200 = External_Feeds_getExternalFeedByUUID_Response_200

export const ExternalFeedsGetExternalFeedByUUID200 = External_Feeds_getExternalFeedByUUID_Response_200

export type ExternalFeedsUpdateExternalFeedPathParams = { readonly "uuid": string }

export const ExternalFeedsUpdateExternalFeedPathParams = Schema.Struct({ "uuid": Schema.String.annotate({ "format": "uuidv4" }) })

export type ExternalFeedsUpdateExternalFeedRequestJson = { readonly "name"?: string, readonly "url"?: string, readonly "authType"?: FeedsUuidPutRequestBodyContentApplicationJsonSchemaAuthType, readonly "username"?: string, readonly "password"?: string, readonly "token"?: string, readonly "headers"?: globalThis.ReadonlyArray<FeedsUuidPutRequestBodyContentApplicationJsonSchemaHeadersItems>, readonly "maxRetries"?: number, readonly "cache"?: boolean }

export const ExternalFeedsUpdateExternalFeedRequestJson = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "url": Schema.optionalKey(Schema.String.annotate({ "format": "url" })), "authType": Schema.optionalKey(FeedsUuidPutRequestBodyContentApplicationJsonSchemaAuthType), "username": Schema.optionalKey(Schema.String), "password": Schema.optionalKey(Schema.String), "token": Schema.optionalKey(Schema.String), "headers": Schema.optionalKey(Schema.Array(FeedsUuidPutRequestBodyContentApplicationJsonSchemaHeadersItems)), "maxRetries": Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(5).annotate({ "expected": "a value less than or equal to 5" }))), "cache": Schema.optionalKey(Schema.Boolean) })

export type ExternalFeedsUpdateExternalFeed204 = { readonly [x: string]: Schema.Json }

export const ExternalFeedsUpdateExternalFeed204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ExternalFeedsDeleteExternalFeedPathParams = { readonly "uuid": string }

export const ExternalFeedsDeleteExternalFeedPathParams = Schema.Struct({ "uuid": Schema.String.annotate({ "format": "uuidv4" }) })

export type ExternalFeedsDeleteExternalFeed204 = { readonly [x: string]: Schema.Json }

export const ExternalFeedsDeleteExternalFeed204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class SendersGroup extends HttpApiGroup.make("senders")
  .add(HttpApiEndpoint.get("getSenders", "/senders", { query: SendersGetSendersQuery, success: SendersGetSenders200 })
      .annotate(OpenApi.Identifier, "senders.getSenders")
      .annotate(OpenApi.Summary, "Get email senders"), 
    HttpApiEndpoint.post("createSender", "/senders", { payload: SendersCreateSenderRequestJson, success: SendersCreateSender201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "senders.createSender")
      .annotate(OpenApi.Summary, "Create email sender"), 
    HttpApiEndpoint.put("updateSender", "/senders/:senderId", { params: SendersUpdateSenderPathParams, payload: SendersUpdateSenderRequestJson, success: SendersUpdateSender204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "senders.updateSender")
      .annotate(OpenApi.Summary, "Update a sender"), 
    HttpApiEndpoint.delete("deleteSender", "/senders/:senderId", { params: SendersDeleteSenderPathParams, success: SendersDeleteSender204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "senders.deleteSender")
      .annotate(OpenApi.Summary, "Delete a sender"), 
    HttpApiEndpoint.put("validateSenderByOTP", "/senders/:senderId/validate", { params: SendersValidateSenderByOTPPathParams, payload: SendersValidateSenderByOTPRequestJson, success: SendersValidateSenderByOTP204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "senders.validateSenderByOTP")
      .annotate(OpenApi.Summary, "Validate a sender using OTP"), 
    HttpApiEndpoint.get("getIps", "/senders/ips", { success: SendersGetIps200 })
      .annotate(OpenApi.Identifier, "senders.getIps")
      .annotate(OpenApi.Summary, "Get all the dedicated IPs for your account"), 
    HttpApiEndpoint.get("getIpsFromSender", "/senders/:senderId/ips", { params: SendersGetIpsFromSenderPathParams, success: SendersGetIpsFromSender200 })
      .annotate(OpenApi.Identifier, "senders.getIpsFromSender")
      .annotate(OpenApi.Summary, "Get all the dedicated IPs for a specific sender")) {}

class DomainsGroup extends HttpApiGroup.make("domains")
  .add(HttpApiEndpoint.get("getDomains", "/senders/domains", { success: DomainsGetDomains200 })
      .annotate(OpenApi.Identifier, "domains.getDomains")
      .annotate(OpenApi.Summary, "Get the list of all sender domains"), 
    HttpApiEndpoint.post("createDomain", "/senders/domains", { payload: DomainsCreateDomainRequestJson, success: DomainsCreateDomain200 })
      .annotate(OpenApi.Identifier, "domains.createDomain")
      .annotate(OpenApi.Summary, "Create a new sender domain"), 
    HttpApiEndpoint.get("getDomainConfiguration", "/senders/domains/:domainName", { params: DomainsGetDomainConfigurationPathParams, success: DomainsGetDomainConfiguration200 })
      .annotate(OpenApi.Identifier, "domains.getDomainConfiguration")
      .annotate(OpenApi.Summary, "Get a sender domain configuration"), 
    HttpApiEndpoint.delete("deleteDomain", "/senders/domains/:domainName", { params: DomainsDeleteDomainPathParams, success: DomainsDeleteDomain200 })
      .annotate(OpenApi.Identifier, "domains.deleteDomain")
      .annotate(OpenApi.Summary, "Delete a sender domain"), 
    HttpApiEndpoint.put("authenticateDomain", "/senders/domains/:domainName/authenticate", { params: DomainsAuthenticateDomainPathParams, success: DomainsAuthenticateDomain200 })
      .annotate(OpenApi.Identifier, "domains.authenticateDomain")
      .annotate(OpenApi.Summary, "Authenticate a sender domain")) {}

class WebhooksGroup extends HttpApiGroup.make("webhooks")
  .add(HttpApiEndpoint.get("getWebhooks", "/webhooks", { query: WebhooksGetWebhooksQuery, success: WebhooksGetWebhooks200 })
      .annotate(OpenApi.Identifier, "webhooks.getWebhooks")
      .annotate(OpenApi.Summary, "Get all webhooks"), 
    HttpApiEndpoint.post("createWebhook", "/webhooks", { payload: WebhooksCreateWebhookRequestJson, success: WebhooksCreateWebhook201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "webhooks.createWebhook")
      .annotate(OpenApi.Summary, "Create a webhook"), 
    HttpApiEndpoint.get("getWebhook", "/webhooks/:webhookId", { params: WebhooksGetWebhookPathParams, success: WebhooksGetWebhook200 })
      .annotate(OpenApi.Identifier, "webhooks.getWebhook")
      .annotate(OpenApi.Summary, "Get a webhook details"), 
    HttpApiEndpoint.put("updateWebhook", "/webhooks/:webhookId", { params: WebhooksUpdateWebhookPathParams, payload: WebhooksUpdateWebhookRequestJson, success: WebhooksUpdateWebhook204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "webhooks.updateWebhook")
      .annotate(OpenApi.Summary, "Update a webhook"), 
    HttpApiEndpoint.delete("deleteWebhook", "/webhooks/:webhookId", { params: WebhooksDeleteWebhookPathParams, success: WebhooksDeleteWebhook204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "webhooks.deleteWebhook")
      .annotate(OpenApi.Summary, "Delete a webhook"), 
    HttpApiEndpoint.post("exportWebhooksHistory", "/webhooks/export", { payload: WebhooksExportWebhooksHistoryRequestJson, success: WebhooksExportWebhooksHistory202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "webhooks.exportWebhooksHistory")
      .annotate(OpenApi.Summary, "Export webhook history")) {}

class AccountGroup extends HttpApiGroup.make("account")
  .add(HttpApiEndpoint.get("getAccount", "/account", { success: AccountGetAccount200 })
      .annotate(OpenApi.Identifier, "account.getAccount")
      .annotate(OpenApi.Summary, "Get account details"), 
    HttpApiEndpoint.get("getAccountActivity", "/organization/activities", { query: AccountGetAccountActivityQuery, success: AccountGetAccountActivity200 })
      .annotate(OpenApi.Identifier, "account.getAccountActivity")
      .annotate(OpenApi.Summary, "Get user activity logs")) {}

class MasterAccountGroup extends HttpApiGroup.make("masterAccount")
  .add(HttpApiEndpoint.get("getTheListOfAllTheSubAccountsOfTheMasterAccount", "/corporate/subAccount", { query: MasterAccountGetTheListOfAllTheSubAccountsOfTheMasterAccountQuery, success: MasterAccountGetTheListOfAllTheSubAccountsOfTheMasterAccount200 })
      .annotate(OpenApi.Identifier, "masterAccount.getTheListOfAllTheSubAccountsOfTheMasterAccount")
      .annotate(OpenApi.Summary, "Get the list of all the sub-accounts of the master account."), 
    HttpApiEndpoint.post("createANewSubAccountUnderAMasterAccount", "/corporate/subAccount", { payload: MasterAccountCreateANewSubAccountUnderAMasterAccountRequestJson, success: MasterAccountCreateANewSubAccountUnderAMasterAccount201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "masterAccount.createANewSubAccountUnderAMasterAccount")
      .annotate(OpenApi.Summary, "Create a new sub-account under a master account."), 
    HttpApiEndpoint.get("getSubAccountDetails", "/corporate/subAccount/:id", { params: MasterAccountGetSubAccountDetailsPathParams, success: MasterAccountGetSubAccountDetails200 })
      .annotate(OpenApi.Identifier, "masterAccount.getSubAccountDetails")
      .annotate(OpenApi.Summary, "Get sub-account details"), 
    HttpApiEndpoint.delete("deleteASubAccount", "/corporate/subAccount/:id", { params: MasterAccountDeleteASubAccountPathParams, success: MasterAccountDeleteASubAccount204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "masterAccount.deleteASubAccount")
      .annotate(OpenApi.Summary, "Delete a sub-account"), 
    HttpApiEndpoint.put("updateSubAccountPlan", "/corporate/subAccount/:id/plan", { params: MasterAccountUpdateSubAccountPlanPathParams, payload: MasterAccountUpdateSubAccountPlanRequestJson, success: MasterAccountUpdateSubAccountPlan204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "masterAccount.updateSubAccountPlan")
      .annotate(OpenApi.Summary, "Update sub-account plan"), 
    HttpApiEndpoint.put("updateSubAccountsPlan", "/corporate/subAccounts/plan", { payload: MasterAccountUpdateSubAccountsPlanRequestJson, success: MasterAccountUpdateSubAccountsPlan202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "masterAccount.updateSubAccountsPlan")
      .annotate(OpenApi.Summary, "Update sub-accounts plan"), 
    HttpApiEndpoint.post("generateSsoTokenToAccessAdminAccount", "/corporate/ssoToken", { payload: MasterAccountGenerateSsoTokenToAccessAdminAccountRequestJson, success: MasterAccountGenerateSsoTokenToAccessAdminAccount200 })
      .annotate(OpenApi.Identifier, "masterAccount.generateSsoTokenToAccessAdminAccount")
      .annotate(OpenApi.Summary, "Generate SSO token to access admin account"), 
    HttpApiEndpoint.post("generateSsoTokenToAccessSubAccount", "/corporate/subAccount/ssoToken", { payload: MasterAccountGenerateSsoTokenToAccessSubAccountRequestJson, success: MasterAccountGenerateSsoTokenToAccessSubAccount200 })
      .annotate(OpenApi.Identifier, "masterAccount.generateSsoTokenToAccessSubAccount")
      .annotate(OpenApi.Summary, "Generate SSO token to access sub-account"), 
    HttpApiEndpoint.get("getTheDetailsOfRequestedMasterAccount", "/corporate/masterAccount", { success: MasterAccountGetTheDetailsOfRequestedMasterAccount200 })
      .annotate(OpenApi.Identifier, "masterAccount.getTheDetailsOfRequestedMasterAccount")
      .annotate(OpenApi.Summary, "Get the details of requested master account"), 
    HttpApiEndpoint.post("createAnApiKeyForASubAccount", "/corporate/subAccount/key", { payload: MasterAccountCreateAnApiKeyForASubAccountRequestJson, success: MasterAccountCreateAnApiKeyForASubAccount201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "masterAccount.createAnApiKeyForASubAccount")
      .annotate(OpenApi.Summary, "Create an API key for a sub-account"), 
    HttpApiEndpoint.get("listSubAccountApiKeys", "/corporate/subAccount/:subAccountId/key", { params: MasterAccountListSubAccountApiKeysPathParams, success: MasterAccountListSubAccountApiKeys200 })
      .annotate(OpenApi.Identifier, "masterAccount.listSubAccountApiKeys")
      .annotate(OpenApi.Summary, "List sub-account API keys"), 
    HttpApiEndpoint.post("createSubAccountApiKey", "/corporate/subAccount/:subAccountId/key", { params: MasterAccountCreateSubAccountApiKeyPathParams, payload: MasterAccountCreateSubAccountApiKeyRequestJson, success: MasterAccountCreateSubAccountApiKey200 })
      .annotate(OpenApi.Identifier, "masterAccount.createSubAccountApiKey")
      .annotate(OpenApi.Summary, "Create a sub-account API key"), 
    HttpApiEndpoint.get("getSubAccountApiKey", "/corporate/subAccount/:subAccountId/key/:keyId", { params: MasterAccountGetSubAccountApiKeyPathParams, success: MasterAccountGetSubAccountApiKey200 })
      .annotate(OpenApi.Identifier, "masterAccount.getSubAccountApiKey")
      .annotate(OpenApi.Summary, "Get a sub-account API key"), 
    HttpApiEndpoint.put("updateSubAccountApiKey", "/corporate/subAccount/:subAccountId/key/:keyId", { params: MasterAccountUpdateSubAccountApiKeyPathParams, payload: MasterAccountUpdateSubAccountApiKeyRequestJson, success: MasterAccountUpdateSubAccountApiKey200 })
      .annotate(OpenApi.Identifier, "masterAccount.updateSubAccountApiKey")
      .annotate(OpenApi.Summary, "Update a sub-account API key"), 
    HttpApiEndpoint.delete("deleteSubAccountApiKey", "/corporate/subAccount/:subAccountId/key/:keyId", { params: MasterAccountDeleteSubAccountApiKeyPathParams, success: MasterAccountDeleteSubAccountApiKey200 })
      .annotate(OpenApi.Identifier, "masterAccount.deleteSubAccountApiKey")
      .annotate(OpenApi.Summary, "Delete a sub-account API key"), 
    HttpApiEndpoint.put("enableDisableSubAccountApplicationS", "/corporate/subAccount/:id/applications/toggle", { params: MasterAccountEnableDisableSubAccountApplicationSPathParams, payload: MasterAccountEnableDisableSubAccountApplicationSRequestJson, success: MasterAccountEnableDisableSubAccountApplicationS204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "masterAccount.enableDisableSubAccountApplicationS")
      .annotate(OpenApi.Summary, "Enable/disable sub-account application(s)"), 
    HttpApiEndpoint.post("createANewGroupOfSubAccounts", "/corporate/group", { payload: MasterAccountCreateANewGroupOfSubAccountsRequestJson, success: MasterAccountCreateANewGroupOfSubAccounts201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "masterAccount.createANewGroupOfSubAccounts")
      .annotate(OpenApi.Summary, "Create a new group of sub-accounts"), 
    HttpApiEndpoint.get("listOfAllIPs", "/corporate/ip", { success: MasterAccountListOfAllIPs200 })
      .annotate(OpenApi.Identifier, "masterAccount.listOfAllIPs")
      .annotate(OpenApi.Summary, "List of all IPs"), 
    HttpApiEndpoint.post("associateAnIpToSubAccounts", "/corporate/subAccount/ip/associate", { payload: MasterAccountAssociateAnIpToSubAccountsRequestJson, success: MasterAccountAssociateAnIpToSubAccounts201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "masterAccount.associateAnIpToSubAccounts")
      .annotate(OpenApi.Summary, "Associate an IP to sub-accounts"), 
    HttpApiEndpoint.put("dissociateAnIpToSubAccounts", "/corporate/subAccount/ip/dissociate", { payload: MasterAccountDissociateAnIpToSubAccountsRequestJson, success: MasterAccountDissociateAnIpToSubAccounts204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "masterAccount.dissociateAnIpToSubAccounts")
      .annotate(OpenApi.Summary, "Dissociate an IP to sub-accounts"), 
    HttpApiEndpoint.get("getAGroupDetails", "/corporate/group/:id", { params: MasterAccountGetAGroupDetailsPathParams, success: MasterAccountGetAGroupDetails200 })
      .annotate(OpenApi.Identifier, "masterAccount.getAGroupDetails")
      .annotate(OpenApi.Summary, "GET a group details"), 
    HttpApiEndpoint.put("updateAGroupOfSubAccounts", "/corporate/group/:id", { params: MasterAccountUpdateAGroupOfSubAccountsPathParams, payload: MasterAccountUpdateAGroupOfSubAccountsRequestJson, success: MasterAccountUpdateAGroupOfSubAccounts204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "masterAccount.updateAGroupOfSubAccounts")
      .annotate(OpenApi.Summary, "Update a group of sub-accounts"), 
    HttpApiEndpoint.delete("deleteAGroup", "/corporate/group/:id", { params: MasterAccountDeleteAGroupPathParams, success: MasterAccountDeleteAGroup204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "masterAccount.deleteAGroup")
      .annotate(OpenApi.Summary, "Delete a group"), 
    HttpApiEndpoint.put("deleteSubAccountFromGroup", "/corporate/group/unlink/:groupId/subAccounts", { params: MasterAccountDeleteSubAccountFromGroupPathParams, payload: MasterAccountDeleteSubAccountFromGroupRequestJson, success: MasterAccountDeleteSubAccountFromGroup204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "masterAccount.deleteSubAccountFromGroup")
      .annotate(OpenApi.Summary, "Delete sub-account from group"), 
    HttpApiEndpoint.post("inviteAdminUser", "/corporate/user/invitation/send", { payload: MasterAccountInviteAdminUserRequestJson, success: MasterAccountInviteAdminUser201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "masterAccount.inviteAdminUser")
      .annotate(OpenApi.Summary, "Send invitation to an admin user"), 
    HttpApiEndpoint.put("resendCancelAdminUserInvitation", "/corporate/user/invitation/:action/:email", { params: MasterAccountResendCancelAdminUserInvitationPathParams, success: MasterAccountResendCancelAdminUserInvitation200 })
      .annotate(OpenApi.Identifier, "masterAccount.resendCancelAdminUserInvitation")
      .annotate(OpenApi.Summary, "Resend / cancel admin user invitation"), 
    HttpApiEndpoint.delete("revokeAnAdminUser", "/corporate/user/revoke/:email", { params: MasterAccountRevokeAnAdminUserPathParams, success: MasterAccountRevokeAnAdminUser204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "masterAccount.revokeAnAdminUser")
      .annotate(OpenApi.Summary, "Revoke an admin user"), 
    HttpApiEndpoint.get("getCorporateInvitedUsersList", "/corporate/invited/users", { query: MasterAccountGetCorporateInvitedUsersListQuery, success: MasterAccountGetCorporateInvitedUsersList200 })
      .annotate(OpenApi.Identifier, "masterAccount.getCorporateInvitedUsersList")
      .annotate(OpenApi.Summary, "Get the list of all admin users"), 
    HttpApiEndpoint.get("getCorporateUserPermission", "/corporate/user/:email/permissions", { params: MasterAccountGetCorporateUserPermissionPathParams, success: MasterAccountGetCorporateUserPermission200 })
      .annotate(OpenApi.Identifier, "masterAccount.getCorporateUserPermission")
      .annotate(OpenApi.Summary, "Check admin user permissions"), 
    HttpApiEndpoint.put("changeAdminUserPermissions", "/corporate/user/:email/permissions", { params: MasterAccountChangeAdminUserPermissionsPathParams, payload: MasterAccountChangeAdminUserPermissionsRequestJson, success: MasterAccountChangeAdminUserPermissions204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "masterAccount.changeAdminUserPermissions")
      .annotate(OpenApi.Summary, "Change admin user permissions"), 
    HttpApiEndpoint.get("getSubAccountGroups", "/corporate/groups", { success: MasterAccountGetSubAccountGroups200 })
      .annotate(OpenApi.Identifier, "masterAccount.getSubAccountGroups")
      .annotate(OpenApi.Summary, "Get the list of groups")) {}

class UserGroup extends HttpApiGroup.make("user")
  .add(HttpApiEndpoint.get("getInvitedUsersList", "/organization/invited/users", { success: UserGetInvitedUsersList200 })
      .annotate(OpenApi.Identifier, "user.getInvitedUsersList")
      .annotate(OpenApi.Summary, "Get the list of all your users"), 
    HttpApiEndpoint.get("getUserPermission", "/organization/user/:email/permissions", { params: UserGetUserPermissionPathParams, success: UserGetUserPermission200 })
      .annotate(OpenApi.Identifier, "user.getUserPermission")
      .annotate(OpenApi.Summary, "Check user permission"), 
    HttpApiEndpoint.put("putRevokeUserPermission", "/organization/user/invitation/revoke/:email", { params: UserPutRevokeUserPermissionPathParams, success: UserPutRevokeUserPermission200 })
      .annotate(OpenApi.Identifier, "user.putRevokeUserPermission")
      .annotate(OpenApi.Summary, "Revoke user permission"), 
    HttpApiEndpoint.put("putresendcancelinvitation", "/organization/user/invitation/:action/:email", { params: UserPutresendcancelinvitationPathParams, success: UserPutresendcancelinvitation200 })
      .annotate(OpenApi.Identifier, "user.putresendcancelinvitation")
      .annotate(OpenApi.Summary, "Resend / Cancel invitation"), 
    HttpApiEndpoint.post("inviteuser", "/organization/user/invitation/send", { payload: UserInviteuserRequestJson, success: UserInviteuser200 })
      .annotate(OpenApi.Identifier, "user.inviteuser")
      .annotate(OpenApi.Summary, "Send invitation to user"), 
    HttpApiEndpoint.post("EditUserPermission", "/organization/user/update/permissions", { payload: UserEditUserPermissionRequestJson, success: UserEditUserPermission200 })
      .annotate(OpenApi.Identifier, "user.EditUserPermission")
      .annotate(OpenApi.Summary, "Update permission for a user"), 
    HttpApiEndpoint.get("getCustomRoles", "/organization/roles", { query: UserGetCustomRolesQuery, success: UserGetCustomRoles200 })
      .annotate(OpenApi.Identifier, "user.getCustomRoles")
      .annotate(OpenApi.Summary, "Get custom roles"), 
    HttpApiEndpoint.post("createCustomRole", "/organization/roles", { payload: UserCreateCustomRoleRequestJson, success: UserCreateCustomRole201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "user.createCustomRole")
      .annotate(OpenApi.Summary, "Create a custom role"), 
    HttpApiEndpoint.get("getCustomRole", "/organization/roles/:roleId", { params: UserGetCustomRolePathParams, success: UserGetCustomRole200 })
      .annotate(OpenApi.Identifier, "user.getCustomRole")
      .annotate(OpenApi.Summary, "Get a custom role"), 
    HttpApiEndpoint.put("updateCustomRole", "/organization/roles/:roleId", { params: UserUpdateCustomRolePathParams, payload: UserUpdateCustomRoleRequestJson, success: UserUpdateCustomRole204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "user.updateCustomRole")
      .annotate(OpenApi.Summary, "Update a custom role"), 
    HttpApiEndpoint.delete("deleteCustomRole", "/organization/roles/:roleId", { params: UserDeleteCustomRolePathParams, success: UserDeleteCustomRole204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "user.deleteCustomRole")
      .annotate(OpenApi.Summary, "Delete a custom role")) {}

class ProcessGroup extends HttpApiGroup.make("process")
  .add(HttpApiEndpoint.get("getProcesses", "/processes", { query: ProcessGetProcessesQuery, success: ProcessGetProcesses200 })
      .annotate(OpenApi.Identifier, "process.getProcesses")
      .annotate(OpenApi.Summary, "Get background processes"), 
    HttpApiEndpoint.get("getProcess", "/processes/:processId", { params: ProcessGetProcessPathParams, success: ProcessGetProcess200 })
      .annotate(OpenApi.Identifier, "process.getProcess")
      .annotate(OpenApi.Summary, "Get process details")) {}

class ExternalFeedsGroup extends HttpApiGroup.make("externalFeeds")
  .add(HttpApiEndpoint.get("getAllExternalFeeds", "/feeds", { query: ExternalFeedsGetAllExternalFeedsQuery, success: ExternalFeedsGetAllExternalFeeds200 })
      .annotate(OpenApi.Identifier, "externalFeeds.getAllExternalFeeds")
      .annotate(OpenApi.Summary, "Get all external feeds"), 
    HttpApiEndpoint.post("createExternalFeed", "/feeds", { payload: ExternalFeedsCreateExternalFeedRequestJson, success: ExternalFeedsCreateExternalFeed201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "externalFeeds.createExternalFeed")
      .annotate(OpenApi.Summary, "Create external feed"), 
    HttpApiEndpoint.get("getExternalFeedByUUID", "/feeds/:uuid", { params: ExternalFeedsGetExternalFeedByUUIDPathParams, success: ExternalFeedsGetExternalFeedByUUID200 })
      .annotate(OpenApi.Identifier, "externalFeeds.getExternalFeedByUUID")
      .annotate(OpenApi.Summary, "Get external feed details"), 
    HttpApiEndpoint.put("updateExternalFeed", "/feeds/:uuid", { params: ExternalFeedsUpdateExternalFeedPathParams, payload: ExternalFeedsUpdateExternalFeedRequestJson, success: ExternalFeedsUpdateExternalFeed204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "externalFeeds.updateExternalFeed")
      .annotate(OpenApi.Summary, "Update external feed"), 
    HttpApiEndpoint.delete("deleteExternalFeed", "/feeds/:uuid", { params: ExternalFeedsDeleteExternalFeedPathParams, success: ExternalFeedsDeleteExternalFeed204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "externalFeeds.deleteExternalFeed")
      .annotate(OpenApi.Summary, "Delete external feed")) {}

export class AccountsAndSettings extends HttpApi.make("AccountsAndSettings")
  .annotate(OpenApi.Title, "Accounts and Settings")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(SendersGroup, DomainsGroup, WebhooksGroup, AccountGroup, MasterAccountGroup, UserGroup, ProcessGroup, ExternalFeedsGroup) {}
