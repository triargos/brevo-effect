import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type LoyaltyConfigProgramsGetParametersSortField = "name" | "created_at" | "updated_at"

export const LoyaltyConfigProgramsGetParametersSortField = Schema.Literals(["name", "created_at", "updated_at"]).annotate({ "identifier": "LoyaltyConfigProgramsGetParametersSortField" })

export type LoyaltyConfigProgramsGetParametersSort = "asc" | "desc"

export const LoyaltyConfigProgramsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "identifier": "LoyaltyConfigProgramsGetParametersSort" })

export type LoyaltyProgramState = "inactive" | "active" | "draft"

export const LoyaltyProgramState = Schema.Literals(["inactive", "active", "draft"]).annotate({ "identifier": "LoyaltyProgramState" })

export type LoyaltyProgram = { readonly "id"?: string, readonly "name"?: string, readonly "description"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "state"?: LoyaltyProgramState, readonly "subscriptionPoolId"?: string, readonly "subscriptionGeneratorId"?: string, readonly "pattern"?: string, readonly "codeCount"?: number, readonly "documentId"?: string, readonly "birthdayAttribute"?: string, readonly "createdAt"?: string, readonly "updatedAt"?: string }

export const LoyaltyProgram = Schema.Struct({ "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "name": Schema.optionalKey(Schema.String), "description": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "state": Schema.optionalKey(LoyaltyProgramState), "subscriptionPoolId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "subscriptionGeneratorId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "pattern": Schema.optionalKey(Schema.String), "codeCount": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "documentId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "birthdayAttribute": Schema.optionalKey(Schema.String), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "loyaltyProgram" })

export type Program_getLPList_Response_200 = { readonly "items"?: globalThis.ReadonlyArray<LoyaltyProgram> }

export const Program_getLPList_Response_200 = Schema.Struct({ "items": Schema.optionalKey(Schema.Array(LoyaltyProgram)) }).annotate({ "identifier": "Program_getLPList_Response_200" })

export type LoyaltyConfigProgramsPidPutRequestBodyContentApplicationJsonSchemaMeta = { readonly [x: string]: Schema.Json }

export const LoyaltyConfigProgramsPidPutRequestBodyContentApplicationJsonSchemaMeta = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "LoyaltyConfigProgramsPidPutRequestBodyContentApplicationJsonSchemaMeta" })

export type LoyaltyConfigProgramsPidPatchRequestBodyContentApplicationJsonSchemaMeta = { readonly [x: string]: Schema.Json }

export const LoyaltyConfigProgramsPidPatchRequestBodyContentApplicationJsonSchemaMeta = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "LoyaltyConfigProgramsPidPatchRequestBodyContentApplicationJsonSchemaMeta" })

export type Program_publishLoyaltyProgram_Response_200 = { readonly [x: string]: Schema.Json }

export const Program_publishLoyaltyProgram_Response_200 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Program_publishLoyaltyProgram_Response_200" })

export type Program_subscribeToLoyaltyProgram_Response_200 = { readonly "organizationId"?: number, readonly "loyaltyProgramId"?: string, readonly "versionId"?: number, readonly "contactId"?: number, readonly "loyaltySubscriptionId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "createdAt"?: string, readonly "updatedAt"?: string }

export const Program_subscribeToLoyaltyProgram_Response_200 = Schema.Struct({ "organizationId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "versionId": Schema.optionalKey(Schema.Int), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "loyaltySubscriptionId": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "Program_subscribeToLoyaltyProgram_Response_200" })

export type Program_subscribeMemberToASubscription_Response_200 = { readonly "organizationId"?: number, readonly "ownerContactId"?: number, readonly "memberContactIds"?: globalThis.ReadonlyArray<number>, readonly "createdAt"?: string, readonly "updatedAt"?: string }

export const Program_subscribeMemberToASubscription_Response_200 = Schema.Struct({ "organizationId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "ownerContactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "memberContactIds": Schema.optionalKey(Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })))), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "Program_subscribeMemberToASubscription_Response_200" })

export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalanceBalancesItems = { readonly "balanceDefinitionId"?: string, readonly "balanceDefinitionName"?: string, readonly "value"?: number }

export const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalanceBalancesItems = Schema.Struct({ "balanceDefinitionId": Schema.optionalKey(Schema.String), "balanceDefinitionName": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))) }).annotate({ "identifier": "LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalanceBalancesItems" })

export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalance = { readonly "balances"?: globalThis.ReadonlyArray<LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalanceBalancesItems>, readonly "contactId"?: number, readonly "loyaltyProgramId"?: string }

export const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalance = Schema.Struct({ "balances": Schema.optionalKey(Schema.Array(LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalanceBalancesItems)), "contactId": Schema.optionalKey(Schema.Int), "loyaltyProgramId": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalance" })

export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembersItems = { readonly "createdAt"?: string, readonly "memberContactId"?: number, readonly "updatedAt"?: string }

export const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembersItems = Schema.Struct({ "createdAt": Schema.optionalKey(Schema.String), "memberContactId": Schema.optionalKey(Schema.Int), "updatedAt": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembersItems" })

export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembership = { readonly "createdAt"?: string, readonly "loyaltySubscriptionId"?: string, readonly "updatedAt"?: string }

export const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembership = Schema.Struct({ "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "loyaltySubscriptionId": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembership" })

export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItemsUnit = "PERCENT" | "EUR" | "USD" | "MXN" | "GBP" | "INR" | "CAD" | "SGD" | "RON" | "JPY" | "MYR" | "CLP" | "PEN" | "MAD" | "AUD" | "CHF" | "BRL"

export const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItemsUnit = Schema.Literals(["PERCENT", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]).annotate({ "identifier": "LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItemsUnit" })

export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItems = { readonly "code"?: string, readonly "contactId"?: number, readonly "createdAt"?: string, readonly "expirationDate"?: string, readonly "id"?: string, readonly "loyaltyProgramId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "publicDescription"?: string, readonly "rewardId"?: string, readonly "rewardName"?: string, readonly "unit"?: LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItemsUnit, readonly "updatedAt"?: string, readonly "validFrom"?: string, readonly "value"?: number }

export const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItems = Schema.Struct({ "code": Schema.optionalKey(Schema.String), "contactId": Schema.optionalKey(Schema.Int), "createdAt": Schema.optionalKey(Schema.String), "expirationDate": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String), "loyaltyProgramId": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "publicDescription": Schema.optionalKey(Schema.String), "rewardId": Schema.optionalKey(Schema.String), "rewardName": Schema.optionalKey(Schema.String), "unit": Schema.optionalKey(LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItemsUnit), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "validFrom": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "value": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))) }).annotate({ "identifier": "LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItems" })

export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaTierItems = { readonly "contactId"?: number, readonly "createdAt"?: string, readonly "groupId"?: string, readonly "groupName"?: string, readonly "loyaltyProgramId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "tierId"?: string, readonly "tierName"?: string, readonly "updatedAt"?: string }

export const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaTierItems = Schema.Struct({ "contactId": Schema.optionalKey(Schema.Int), "createdAt": Schema.optionalKey(Schema.String), "groupId": Schema.optionalKey(Schema.String), "groupName": Schema.optionalKey(Schema.String), "loyaltyProgramId": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "tierId": Schema.optionalKey(Schema.String), "tierName": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaTierItems" })

export type Program_getParameterSubscriptionInfo_Response_200 = { readonly "balance"?: LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalance, readonly "loyaltyProgramName"?: string, readonly "members"?: globalThis.ReadonlyArray<LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembersItems>, readonly "membership"?: LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembership, readonly "reward"?: globalThis.ReadonlyArray<LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItems>, readonly "tier"?: globalThis.ReadonlyArray<LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaTierItems> }

export const Program_getParameterSubscriptionInfo_Response_200 = Schema.Struct({ "balance": Schema.optionalKey(LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalance), "loyaltyProgramName": Schema.optionalKey(Schema.String), "members": Schema.optionalKey(Schema.Array(LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembersItems)), "membership": Schema.optionalKey(LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembership), "reward": Schema.optionalKey(Schema.Array(LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItems)), "tier": Schema.optionalKey(Schema.Array(LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaTierItems)) }).annotate({ "identifier": "Program_getParameterSubscriptionInfo_Response_200" })

export type Reward_getCodeCount_Response_200 = { readonly "count"?: number }

export const Reward_getCodeCount_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "Reward_getCodeCount_Response_200" })

export type LoyaltyOfferProgramsPidVouchersGetParametersSort = "asc" | "desc"

export const LoyaltyOfferProgramsPidVouchersGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "LoyaltyOfferProgramsPidVouchersGetParametersSort" })

export type LoyaltyOfferProgramsPidVouchersGetParametersSortField = "updatedAt" | "createdAt"

export const LoyaltyOfferProgramsPidVouchersGetParametersSortField = Schema.Literals(["updatedAt", "createdAt"]).annotate({ "default": "updatedAt", "identifier": "LoyaltyOfferProgramsPidVouchersGetParametersSortField" })

export type LoyaltyOfferProgramsPidVouchersGetResponsesContentApplicationJsonSchemaContactRewardsItems = { readonly "code"?: string, readonly "consumedAt"?: string, readonly "createdAt"?: string, readonly "expirationDate"?: string, readonly "id"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "rewardId"?: string, readonly "unit"?: string, readonly "updatedAt"?: string, readonly "value"?: number, readonly "validFrom"?: string }

export const LoyaltyOfferProgramsPidVouchersGetResponsesContentApplicationJsonSchemaContactRewardsItems = Schema.Struct({ "code": Schema.optionalKey(Schema.String), "consumedAt": Schema.optionalKey(Schema.String), "createdAt": Schema.optionalKey(Schema.String), "expirationDate": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "rewardId": Schema.optionalKey(Schema.String), "unit": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "validFrom": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "LoyaltyOfferProgramsPidVouchersGetResponsesContentApplicationJsonSchemaContactRewardsItems" })

export type Reward_getVoucherForAContact_Response_200 = { readonly "contactId"?: number, readonly "contactRewards"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidVouchersGetResponsesContentApplicationJsonSchemaContactRewardsItems>, readonly "count"?: number, readonly "loyaltyProgramId"?: string, readonly "loyaltySubscriptionId"?: string }

export const Reward_getVoucherForAContact_Response_200 = Schema.Struct({ "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "contactRewards": Schema.optionalKey(Schema.Array(LoyaltyOfferProgramsPidVouchersGetResponsesContentApplicationJsonSchemaContactRewardsItems)), "count": Schema.optionalKey(Schema.Int), "loyaltyProgramId": Schema.optionalKey(Schema.String), "loyaltySubscriptionId": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Reward_getVoucherForAContact_Response_200" })

export type LoyaltyOfferProgramsPidOffersGetParametersVersion = "active" | "draft"

export const LoyaltyOfferProgramsPidOffersGetParametersVersion = Schema.Literals(["active", "draft"]).annotate({ "default": "draft", "identifier": "LoyaltyOfferProgramsPidOffersGetParametersVersion" })

export type LoyaltyOfferProgramsPidOffersGetResponsesContentApplicationJsonSchemaItemsItems = { readonly "createdAt"?: string, readonly "endDate"?: string, readonly "id"?: string, readonly "loyaltyProgramId"?: string, readonly "name"?: string, readonly "publicImage"?: string, readonly "startDate"?: string, readonly "state"?: string, readonly "updatedAt"?: string }

export const LoyaltyOfferProgramsPidOffersGetResponsesContentApplicationJsonSchemaItemsItems = Schema.Struct({ "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "endDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "name": Schema.optionalKey(Schema.String), "publicImage": Schema.optionalKey(Schema.String), "startDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "state": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "LoyaltyOfferProgramsPidOffersGetResponsesContentApplicationJsonSchemaItemsItems" })

export type Reward_getRewardPageApi_Response_200 = { readonly "items"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidOffersGetResponsesContentApplicationJsonSchemaItemsItems>, readonly "totalCount"?: number }

export const Reward_getRewardPageApi_Response_200 = Schema.Struct({ "items": Schema.optionalKey(Schema.Array(LoyaltyOfferProgramsPidOffersGetResponsesContentApplicationJsonSchemaItemsItems)), "totalCount": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "Reward_getRewardPageApi_Response_200" })

export type Reward_createReward_Response_200 = { readonly "id"?: string, readonly "loyaltyProgramId"?: string, readonly "name"?: string, readonly "publicDescription"?: string, readonly "publicImage"?: string, readonly "publicName"?: string, readonly "createdAt"?: string, readonly "updatedAt"?: string }

export const Reward_createReward_Response_200 = Schema.Struct({ "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "name": Schema.optionalKey(Schema.String), "publicDescription": Schema.optionalKey(Schema.String), "publicImage": Schema.optionalKey(Schema.String), "publicName": Schema.optionalKey(Schema.String), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "Reward_createReward_Response_200" })

export type LoyaltyOfferProgramsPidRewardsRidGetParametersVersion = "active" | "draft"

export const LoyaltyOfferProgramsPidRewardsRidGetParametersVersion = Schema.Literals(["active", "draft"]).annotate({ "default": "draft", "identifier": "LoyaltyOfferProgramsPidRewardsRidGetParametersVersion" })

export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier = "startOfPeriod" | "endOfPeriod" | "noModification"

export const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier = Schema.Literals(["startOfPeriod", "endOfPeriod", "noModification"]).annotate({ "default": "noModification", "identifier": "LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier" })

export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaGenerator = { readonly "createdAt"?: string, readonly "description"?: string, readonly "id"?: string, readonly "name"?: string, readonly "pattern"?: string, readonly "updatedAt"?: string }

export const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaGenerator = Schema.Struct({ "createdAt": Schema.optionalKey(Schema.String), "description": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "name": Schema.optionalKey(Schema.String), "pattern": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaGenerator" })

export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaLimitsItems = { readonly "createdAt"?: string, readonly "durationUnit"?: string, readonly "durationValue"?: number, readonly "limitValue"?: number, readonly "rewardLimitId"?: string, readonly "slidingSchedule"?: boolean, readonly "type"?: string, readonly "updatedAt"?: string }

export const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaLimitsItems = Schema.Struct({ "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "durationUnit": Schema.optionalKey(Schema.String), "durationValue": Schema.optionalKey(Schema.Int), "limitValue": Schema.optionalKey(Schema.Int), "rewardLimitId": Schema.optionalKey(Schema.String), "slidingSchedule": Schema.optionalKey(Schema.Boolean), "type": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaLimitsItems" })

export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaProductsItems = { readonly "createdAt"?: string, readonly "imageRef"?: string, readonly "productId"?: string, readonly "value"?: string }

export const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaProductsItems = Schema.Struct({ "createdAt": Schema.optionalKey(Schema.String), "imageRef": Schema.optionalKey(Schema.String), "productId": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaProductsItems" })

export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRewardConfigs = { readonly "attribution"?: string, readonly "code"?: string, readonly "value"?: string }

export const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRewardConfigs = Schema.Struct({ "attribution": Schema.optionalKey(Schema.String), "code": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRewardConfigs" })

export type NodeResponse = { readonly "args"?: globalThis.ReadonlyArray<NodeResponse>, readonly "array"?: globalThis.ReadonlyArray<NodeResponse>, readonly "boolean"?: boolean, readonly "description"?: string, readonly "float"?: number, readonly "int"?: number, readonly "op"?: string, readonly "string"?: string }

export const NodeResponse = Schema.Struct({ "args": Schema.optionalKey(Schema.Array(Schema.suspend((): Schema.Codec<NodeResponse> => NodeResponse))), "array": Schema.optionalKey(Schema.Array(Schema.suspend((): Schema.Codec<NodeResponse> => NodeResponse))), "boolean": Schema.optionalKey(Schema.Boolean), "description": Schema.optionalKey(Schema.String), "float": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "int": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "op": Schema.optionalKey(Schema.String), "string": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "nodeResponse" })

export type ValueResponse = { readonly "array"?: globalThis.ReadonlyArray<ValueResponse>, readonly "boolean"?: boolean, readonly "contactProperty"?: string, readonly "date"?: string, readonly "eventProperty"?: string, readonly "expression"?: NodeResponse, readonly "number"?: number, readonly "string"?: string }

export const ValueResponse = Schema.Struct({ "array": Schema.optionalKey(Schema.Array(Schema.suspend((): Schema.Codec<ValueResponse> => ValueResponse))), "boolean": Schema.optionalKey(Schema.Boolean), "contactProperty": Schema.optionalKey(Schema.String), "date": Schema.optionalKey(Schema.String), "eventProperty": Schema.optionalKey(Schema.String), "expression": Schema.optionalKey(NodeResponse), "number": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "string": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "valueResponse" })

export type RuleConditionResponse = { readonly "and"?: globalThis.ReadonlyArray<RuleConditionResponse>, readonly "lhs"?: ValueResponse, readonly "op"?: string, readonly "or"?: globalThis.ReadonlyArray<RuleConditionResponse>, readonly "rhs"?: ValueResponse }

export const RuleConditionResponse = Schema.Struct({ "and": Schema.optionalKey(Schema.Array(Schema.suspend((): Schema.Codec<RuleConditionResponse> => RuleConditionResponse))), "lhs": Schema.optionalKey(ValueResponse), "op": Schema.optionalKey(Schema.String), "or": Schema.optionalKey(Schema.Array(Schema.suspend((): Schema.Codec<RuleConditionResponse> => RuleConditionResponse))), "rhs": Schema.optionalKey(ValueResponse) }).annotate({ "identifier": "ruleConditionResponse" })

export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleEvent = { readonly "name"?: string, readonly "source"?: string }

export const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleEvent = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "source": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleEvent" })

export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItemsParametersItems = { readonly "name"?: string, readonly "value"?: ValueResponse }

export const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItemsParametersItems = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(ValueResponse) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItemsParametersItems" })

export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItems = { readonly "action"?: string, readonly "parameters"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItemsParametersItems>, readonly "service"?: string }

export const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItems = Schema.Struct({ "action": Schema.optionalKey(Schema.String), "parameters": Schema.optionalKey(Schema.Array(LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItemsParametersItems)), "service": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItems" })

export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRule = { readonly "condition"?: RuleConditionResponse, readonly "createdAt"?: string, readonly "description"?: string, readonly "event"?: LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleEvent, readonly "isInternal"?: boolean, readonly "loyaltyProgramId"?: string, readonly "loyaltyVersionId"?: number, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "name"?: string, readonly "results"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItems>, readonly "ruleId"?: string, readonly "ruleType"?: string, readonly "updatedAt"?: string }

export const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRule = Schema.Struct({ "condition": Schema.optionalKey(RuleConditionResponse), "createdAt": Schema.optionalKey(Schema.String), "description": Schema.optionalKey(Schema.String), "event": Schema.optionalKey(LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleEvent), "isInternal": Schema.optionalKey(Schema.Boolean), "loyaltyProgramId": Schema.optionalKey(Schema.String), "loyaltyVersionId": Schema.optionalKey(Schema.Int), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "name": Schema.optionalKey(Schema.String), "results": Schema.optionalKey(Schema.Array(LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItems)), "ruleId": Schema.optionalKey(Schema.String), "ruleType": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRule" })

export type Reward_getRewardInformation_Response_200 = { readonly "attributionPerConsumer"?: number, readonly "balanceDefinitionId"?: string, readonly "code"?: string, readonly "codeCount"?: number, readonly "codeGeneratorId"?: string, readonly "codePoolId"?: string, readonly "config"?: string, readonly "createdAt"?: string, readonly "disabledAt"?: string, readonly "endDate"?: string, readonly "expirationDate"?: string, readonly "expirationModifier"?: LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier, readonly "expirationUnit"?: string, readonly "expirationValue"?: number, readonly "generator"?: LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaGenerator, readonly "id"?: string, readonly "limits"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaLimitsItems>, readonly "loyaltyProgramId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "name"?: string, readonly "products"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaProductsItems>, readonly "publicDescription"?: string, readonly "publicImage"?: string, readonly "publicName"?: string, readonly "redeemPerConsumer"?: number, readonly "redeemRules"?: globalThis.ReadonlyArray<string>, readonly "rewardConfigs"?: LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRewardConfigs, readonly "rule"?: LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRule, readonly "startDate"?: string, readonly "subtractBalanceDefinitionId"?: string, readonly "subtractBalanceStrategy"?: string, readonly "subtractBalanceValue"?: number, readonly "subtractTotalBalance"?: boolean, readonly "totalAttribution"?: number, readonly "totalRedeem"?: number, readonly "triggerId"?: string, readonly "unit"?: string, readonly "updatedAt"?: string, readonly "value"?: number, readonly "valueType"?: string }

export const Reward_getRewardInformation_Response_200 = Schema.Struct({ "attributionPerConsumer": Schema.optionalKey(Schema.Int), "balanceDefinitionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "code": Schema.optionalKey(Schema.String), "codeCount": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "codeGeneratorId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "codePoolId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "config": Schema.optionalKey(Schema.String), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "disabledAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "endDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "expirationDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "expirationModifier": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier> => LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier).annotate({ "default": "noModification" })), "expirationUnit": Schema.optionalKey(Schema.String), "expirationValue": Schema.optionalKey(Schema.Int), "generator": Schema.optionalKey(LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaGenerator), "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "limits": Schema.optionalKey(Schema.Array(LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaLimitsItems)), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "name": Schema.optionalKey(Schema.String), "products": Schema.optionalKey(Schema.Array(LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaProductsItems)), "publicDescription": Schema.optionalKey(Schema.String), "publicImage": Schema.optionalKey(Schema.String), "publicName": Schema.optionalKey(Schema.String), "redeemPerConsumer": Schema.optionalKey(Schema.Int), "redeemRules": Schema.optionalKey(Schema.Array(Schema.String)), "rewardConfigs": Schema.optionalKey(LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRewardConfigs), "rule": Schema.optionalKey(LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRule), "startDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "subtractBalanceDefinitionId": Schema.optionalKey(Schema.String), "subtractBalanceStrategy": Schema.optionalKey(Schema.String), "subtractBalanceValue": Schema.optionalKey(Schema.Int), "subtractTotalBalance": Schema.optionalKey(Schema.Boolean), "totalAttribution": Schema.optionalKey(Schema.Int), "totalRedeem": Schema.optionalKey(Schema.Int), "triggerId": Schema.optionalKey(Schema.String), "unit": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "valueType": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Reward_getRewardInformation_Response_200" })

export type Reward_createVoucher_Response_200 = { readonly "code"?: string, readonly "consumedAt"?: string, readonly "contactId"?: number, readonly "createdAt"?: string, readonly "expirationDate"?: string, readonly "id"?: string, readonly "loyaltyProgramId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "rewardId"?: string, readonly "updatedAt"?: string, readonly "value"?: number, readonly "validFrom"?: string }

export const Reward_createVoucher_Response_200 = Schema.Struct({ "code": Schema.optionalKey(Schema.String), "consumedAt": Schema.optionalKey(Schema.String), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "expirationDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "loyaltyProgramId": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "rewardId": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "value": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "validFrom": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "Reward_createVoucher_Response_200" })

export type LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderBilling = { readonly "address"?: string, readonly "city"?: string, readonly "countryCode"?: string, readonly "paymentMethod"?: string, readonly "phone"?: number, readonly "postCode"?: number, readonly "region"?: string }

export const LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderBilling = Schema.Struct({ "address": Schema.optionalKey(Schema.String), "city": Schema.optionalKey(Schema.String), "countryCode": Schema.optionalKey(Schema.String), "paymentMethod": Schema.optionalKey(Schema.String), "phone": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "postCode": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "region": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderBilling" })

export type LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderIdentifiers = { readonly "ext_id"?: string, readonly "loyalty_subscription_id"?: string }

export const LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderIdentifiers = Schema.Struct({ "ext_id": Schema.optionalKey(Schema.String), "loyalty_subscription_id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderIdentifiers" })

export type LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderProductsItems = { readonly "category"?: globalThis.ReadonlyArray<string>, readonly "price"?: number, readonly "productId"?: string, readonly "quantity"?: number, readonly "variantId"?: string }

export const LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderProductsItems = Schema.Struct({ "category": Schema.optionalKey(Schema.Array(Schema.String)), "price": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "productId": Schema.optionalKey(Schema.String), "quantity": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "variantId": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderProductsItems" })

export type LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrder = { readonly "amount"?: number, readonly "billing"?: LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderBilling, readonly "contact_id"?: number, readonly "coupons"?: globalThis.ReadonlyArray<string>, readonly "createdAt"?: string, readonly "email"?: string, readonly "id"?: string, readonly "identifiers"?: LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderIdentifiers, readonly "products"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderProductsItems>, readonly "status"?: string, readonly "storeId"?: string, readonly "updatedAt"?: string }

export const LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrder = Schema.Struct({ "amount": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "billing": Schema.optionalKey(LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderBilling), "contact_id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "coupons": Schema.optionalKey(Schema.Array(Schema.String)), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "id": Schema.optionalKey(Schema.String), "identifiers": Schema.optionalKey(LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderIdentifiers), "products": Schema.optionalKey(Schema.Array(LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderProductsItems)), "status": Schema.optionalKey(Schema.String), "storeId": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrder" })

export type Redeem = { readonly "cancelledAt"?: string, readonly "completedAt"?: string, readonly "contactId"?: number, readonly "createdAt"?: string, readonly "debitTransactionId"?: string, readonly "expiresAt"?: string, readonly "id"?: string, readonly "loyaltyProgramId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "rejectReason"?: string, readonly "rejectedAt"?: string, readonly "rewardAttributionId"?: string, readonly "status"?: string, readonly "updatedAt"?: string }

export const Redeem = Schema.Struct({ "cancelledAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "completedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "debitTransactionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "expiresAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "rejectReason": Schema.optionalKey(Schema.String), "rejectedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "rewardAttributionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "status": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "redeem" })

export type Reward_validateReward_Response_200 = { readonly "authorize"?: boolean }

export const Reward_validateReward_Response_200 = Schema.Struct({ "authorize": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "Reward_validateReward_Response_200" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField = "name" | "created_at" | "updated_at"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField = Schema.Literals(["name", "created_at", "updated_at"]).annotate({ "default": "updated_at", "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort = "asc" | "desc"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion = "active" | "draft"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion = Schema.Literals(["active", "draft"]).annotate({ "default": "draft", "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion" })

export type BalanceDefinitionUnit = "POINTS" | "EUR" | "USD" | "MXN" | "GBP" | "INR" | "CAD" | "SGD" | "RON" | "JPY" | "MYR" | "CLP" | "PEN" | "MAD" | "AUD" | "CHF" | "BRL"

export const BalanceDefinitionUnit = Schema.Literals(["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]).annotate({ "identifier": "BalanceDefinitionUnit" })

export type BalanceDefinitionBalanceOptionAmountOvertakingStrategy = "strict" | "partial"

export const BalanceDefinitionBalanceOptionAmountOvertakingStrategy = Schema.Literals(["strict", "partial"]).annotate({ "identifier": "BalanceDefinitionBalanceOptionAmountOvertakingStrategy" })

export type BalanceDefinitionBalanceOptionCreditRounding = "lower" | "upper" | "natural"

export const BalanceDefinitionBalanceOptionCreditRounding = Schema.Literals(["lower", "upper", "natural"]).annotate({ "identifier": "BalanceDefinitionBalanceOptionCreditRounding" })

export type BalanceDefinitionBalanceOptionDebitRounding = "lower" | "upper" | "natural"

export const BalanceDefinitionBalanceOptionDebitRounding = Schema.Literals(["lower", "upper", "natural"]).annotate({ "identifier": "BalanceDefinitionBalanceOptionDebitRounding" })

export type BalanceDefinitionBalanceAvailabilityDurationUnit = "day" | "week" | "month" | "year"

export const BalanceDefinitionBalanceAvailabilityDurationUnit = Schema.Literals(["day", "week", "month", "year"]).annotate({ "identifier": "BalanceDefinitionBalanceAvailabilityDurationUnit" })

export type BalanceDefinitionBalanceAvailabilityDurationModifier = "noModification" | "startOfPeriod" | "endOfPeriod"

export const BalanceDefinitionBalanceAvailabilityDurationModifier = Schema.Literals(["noModification", "startOfPeriod", "endOfPeriod"]).annotate({ "identifier": "BalanceDefinitionBalanceAvailabilityDurationModifier" })

export type BalanceDefinition = { readonly "id"?: string, readonly "name"?: string, readonly "description"?: string, readonly "imageRef"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "unit"?: BalanceDefinitionUnit, readonly "minAmount"?: number, readonly "maxAmount"?: number, readonly "maxCreditAmountLimit"?: number, readonly "maxDebitAmountLimit"?: number, readonly "balanceOptionAmountOvertakingStrategy"?: BalanceDefinitionBalanceOptionAmountOvertakingStrategy, readonly "balanceOptionCreditRounding"?: BalanceDefinitionBalanceOptionCreditRounding, readonly "balanceOptionDebitRounding"?: BalanceDefinitionBalanceOptionDebitRounding, readonly "balanceAvailabilityDurationValue"?: number, readonly "balanceAvailabilityDurationUnit"?: BalanceDefinitionBalanceAvailabilityDurationUnit, readonly "balanceAvailabilityDurationModifier"?: BalanceDefinitionBalanceAvailabilityDurationModifier, readonly "balanceExpirationDate"?: string, readonly "createdAt"?: string, readonly "updatedAt"?: string, readonly "deletedAt"?: string }

export const BalanceDefinition = Schema.Struct({ "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "name": Schema.optionalKey(Schema.String), "description": Schema.optionalKey(Schema.String), "imageRef": Schema.optionalKey(Schema.String.annotate({ "format": "uri" })), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "unit": Schema.optionalKey(BalanceDefinitionUnit), "minAmount": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "maxAmount": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "maxCreditAmountLimit": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "maxDebitAmountLimit": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "balanceOptionAmountOvertakingStrategy": Schema.optionalKey(BalanceDefinitionBalanceOptionAmountOvertakingStrategy), "balanceOptionCreditRounding": Schema.optionalKey(BalanceDefinitionBalanceOptionCreditRounding), "balanceOptionDebitRounding": Schema.optionalKey(BalanceDefinitionBalanceOptionDebitRounding), "balanceAvailabilityDurationValue": Schema.optionalKey(Schema.Int), "balanceAvailabilityDurationUnit": Schema.optionalKey(BalanceDefinitionBalanceAvailabilityDurationUnit), "balanceAvailabilityDurationModifier": Schema.optionalKey(BalanceDefinitionBalanceAvailabilityDurationModifier), "balanceExpirationDate": Schema.optionalKey(Schema.String), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "deletedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "balanceDefinition" })

export type Balance_getBalanceDefinitionList_Response_200 = { readonly "items"?: globalThis.ReadonlyArray<BalanceDefinition> }

export const Balance_getBalanceDefinitionList_Response_200 = Schema.Struct({ "items": Schema.optionalKey(Schema.Array(BalanceDefinition)) }).annotate({ "identifier": "Balance_getBalanceDefinitionList_Response_200" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier = "noModification" | "startOfPeriod" | "endOfPeriod"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier = Schema.Literals(["noModification", "startOfPeriod", "endOfPeriod"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit = "day" | "week" | "month" | "year"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit = Schema.Literals(["day", "week", "month", "year"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy = "strict" | "partial"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy = Schema.Literals(["strict", "partial"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding = "lower" | "upper" | "natural"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding = Schema.Literals(["lower", "upper", "natural"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding = "lower" | "upper" | "natural"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding = Schema.Literals(["lower", "upper", "natural"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaMeta = { readonly "isInternal"?: boolean }

export const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaMeta = Schema.Struct({ "isInternal": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaMeta" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaUnit = "POINTS" | "EUR" | "USD" | "MXN" | "GBP" | "INR" | "CAD" | "SGD" | "RON" | "JPY" | "MYR" | "CLP" | "PEN" | "MAD" | "AUD" | "CHF" | "BRL"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaUnit = Schema.Literals(["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaUnit" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion = "active" | "draft"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion = Schema.Literals(["active", "draft"]).annotate({ "default": "draft", "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier = "noModification" | "startOfPeriod" | "endOfPeriod"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier = Schema.Literals(["noModification", "startOfPeriod", "endOfPeriod"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit = "day" | "week" | "month" | "year"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit = Schema.Literals(["day", "week", "month", "year"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy = "strict" | "partial"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy = Schema.Literals(["strict", "partial"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding = "lower" | "upper" | "natural"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding = Schema.Literals(["lower", "upper", "natural"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding = "lower" | "upper" | "natural"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding = Schema.Literals(["lower", "upper", "natural"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaMeta = { readonly "isInternal"?: boolean }

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaMeta = Schema.Struct({ "isInternal": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaMeta" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaUnit = "POINTS" | "EUR" | "USD" | "MXN" | "GBP" | "INR" | "CAD" | "SGD" | "RON" | "JPY" | "MYR" | "CLP" | "PEN" | "MAD" | "AUD" | "CHF" | "BRL"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaUnit = Schema.Literals(["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaUnit" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaConstraintType = "transaction" | "amount"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaConstraintType = Schema.Literals(["transaction", "amount"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaConstraintType" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaDurationUnit = "day" | "week" | "month" | "year"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaDurationUnit = Schema.Literals(["day", "week", "month", "year"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaDurationUnit" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaTransactionType = "credit" | "debit"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaTransactionType = Schema.Literals(["credit", "debit"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaTransactionType" })

export type BalanceLimitTransactionType = "credit" | "debit"

export const BalanceLimitTransactionType = Schema.Literals(["credit", "debit"]).annotate({ "identifier": "BalanceLimitTransactionType" })

export type BalanceLimitConstraintType = "transaction" | "amount"

export const BalanceLimitConstraintType = Schema.Literals(["transaction", "amount"]).annotate({ "identifier": "BalanceLimitConstraintType" })

export type BalanceLimitDurationUnit = "hour" | "day" | "week" | "month" | "year"

export const BalanceLimitDurationUnit = Schema.Literals(["hour", "day", "week", "month", "year"]).annotate({ "identifier": "BalanceLimitDurationUnit" })

export type BalanceLimit = { readonly "id"?: string, readonly "balanceDefinitionId"?: string, readonly "transactionType"?: BalanceLimitTransactionType, readonly "constraintType"?: BalanceLimitConstraintType, readonly "durationValue"?: number, readonly "durationUnit"?: BalanceLimitDurationUnit, readonly "value"?: number, readonly "slidingSchedule"?: boolean, readonly "createdAt"?: string, readonly "updatedAt"?: string }

export const BalanceLimit = Schema.Struct({ "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "balanceDefinitionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "transactionType": Schema.optionalKey(BalanceLimitTransactionType), "constraintType": Schema.optionalKey(BalanceLimitConstraintType), "durationValue": Schema.optionalKey(Schema.Int), "durationUnit": Schema.optionalKey(BalanceLimitDurationUnit), "value": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "slidingSchedule": Schema.optionalKey(Schema.Boolean), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "balanceLimit" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion = "active" | "draft"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion = Schema.Literals(["active", "draft"]).annotate({ "default": "draft", "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaConstraintType = "transaction" | "amount"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaConstraintType = Schema.Literals(["transaction", "amount"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaConstraintType" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaDurationUnit = "day" | "week" | "month" | "year"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaDurationUnit = Schema.Literals(["day", "week", "month", "year"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaDurationUnit" })

export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaTransactionType = "credit" | "debit"

export const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaTransactionType = Schema.Literals(["credit", "debit"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaTransactionType" })

export type LoyaltyBalanceProgramsPidSubscriptionsCidBalancesGetResponsesContentApplicationJsonSchemaBalanceItems = { readonly "balanceDefinitionId"?: string, readonly "value"?: string }

export const LoyaltyBalanceProgramsPidSubscriptionsCidBalancesGetResponsesContentApplicationJsonSchemaBalanceItems = Schema.Struct({ "balanceDefinitionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "value": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyBalanceProgramsPidSubscriptionsCidBalancesGetResponsesContentApplicationJsonSchemaBalanceItems" })

export type Balance_getSubscriptionBalances_Response_200 = { readonly "loyaltyProgramId"?: string, readonly "contactId"?: number, readonly "balance"?: globalThis.ReadonlyArray<LoyaltyBalanceProgramsPidSubscriptionsCidBalancesGetResponsesContentApplicationJsonSchemaBalanceItems> }

export const Balance_getSubscriptionBalances_Response_200 = Schema.Struct({ "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "balance": Schema.optionalKey(Schema.Array(LoyaltyBalanceProgramsPidSubscriptionsCidBalancesGetResponsesContentApplicationJsonSchemaBalanceItems)) }).annotate({ "identifier": "Balance_getSubscriptionBalances_Response_200" })

export type Balance_createSubscriptionBalances_Response_200 = { readonly "id"?: string, readonly "amount"?: string, readonly "loyaltyProgramId"?: string, readonly "organizationId"?: number, readonly "contactId"?: number, readonly "balanceDefinitionId"?: string, readonly "createdAt"?: string, readonly "expiresAt"?: string, readonly "consumedAt"?: string }

export const Balance_createSubscriptionBalances_Response_200 = Schema.Struct({ "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "amount": Schema.optionalKey(Schema.String), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "organizationId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "balanceDefinitionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "expiresAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "consumedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "Balance_createSubscriptionBalances_Response_200" })

export type LoyaltyBalanceProgramsPidContactBalancesGetParametersSort = "asc" | "desc"

export const LoyaltyBalanceProgramsPidContactBalancesGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidContactBalancesGetParametersSort" })

export type LoyaltyBalanceProgramsPidContactBalancesGetParametersSortField = "updatedAt" | "value"

export const LoyaltyBalanceProgramsPidContactBalancesGetParametersSortField = Schema.Literals(["updatedAt", "value"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidContactBalancesGetParametersSortField" })

export type LoyaltyBalanceProgramsPidContactBalancesGetResponsesContentApplicationJsonSchemaBalancesItems = { readonly "contactId"?: number, readonly "loyaltySubscriptionId"?: string, readonly "updatedAt"?: string, readonly "value"?: number }

export const LoyaltyBalanceProgramsPidContactBalancesGetResponsesContentApplicationJsonSchemaBalancesItems = Schema.Struct({ "contactId": Schema.optionalKey(Schema.Int), "loyaltySubscriptionId": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String), "value": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))) }).annotate({ "identifier": "LoyaltyBalanceProgramsPidContactBalancesGetResponsesContentApplicationJsonSchemaBalancesItems" })

export type Balance_getContactBalances_Response_200 = { readonly "balanceDefinitionId"?: string, readonly "balances"?: globalThis.ReadonlyArray<LoyaltyBalanceProgramsPidContactBalancesGetResponsesContentApplicationJsonSchemaBalancesItems>, readonly "count"?: number, readonly "loyaltyProgramId"?: string }

export const Balance_getContactBalances_Response_200 = Schema.Struct({ "balanceDefinitionId": Schema.optionalKey(Schema.String), "balances": Schema.optionalKey(Schema.Array(LoyaltyBalanceProgramsPidContactBalancesGetResponsesContentApplicationJsonSchemaBalancesItems)), "count": Schema.optionalKey(Schema.Int), "loyaltyProgramId": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Balance_getContactBalances_Response_200" })

export type LoyaltyBalanceProgramsPidTransactionsPostRequestBodyContentApplicationJsonSchemaTransactionType = "credit" | "debit"

export const LoyaltyBalanceProgramsPidTransactionsPostRequestBodyContentApplicationJsonSchemaTransactionType = Schema.Literals(["credit", "debit"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidTransactionsPostRequestBodyContentApplicationJsonSchemaTransactionType" })

export type TransactionTransactionType = "credit" | "debit"

export const TransactionTransactionType = Schema.Literals(["credit", "debit"]).annotate({ "identifier": "TransactionTransactionType" })

export type TransactionStatus = "draft" | "completed" | "rejected" | "cancelled" | "expired"

export const TransactionStatus = Schema.Literals(["draft", "completed", "rejected", "cancelled", "expired"]).annotate({ "identifier": "TransactionStatus" })

export type Transaction = { readonly "id"?: string, readonly "amount"?: string, readonly "balance"?: string, readonly "transactionType"?: TransactionTransactionType, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "status"?: TransactionStatus, readonly "loyaltyProgramId"?: string, readonly "balanceDefinitionId"?: string, readonly "contactId"?: number, readonly "eventTime"?: string, readonly "rejectReason"?: string, readonly "rejectedAt"?: string, readonly "expirationDate"?: string, readonly "completedAt"?: string, readonly "cancelledAt"?: string, readonly "createdAt"?: string, readonly "updatedAt"?: string }

export const Transaction = Schema.Struct({ "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "amount": Schema.optionalKey(Schema.String), "balance": Schema.optionalKey(Schema.String), "transactionType": Schema.optionalKey(TransactionTransactionType), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "status": Schema.optionalKey(TransactionStatus), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "balanceDefinitionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "eventTime": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "rejectReason": Schema.optionalKey(Schema.String), "rejectedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "expirationDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "completedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "cancelledAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "transaction" })

export type LoyaltyBalanceProgramsPidCreateOrderPostRequestBodyContentApplicationJsonSchemaSource = "engine" | "user"

export const LoyaltyBalanceProgramsPidCreateOrderPostRequestBodyContentApplicationJsonSchemaSource = Schema.Literals(["engine", "user"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidCreateOrderPostRequestBodyContentApplicationJsonSchemaSource" })

export type Balance_createBalanceOrder_Response_200 = { readonly "amount": number, readonly "balanceDefinitionId"?: string, readonly "contactId": number, readonly "createdAt": string, readonly "dueAt": string, readonly "expiresAt"?: string, readonly "id"?: string, readonly "loyaltyProgramId": string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "processedAt"?: string, readonly "transactionid"?: string, readonly "updatedAt": string }

export const Balance_createBalanceOrder_Response_200 = Schema.Struct({ "amount": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), "balanceDefinitionId": Schema.optionalKey(Schema.String), "contactId": Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })), "createdAt": Schema.String, "dueAt": Schema.String, "expiresAt": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String), "loyaltyProgramId": Schema.String, "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "processedAt": Schema.optionalKey(Schema.String), "transactionid": Schema.optionalKey(Schema.String), "updatedAt": Schema.String }).annotate({ "identifier": "Balance_createBalanceOrder_Response_200" })

export type LoyaltyBalanceProgramsPidActiveBalanceGetParametersSortField = "createdAt"

export const LoyaltyBalanceProgramsPidActiveBalanceGetParametersSortField = Schema.Literal("createdAt").annotate({ "identifier": "LoyaltyBalanceProgramsPidActiveBalanceGetParametersSortField" })

export type LoyaltyBalanceProgramsPidActiveBalanceGetParametersSort = "asc" | "desc"

export const LoyaltyBalanceProgramsPidActiveBalanceGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidActiveBalanceGetParametersSort" })

export type LoyaltyBalanceProgramsPidActiveBalanceGetResponsesContentApplicationJsonSchemaActiveBalancesItems = { readonly "id"?: string, readonly "amount"?: string, readonly "createdAt"?: string, readonly "expiresAt"?: string }

export const LoyaltyBalanceProgramsPidActiveBalanceGetResponsesContentApplicationJsonSchemaActiveBalancesItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "amount": Schema.optionalKey(Schema.String), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "expiresAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "LoyaltyBalanceProgramsPidActiveBalanceGetResponsesContentApplicationJsonSchemaActiveBalancesItems" })

export type Balance_getActiveBalancesApi_Response_200 = { readonly "count"?: number, readonly "loyaltyProgramId"?: string, readonly "contactId"?: number, readonly "balanceDefinitionId"?: string, readonly "activeBalances"?: globalThis.ReadonlyArray<LoyaltyBalanceProgramsPidActiveBalanceGetResponsesContentApplicationJsonSchemaActiveBalancesItems> }

export const Balance_getActiveBalancesApi_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "balanceDefinitionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "activeBalances": Schema.optionalKey(Schema.Array(LoyaltyBalanceProgramsPidActiveBalanceGetResponsesContentApplicationJsonSchemaActiveBalancesItems)) }).annotate({ "identifier": "Balance_getActiveBalancesApi_Response_200" })

export type LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSortField = "createdAt"

export const LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSortField = Schema.Literal("createdAt").annotate({ "default": "createdAt", "identifier": "LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSortField" })

export type LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSort = "asc" | "desc"

export const LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSort" })

export type LoyaltyBalanceProgramsPidTransactionHistoryGetParametersStatus = "draft" | "completed" | "rejected" | "cancelled" | "expired"

export const LoyaltyBalanceProgramsPidTransactionHistoryGetParametersStatus = Schema.Literals(["draft", "completed", "rejected", "cancelled", "expired"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidTransactionHistoryGetParametersStatus" })

export type LoyaltyBalanceProgramsPidTransactionHistoryGetParametersTransactionType = "credit" | "debit"

export const LoyaltyBalanceProgramsPidTransactionHistoryGetParametersTransactionType = Schema.Literals(["credit", "debit"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidTransactionHistoryGetParametersTransactionType" })

export type LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItemsTransactionType = "credit" | "debit"

export const LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItemsTransactionType = Schema.Literals(["credit", "debit"]).annotate({ "identifier": "LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItemsTransactionType" })

export type LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItems = { readonly "amount"?: string, readonly "transactionType"?: LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItemsTransactionType, readonly "balanceExpirationDate"?: string, readonly "cancelledAt"?: string, readonly "completedAt"?: string, readonly "createdAt"?: string, readonly "id"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "rejectReason"?: string, readonly "rejectedAt"?: string, readonly "status"?: string }

export const LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItems = Schema.Struct({ "amount": Schema.optionalKey(Schema.String), "transactionType": Schema.optionalKey(LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItemsTransactionType), "balanceExpirationDate": Schema.optionalKey(Schema.String), "cancelledAt": Schema.optionalKey(Schema.String), "completedAt": Schema.optionalKey(Schema.String), "createdAt": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "rejectReason": Schema.optionalKey(Schema.String), "rejectedAt": Schema.optionalKey(Schema.String), "status": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItems" })

export type Balance_getTransactionHistoryApi_Response_200 = { readonly "balanceDefinitionId"?: string, readonly "contactId"?: number, readonly "count"?: number, readonly "loyaltyProgramId"?: string, readonly "transactionHistory"?: globalThis.ReadonlyArray<LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItems> }

export const Balance_getTransactionHistoryApi_Response_200 = Schema.Struct({ "balanceDefinitionId": Schema.optionalKey(Schema.String), "contactId": Schema.optionalKey(Schema.Int), "count": Schema.optionalKey(Schema.Int), "loyaltyProgramId": Schema.optionalKey(Schema.String), "transactionHistory": Schema.optionalKey(Schema.Array(LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItems)) }).annotate({ "identifier": "Balance_getTransactionHistoryApi_Response_200" })

export type LoyaltyTierProgramsPidTierGroupsGetParametersVersion = "active" | "draft"

export const LoyaltyTierProgramsPidTierGroupsGetParametersVersion = Schema.Literals(["active", "draft"]).annotate({ "default": "draft", "identifier": "LoyaltyTierProgramsPidTierGroupsGetParametersVersion" })

export type TierGroupDowngradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary"

export const TierGroupDowngradeStrategy = Schema.Literals(["real_time", "membership_anniversary", "tier_anniversary"]).annotate({ "default": "real_time", "identifier": "TierGroupDowngradeStrategy" })

export type TierGroupUpgradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary"

export const TierGroupUpgradeStrategy = Schema.Literals(["real_time", "membership_anniversary", "tier_anniversary"]).annotate({ "default": "real_time", "identifier": "TierGroupUpgradeStrategy" })

export type TierGroupUpgradeScheduleDurationUnit = "day" | "week" | "month" | "year"

export const TierGroupUpgradeScheduleDurationUnit = Schema.Literals(["day", "week", "month", "year"]).annotate({ "identifier": "TierGroupUpgradeScheduleDurationUnit" })

export type TierGroupUpgradeScheduleDurationModifier = "start_of_period" | "end_of_period"

export const TierGroupUpgradeScheduleDurationModifier = Schema.Literals(["start_of_period", "end_of_period"]).annotate({ "identifier": "TierGroupUpgradeScheduleDurationModifier" })

export type TierGroupUpgradeSchedule = { readonly "strategy"?: string, readonly "durationValue"?: number, readonly "durationUnit"?: TierGroupUpgradeScheduleDurationUnit, readonly "durationModifier"?: TierGroupUpgradeScheduleDurationModifier, readonly "scheduledDate"?: string }

export const TierGroupUpgradeSchedule = Schema.Struct({ "strategy": Schema.optionalKey(Schema.String), "durationValue": Schema.optionalKey(Schema.Int), "durationUnit": Schema.optionalKey(TierGroupUpgradeScheduleDurationUnit), "durationModifier": Schema.optionalKey(TierGroupUpgradeScheduleDurationModifier), "scheduledDate": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "TierGroupUpgradeSchedule" })

export type TierGroupDowngradeScheduleDurationUnit = "day" | "week" | "month" | "year"

export const TierGroupDowngradeScheduleDurationUnit = Schema.Literals(["day", "week", "month", "year"]).annotate({ "identifier": "TierGroupDowngradeScheduleDurationUnit" })

export type TierGroupDowngradeScheduleDurationModifier = "start_of_period" | "end_of_period"

export const TierGroupDowngradeScheduleDurationModifier = Schema.Literals(["start_of_period", "end_of_period"]).annotate({ "identifier": "TierGroupDowngradeScheduleDurationModifier" })

export type TierGroupDowngradeSchedule = { readonly "strategy"?: string, readonly "durationValue"?: number, readonly "durationUnit"?: TierGroupDowngradeScheduleDurationUnit, readonly "durationModifier"?: TierGroupDowngradeScheduleDurationModifier, readonly "scheduledDate"?: string }

export const TierGroupDowngradeSchedule = Schema.Struct({ "strategy": Schema.optionalKey(Schema.String), "durationValue": Schema.optionalKey(Schema.Int), "durationUnit": Schema.optionalKey(TierGroupDowngradeScheduleDurationUnit), "durationModifier": Schema.optionalKey(TierGroupDowngradeScheduleDurationModifier), "scheduledDate": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "TierGroupDowngradeSchedule" })

export type TierGroup1 = { readonly "createdAt"?: string, readonly "downgradeStrategy"?: TierGroupDowngradeStrategy, readonly "id"?: string, readonly "loyaltyProgramId"?: string, readonly "name"?: string, readonly "tierOrder"?: globalThis.ReadonlyArray<string>, readonly "updatedAt"?: string, readonly "upgradeStrategy"?: TierGroupUpgradeStrategy, readonly "upgradeSchedule"?: TierGroupUpgradeSchedule, readonly "downgradeSchedule"?: TierGroupDowngradeSchedule }

export const TierGroup1 = Schema.Struct({ "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "downgradeStrategy": Schema.optionalKey(Schema.suspend((): Schema.Codec<TierGroupDowngradeStrategy> => TierGroupDowngradeStrategy).annotate({ "default": "real_time" })), "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "name": Schema.optionalKey(Schema.String), "tierOrder": Schema.optionalKey(Schema.Array(Schema.String.annotate({ "format": "uuid" }))), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "upgradeStrategy": Schema.optionalKey(Schema.suspend((): Schema.Codec<TierGroupUpgradeStrategy> => TierGroupUpgradeStrategy).annotate({ "default": "real_time" })), "upgradeSchedule": Schema.optionalKey(TierGroupUpgradeSchedule), "downgradeSchedule": Schema.optionalKey(TierGroupDowngradeSchedule) }).annotate({ "identifier": "tierGroup" })

export type Tier_getListOfTierGroups_Response_200 = { readonly "items"?: globalThis.ReadonlyArray<TierGroup1> }

export const Tier_getListOfTierGroups_Response_200 = Schema.Struct({ "items": Schema.optionalKey(Schema.Array(TierGroup1)) }).annotate({ "identifier": "Tier_getListOfTierGroups_Response_200" })

export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary"

export const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy = Schema.Literals(["real_time", "membership_anniversary", "tier_anniversary"]).annotate({ "default": "real_time", "identifier": "LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy" })

export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaMeta = { readonly "isInternal"?: boolean }

export const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaMeta = Schema.Struct({ "isInternal": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaMeta" })

export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary"

export const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy = Schema.Literals(["real_time", "membership_anniversary", "tier_anniversary"]).annotate({ "default": "real_time", "identifier": "LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy" })

export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationUnit = "day" | "week" | "month" | "year"

export const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationUnit = Schema.Literals(["day", "week", "month", "year"]).annotate({ "identifier": "LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationUnit" })

export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationModifier = "start_of_period" | "end_of_period"

export const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationModifier = Schema.Literals(["start_of_period", "end_of_period"]).annotate({ "identifier": "LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationModifier" })

export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeSchedule = { readonly "durationValue"?: number, readonly "durationUnit"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationUnit, readonly "durationModifier"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationModifier, readonly "scheduledDate"?: string }

export const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeSchedule = Schema.Struct({ "durationValue": Schema.optionalKey(Schema.Int), "durationUnit": Schema.optionalKey(LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationUnit), "durationModifier": Schema.optionalKey(LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationModifier), "scheduledDate": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeSchedule" })

export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationUnit = "day" | "week" | "month" | "year"

export const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationUnit = Schema.Literals(["day", "week", "month", "year"]).annotate({ "identifier": "LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationUnit" })

export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationModifier = "start_of_period" | "end_of_period"

export const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationModifier = Schema.Literals(["start_of_period", "end_of_period"]).annotate({ "identifier": "LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationModifier" })

export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeSchedule = { readonly "durationValue"?: number, readonly "durationUnit"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationUnit, readonly "durationModifier"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationModifier, readonly "scheduledDate"?: string }

export const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeSchedule = Schema.Struct({ "durationValue": Schema.optionalKey(Schema.Int), "durationUnit": Schema.optionalKey(LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationUnit), "durationModifier": Schema.optionalKey(LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationModifier), "scheduledDate": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeSchedule" })

export type LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion = "active" | "draft"

export const LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion = Schema.Literals(["active", "draft"]).annotate({ "default": "draft", "identifier": "LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion" })

export type LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaDowngradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary"

export const LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaDowngradeStrategy = Schema.Literals(["real_time", "membership_anniversary", "tier_anniversary"]).annotate({ "default": "real_time", "identifier": "LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaDowngradeStrategy" })

export type LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaMeta = { readonly "isInternal"?: boolean }

export const LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaMeta = Schema.Struct({ "isInternal": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaMeta" })

export type LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaUpgradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary"

export const LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaUpgradeStrategy = Schema.Literals(["real_time", "membership_anniversary", "tier_anniversary"]).annotate({ "default": "real_time", "identifier": "LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaUpgradeStrategy" })

export type LoyaltyTierProgramsPidTiersGetParametersVersion = "active" | "draft"

export const LoyaltyTierProgramsPidTiersGetParametersVersion = Schema.Literals(["active", "draft"]).annotate({ "default": "draft", "identifier": "LoyaltyTierProgramsPidTiersGetParametersVersion" })

export type TierAccessConditionsItems = { readonly "balanceDefinitionId"?: string, readonly "createdAt"?: string, readonly "minimumValue"?: number, readonly "updatedAt"?: string }

export const TierAccessConditionsItems = Schema.Struct({ "balanceDefinitionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "minimumValue": Schema.optionalKey(Schema.Int), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "TierAccessConditionsItems" })

export type TierTierRewardsItems = { readonly "createdAt"?: string, readonly "rewardId"?: string, readonly "updatedAt"?: string }

export const TierTierRewardsItems = Schema.Struct({ "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "rewardId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "TierTierRewardsItems" })

export type Tier = { readonly "accessConditions"?: globalThis.ReadonlyArray<TierAccessConditionsItems>, readonly "createdAt"?: string, readonly "groupId"?: string, readonly "imageRef"?: string, readonly "loyaltyProgramId"?: string, readonly "name"?: string, readonly "tierId"?: string, readonly "tierRewards"?: globalThis.ReadonlyArray<TierTierRewardsItems>, readonly "updatedAt"?: string }

export const Tier = Schema.Struct({ "accessConditions": Schema.optionalKey(Schema.Array(TierAccessConditionsItems)), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "groupId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "imageRef": Schema.optionalKey(Schema.String), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "name": Schema.optionalKey(Schema.String), "tierId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "tierRewards": Schema.optionalKey(Schema.Array(TierTierRewardsItems)), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "tier" })

export type Tier_getLoyaltyProgramTier_Response_200 = { readonly "items"?: globalThis.ReadonlyArray<Tier> }

export const Tier_getLoyaltyProgramTier_Response_200 = Schema.Struct({ "items": Schema.optionalKey(Schema.Array(Tier)) }).annotate({ "identifier": "Tier_getLoyaltyProgramTier_Response_200" })

export type LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaAccessConditionsItems = { readonly "balanceDefinitionId"?: string, readonly "minimumValue"?: number }

export const LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaAccessConditionsItems = Schema.Struct({ "balanceDefinitionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "minimumValue": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaAccessConditionsItems" })

export type LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaTierRewardsItems = { readonly "rewardId"?: string }

export const LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaTierRewardsItems = Schema.Struct({ "rewardId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })) }).annotate({ "identifier": "LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaTierRewardsItems" })

export type LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaAccessConditionsItems = { readonly "balanceDefinitionId"?: string, readonly "minimumValue"?: number }

export const LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaAccessConditionsItems = Schema.Struct({ "balanceDefinitionId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "minimumValue": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaAccessConditionsItems" })

export type LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaTierRewardsItems = { readonly "rewardId"?: string }

export const LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaTierRewardsItems = Schema.Struct({ "rewardId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })) }).annotate({ "identifier": "LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaTierRewardsItems" })

export type Tier_addSubscriptionToTier_Response_200 = { readonly "contactId"?: number, readonly "createdAt"?: string, readonly "groupId"?: string, readonly "id"?: string, readonly "loyaltyProgramId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "updatedAt"?: string }

export const Tier_addSubscriptionToTier_Response_200 = Schema.Struct({ "contactId": Schema.optionalKey(Schema.Int), "createdAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "groupId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "id": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "loyaltyProgramId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "Tier_addSubscriptionToTier_Response_200" })

export type ProgramGetLPListQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort_field"?: LoyaltyConfigProgramsGetParametersSortField, readonly "sort"?: LoyaltyConfigProgramsGetParametersSort }

export const ProgramGetLPListQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Int), "offset": Schema.optionalKey(Schema.Int), "sort_field": Schema.optionalKey(LoyaltyConfigProgramsGetParametersSortField), "sort": Schema.optionalKey(LoyaltyConfigProgramsGetParametersSort) })

export type ProgramGetLPList200 = Program_getLPList_Response_200

export const ProgramGetLPList200 = Program_getLPList_Response_200

export type ProgramCreateNewLPRequestJson = { readonly "description"?: string, readonly "documentId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "name": string }

export const ProgramCreateNewLPRequestJson = Schema.Struct({ "description": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256).annotate({ "expected": "a string with at most 256 code points" }))), "documentId": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "name": Schema.String.check(Schema.isMaxCodePoints(128).annotate({ "expected": "a string with at most 128 code points" })) })

export type ProgramCreateNewLP200 = LoyaltyProgram

export const ProgramCreateNewLP200 = LoyaltyProgram

export type ProgramGetLoyaltyProgramInfoPathParams = { readonly "pid": string }

export const ProgramGetLoyaltyProgramInfoPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type ProgramGetLoyaltyProgramInfo200 = LoyaltyProgram

export const ProgramGetLoyaltyProgramInfo200 = LoyaltyProgram

export type ProgramUpdateLoyaltyProgramPathParams = { readonly "pid": string }

export const ProgramUpdateLoyaltyProgramPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type ProgramUpdateLoyaltyProgramRequestJson = { readonly "description"?: string, readonly "meta"?: LoyaltyConfigProgramsPidPutRequestBodyContentApplicationJsonSchemaMeta, readonly "name": string }

export const ProgramUpdateLoyaltyProgramRequestJson = Schema.Struct({ "description": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(LoyaltyConfigProgramsPidPutRequestBodyContentApplicationJsonSchemaMeta), "name": Schema.String })

export type ProgramUpdateLoyaltyProgram200 = LoyaltyProgram

export const ProgramUpdateLoyaltyProgram200 = LoyaltyProgram

export type ProgramDeleteLoyaltyProgramPathParams = { readonly "pid": string }

export const ProgramDeleteLoyaltyProgramPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type ProgramDeleteLoyaltyProgram204 = { readonly [x: string]: Schema.Json }

export const ProgramDeleteLoyaltyProgram204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ProgramPartiallyUpdateLoyaltyProgramPathParams = { readonly "pid": string }

export const ProgramPartiallyUpdateLoyaltyProgramPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type ProgramPartiallyUpdateLoyaltyProgramRequestJson = { readonly "description"?: string, readonly "meta"?: LoyaltyConfigProgramsPidPatchRequestBodyContentApplicationJsonSchemaMeta, readonly "name"?: string }

export const ProgramPartiallyUpdateLoyaltyProgramRequestJson = Schema.Struct({ "description": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(LoyaltyConfigProgramsPidPatchRequestBodyContentApplicationJsonSchemaMeta), "name": Schema.optionalKey(Schema.String) })

export type ProgramPartiallyUpdateLoyaltyProgram200 = LoyaltyProgram

export const ProgramPartiallyUpdateLoyaltyProgram200 = LoyaltyProgram

export type ProgramPublishLoyaltyProgramPathParams = { readonly "pid": string }

export const ProgramPublishLoyaltyProgramPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type ProgramPublishLoyaltyProgram200 = Program_publishLoyaltyProgram_Response_200

export const ProgramPublishLoyaltyProgram200 = Program_publishLoyaltyProgram_Response_200

export type ProgramSubscribeToLoyaltyProgramPathParams = { readonly "pid": string }

export const ProgramSubscribeToLoyaltyProgramPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type ProgramSubscribeToLoyaltyProgramRequestJson = { readonly "contactId": number, readonly "loyaltySubscriptionId"?: string, readonly "creationDate"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json } }

export const ProgramSubscribeToLoyaltyProgramRequestJson = Schema.Struct({ "contactId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })), "loyaltySubscriptionId": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(64).annotate({ "expected": "a string with at most 64 code points" }))), "creationDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))) })

export type ProgramSubscribeToLoyaltyProgram200 = Program_subscribeToLoyaltyProgram_Response_200

export const ProgramSubscribeToLoyaltyProgram200 = Program_subscribeToLoyaltyProgram_Response_200

export type ProgramSubscribeMemberToASubscriptionPathParams = { readonly "pid": string }

export const ProgramSubscribeMemberToASubscriptionPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type ProgramSubscribeMemberToASubscriptionRequestJson = { readonly "contactId"?: number, readonly "loyaltySubscriptionId"?: string, readonly "memberContactIds": globalThis.ReadonlyArray<number> }

export const ProgramSubscribeMemberToASubscriptionRequestJson = Schema.Struct({ "contactId": Schema.optionalKey(Schema.Int), "loyaltySubscriptionId": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(64).annotate({ "expected": "a string with at most 64 code points" }))), "memberContactIds": Schema.Array(Schema.Int) })

export type ProgramSubscribeMemberToASubscription200 = Program_subscribeMemberToASubscription_Response_200

export const ProgramSubscribeMemberToASubscription200 = Program_subscribeMemberToASubscription_Response_200

export type ProgramDeleteContactMembersPathParams = { readonly "pid": string }

export const ProgramDeleteContactMembersPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type ProgramDeleteContactMembersQuery = { readonly "memberContactIds": string }

export const ProgramDeleteContactMembersQuery = Schema.Struct({ "memberContactIds": Schema.String })

export type ProgramDeleteContactMembers204 = { readonly [x: string]: Schema.Json }

export const ProgramDeleteContactMembers204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ProgramDeleteContactSubscriptionPathParams = { readonly "pid": string, readonly "cid": number }

export const ProgramDeleteContactSubscriptionPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "cid": Schema.Int })

export type ProgramDeleteContactSubscription204 = { readonly [x: string]: Schema.Json }

export const ProgramDeleteContactSubscription204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ProgramGetParameterSubscriptionInfoPathParams = { readonly "pid": string }

export const ProgramGetParameterSubscriptionInfoPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type ProgramGetParameterSubscriptionInfoQuery = { readonly "contactId"?: string, readonly "params"?: string, readonly "loyaltySubscriptionId"?: string, readonly "includeInternal"?: boolean }

export const ProgramGetParameterSubscriptionInfoQuery = Schema.Struct({ "contactId": Schema.optionalKey(Schema.String), "params": Schema.optionalKey(Schema.String), "loyaltySubscriptionId": Schema.optionalKey(Schema.String), "includeInternal": Schema.optionalKey(Schema.Boolean) })

export type ProgramGetParameterSubscriptionInfo200 = Program_getParameterSubscriptionInfo_Response_200

export const ProgramGetParameterSubscriptionInfo200 = Program_getParameterSubscriptionInfo_Response_200

export type RewardGetCodeCountPathParams = { readonly "pid": string, readonly "cpid": string }

export const RewardGetCodeCountPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "cpid": Schema.String.annotate({ "format": "uuid" }) })

export type RewardGetCodeCount200 = Reward_getCodeCount_Response_200

export const RewardGetCodeCount200 = Reward_getCodeCount_Response_200

export type RewardGetVoucherForAContactPathParams = { readonly "pid": string }

export const RewardGetVoucherForAContactPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type RewardGetVoucherForAContactQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: LoyaltyOfferProgramsPidVouchersGetParametersSort, readonly "sortField"?: LoyaltyOfferProgramsPidVouchersGetParametersSortField, readonly "contactId": number, readonly "metadata_key_value"?: string, readonly "rewardId"?: string }

export const RewardGetVoucherForAContactQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 25 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0 }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyOfferProgramsPidVouchersGetParametersSort> => LoyaltyOfferProgramsPidVouchersGetParametersSort).annotate({ "default": "desc" })), "sortField": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyOfferProgramsPidVouchersGetParametersSortField> => LoyaltyOfferProgramsPidVouchersGetParametersSortField).annotate({ "default": "updatedAt" })), "contactId": Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })), "metadata_key_value": Schema.optionalKey(Schema.String), "rewardId": Schema.optionalKey(Schema.String) })

export type RewardGetVoucherForAContact200 = Reward_getVoucherForAContact_Response_200

export const RewardGetVoucherForAContact200 = Reward_getVoucherForAContact_Response_200

export type RewardGetRewardPageApiPathParams = { readonly "pid": string }

export const RewardGetRewardPageApiPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type RewardGetRewardPageApiQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "state"?: string, readonly "version"?: LoyaltyOfferProgramsPidOffersGetParametersVersion }

export const RewardGetRewardPageApiQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 25 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0 }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "state": Schema.optionalKey(Schema.String.annotate({ "default": "all" })), "version": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyOfferProgramsPidOffersGetParametersVersion> => LoyaltyOfferProgramsPidOffersGetParametersVersion).annotate({ "default": "draft" })) })

export type RewardGetRewardPageApi200 = Reward_getRewardPageApi_Response_200

export const RewardGetRewardPageApi200 = Reward_getRewardPageApi_Response_200

export type RewardCreateRewardPathParams = { readonly "pid": string }

export const RewardCreateRewardPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type RewardCreateRewardRequestJson = { readonly "name": string, readonly "publicDescription"?: string, readonly "publicImage"?: string, readonly "publicName"?: string }

export const RewardCreateRewardRequestJson = Schema.Struct({ "name": Schema.String.check(Schema.isMaxCodePoints(128).annotate({ "expected": "a string with at most 128 code points" })), "publicDescription": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(500).annotate({ "expected": "a string with at most 500 code points" }))), "publicImage": Schema.optionalKey(Schema.String.annotate({ "format": "uri" })), "publicName": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(128).annotate({ "expected": "a string with at most 128 code points" }))) })

export type RewardCreateReward200 = Reward_createReward_Response_200

export const RewardCreateReward200 = Reward_createReward_Response_200

export type RewardGetRewardInformationPathParams = { readonly "pid": string, readonly "rid": string }

export const RewardGetRewardInformationPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "rid": Schema.String.annotate({ "format": "uuid" }) })

export type RewardGetRewardInformationQuery = { readonly "version"?: LoyaltyOfferProgramsPidRewardsRidGetParametersVersion }

export const RewardGetRewardInformationQuery = Schema.Struct({ "version": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyOfferProgramsPidRewardsRidGetParametersVersion> => LoyaltyOfferProgramsPidRewardsRidGetParametersVersion).annotate({ "default": "draft" })) })

export type RewardGetRewardInformation200 = Reward_getRewardInformation_Response_200

export const RewardGetRewardInformation200 = Reward_getRewardInformation_Response_200

export type RewardCreateVoucherPathParams = { readonly "pid": string }

export const RewardCreateVoucherPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type RewardCreateVoucherRequestJson = { readonly "code"?: string, readonly "contactId"?: number, readonly "expirationDate"?: string, readonly "loyaltySubscriptionId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "rewardId": string, readonly "value"?: number, readonly "validFrom"?: string }

export const RewardCreateVoucherRequestJson = Schema.Struct({ "code": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(128).annotate({ "expected": "a string with at most 128 code points" }))), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))), "expirationDate": Schema.optionalKey(Schema.String), "loyaltySubscriptionId": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "rewardId": Schema.String.annotate({ "format": "uuid" }), "value": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })).check(Schema.isGreaterThanOrEqualTo(0.01).annotate({ "expected": "a value greater than or equal to 0.01" })).check(Schema.isLessThanOrEqualTo(99999999.99).annotate({ "expected": "a value less than or equal to 99999999.99" }))), "validFrom": Schema.optionalKey(Schema.String) })

export type RewardCreateVoucher200 = Reward_createVoucher_Response_200

export const RewardCreateVoucher200 = Reward_createVoucher_Response_200

export type RewardRedeemVoucherPathParams = { readonly "pid": string }

export const RewardRedeemVoucherPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type RewardRedeemVoucherRequestJson = { readonly "attributedRewardId"?: string, readonly "code"?: string, readonly "contactId"?: number, readonly "loyaltySubscriptionId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "order"?: LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrder, readonly "rewardId"?: string, readonly "ttl"?: number, readonly "autoComplete"?: boolean }

export const RewardRedeemVoucherRequestJson = Schema.Struct({ "attributedRewardId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "code": Schema.optionalKey(Schema.String), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))), "loyaltySubscriptionId": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "order": Schema.optionalKey(LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrder), "rewardId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "ttl": Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))), "autoComplete": Schema.optionalKey(Schema.Boolean) })

export type RewardRedeemVoucher200 = Redeem

export const RewardRedeemVoucher200 = Redeem

export type RewardCompleteRedeemTransactionPathParams = { readonly "pid": string, readonly "tid": string }

export const RewardCompleteRedeemTransactionPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "tid": Schema.String })

export type RewardCompleteRedeemTransaction200 = Redeem

export const RewardCompleteRedeemTransaction200 = Redeem

export type RewardRevokeVouchersPathParams = { readonly "pid": string }

export const RewardRevokeVouchersPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type RewardRevokeVouchersQuery = { readonly "attributedRewardIds"?: string }

export const RewardRevokeVouchersQuery = Schema.Struct({ "attributedRewardIds": Schema.optionalKey(Schema.String) })

export type RewardRevokeVouchers204 = { readonly [x: string]: Schema.Json }

export const RewardRevokeVouchers204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type RewardValidateRewardPathParams = { readonly "pid": string }

export const RewardValidateRewardPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type RewardValidateRewardRequestJson = { readonly "attributedRewardId"?: string, readonly "code"?: string, readonly "contactId"?: number, readonly "loyaltySubscriptionId"?: string, readonly "pointOfSellId"?: string, readonly "rewardId"?: string }

export const RewardValidateRewardRequestJson = Schema.Struct({ "attributedRewardId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })), "code": Schema.optionalKey(Schema.String), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))), "loyaltySubscriptionId": Schema.optionalKey(Schema.String), "pointOfSellId": Schema.optionalKey(Schema.String), "rewardId": Schema.optionalKey(Schema.String.annotate({ "format": "uuid" })) })

export type RewardValidateReward200 = Reward_validateReward_Response_200

export const RewardValidateReward200 = Reward_validateReward_Response_200

export type BalanceGetBalanceDefinitionListPathParams = { readonly "pid": string }

export const BalanceGetBalanceDefinitionListPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceGetBalanceDefinitionListQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sortField"?: LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField, readonly "sort"?: LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort, readonly "version"?: LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion }

export const BalanceGetBalanceDefinitionListQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 200 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(500).annotate({ "expected": "a value less than or equal to 500" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "sortField": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField> => LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField).annotate({ "default": "updated_at" })), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort> => LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort).annotate({ "default": "desc" })), "version": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion> => LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion).annotate({ "default": "draft" })) })

export type BalanceGetBalanceDefinitionList200 = Balance_getBalanceDefinitionList_Response_200

export const BalanceGetBalanceDefinitionList200 = Balance_getBalanceDefinitionList_Response_200

export type BalanceCreateBalanceDefinitionPathParams = { readonly "pid": string }

export const BalanceCreateBalanceDefinitionPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceCreateBalanceDefinitionRequestJson = { readonly "balanceAvailabilityDurationModifier"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier, readonly "balanceAvailabilityDurationUnit"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit, readonly "balanceAvailabilityDurationValue"?: number, readonly "balanceExpirationDate"?: string, readonly "balanceOptionAmountOvertakingStrategy"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy, readonly "balanceOptionCreditRounding"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding, readonly "balanceOptionDebitRounding"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding, readonly "description"?: string, readonly "imageRef"?: string, readonly "maxAmount"?: number, readonly "maxCreditAmountLimit"?: number, readonly "maxDebitAmountLimit"?: number, readonly "meta"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaMeta, readonly "minAmount"?: number, readonly "name": string, readonly "unit": LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaUnit }

export const BalanceCreateBalanceDefinitionRequestJson = Schema.Struct({ "balanceAvailabilityDurationModifier": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier), "balanceAvailabilityDurationUnit": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit), "balanceAvailabilityDurationValue": Schema.optionalKey(Schema.Int), "balanceExpirationDate": Schema.optionalKey(Schema.String.annotate({ "format": "date" })), "balanceOptionAmountOvertakingStrategy": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy), "balanceOptionCreditRounding": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding), "balanceOptionDebitRounding": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding), "description": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256).annotate({ "expected": "a string with at most 256 code points" }))), "imageRef": Schema.optionalKey(Schema.String), "maxAmount": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "maxCreditAmountLimit": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "maxDebitAmountLimit": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "meta": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaMeta), "minAmount": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "name": Schema.String.check(Schema.isMaxCodePoints(128).annotate({ "expected": "a string with at most 128 code points" })), "unit": LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaUnit })

export type BalanceCreateBalanceDefinition200 = BalanceDefinition

export const BalanceCreateBalanceDefinition200 = BalanceDefinition

export type BalanceGetBalanceDefinitionPathParams = { readonly "pid": string, readonly "bdid": string }

export const BalanceGetBalanceDefinitionPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "bdid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceGetBalanceDefinitionQuery = { readonly "version"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion }

export const BalanceGetBalanceDefinitionQuery = Schema.Struct({ "version": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion> => LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion).annotate({ "default": "draft" })) })

export type BalanceGetBalanceDefinition200 = BalanceDefinition

export const BalanceGetBalanceDefinition200 = BalanceDefinition

export type BalanceUpdateBalanceDefinitionPathParams = { readonly "pid": string, readonly "bdid": string }

export const BalanceUpdateBalanceDefinitionPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "bdid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceUpdateBalanceDefinitionRequestJson = { readonly "balanceAvailabilityDurationModifier"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier, readonly "balanceAvailabilityDurationUnit"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit, readonly "balanceAvailabilityDurationValue"?: number, readonly "balanceExpirationDate"?: string, readonly "balanceOptionAmountOvertakingStrategy"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy, readonly "balanceOptionCreditRounding"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding, readonly "balanceOptionDebitRounding"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding, readonly "description"?: string, readonly "imageRef"?: string, readonly "maxAmount"?: number, readonly "maxCreditAmountLimit"?: number, readonly "maxDebitAmountLimit"?: number, readonly "meta"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaMeta, readonly "minAmount"?: number, readonly "name": string, readonly "unit": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaUnit }

export const BalanceUpdateBalanceDefinitionRequestJson = Schema.Struct({ "balanceAvailabilityDurationModifier": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier), "balanceAvailabilityDurationUnit": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit), "balanceAvailabilityDurationValue": Schema.optionalKey(Schema.Int), "balanceExpirationDate": Schema.optionalKey(Schema.String), "balanceOptionAmountOvertakingStrategy": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy), "balanceOptionCreditRounding": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding), "balanceOptionDebitRounding": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding), "description": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256).annotate({ "expected": "a string with at most 256 code points" }))), "imageRef": Schema.optionalKey(Schema.String), "maxAmount": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "maxCreditAmountLimit": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "maxDebitAmountLimit": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "meta": Schema.optionalKey(LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaMeta), "minAmount": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "name": Schema.String.check(Schema.isMaxCodePoints(128).annotate({ "expected": "a string with at most 128 code points" })), "unit": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaUnit })

export type BalanceUpdateBalanceDefinition200 = BalanceDefinition

export const BalanceUpdateBalanceDefinition200 = BalanceDefinition

export type BalanceDeleteBalanceDefinitionPathParams = { readonly "pid": string, readonly "bdid": string }

export const BalanceDeleteBalanceDefinitionPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "bdid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceDeleteBalanceDefinition204 = { readonly [x: string]: Schema.Json }

export const BalanceDeleteBalanceDefinition204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type BalanceCreateBalanceLimitPathParams = { readonly "pid": string, readonly "bdid": string }

export const BalanceCreateBalanceLimitPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "bdid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceCreateBalanceLimitRequestJson = { readonly "constraintType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaConstraintType, readonly "durationUnit": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaDurationUnit, readonly "durationValue": number, readonly "slidingSchedule"?: boolean, readonly "transactionType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaTransactionType, readonly "value": number }

export const BalanceCreateBalanceLimitRequestJson = Schema.Struct({ "constraintType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaConstraintType, "durationUnit": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaDurationUnit, "durationValue": Schema.Int, "slidingSchedule": Schema.optionalKey(Schema.Boolean), "transactionType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaTransactionType, "value": Schema.Int })

export type BalanceCreateBalanceLimit200 = BalanceLimit

export const BalanceCreateBalanceLimit200 = BalanceLimit

export type BalanceGetBalanceLimitPathParams = { readonly "pid": string, readonly "bdid": string, readonly "blid": string }

export const BalanceGetBalanceLimitPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "bdid": Schema.String.annotate({ "format": "uuid" }), "blid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceGetBalanceLimitQuery = { readonly "version"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion }

export const BalanceGetBalanceLimitQuery = Schema.Struct({ "version": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion> => LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion).annotate({ "default": "draft" })) })

export type BalanceGetBalanceLimit200 = BalanceLimit

export const BalanceGetBalanceLimit200 = BalanceLimit

export type BalanceUpdateBalanceLimitPathParams = { readonly "pid": string, readonly "bdid": string, readonly "blid": string }

export const BalanceUpdateBalanceLimitPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "bdid": Schema.String.annotate({ "format": "uuid" }), "blid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceUpdateBalanceLimitRequestJson = { readonly "constraintType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaConstraintType, readonly "durationUnit": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaDurationUnit, readonly "durationValue": number, readonly "slidingSchedule"?: boolean, readonly "transactionType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaTransactionType, readonly "value": number }

export const BalanceUpdateBalanceLimitRequestJson = Schema.Struct({ "constraintType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaConstraintType, "durationUnit": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaDurationUnit, "durationValue": Schema.Int, "slidingSchedule": Schema.optionalKey(Schema.Boolean), "transactionType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaTransactionType, "value": Schema.Int })

export type BalanceUpdateBalanceLimit200 = BalanceLimit

export const BalanceUpdateBalanceLimit200 = BalanceLimit

export type BalanceDeleteBalanceLimitPathParams = { readonly "pid": string, readonly "bdid": string, readonly "blid": string }

export const BalanceDeleteBalanceLimitPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "bdid": Schema.String.annotate({ "format": "uuid" }), "blid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceDeleteBalanceLimit204 = { readonly [x: string]: Schema.Json }

export const BalanceDeleteBalanceLimit204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type BalanceGetSubscriptionBalancesPathParams = { readonly "cid": string, readonly "pid": string }

export const BalanceGetSubscriptionBalancesPathParams = Schema.Struct({ "cid": Schema.String.annotate({ "format": "int" }), "pid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceGetSubscriptionBalancesQuery = { readonly "includeInternal"?: boolean }

export const BalanceGetSubscriptionBalancesQuery = Schema.Struct({ "includeInternal": Schema.optionalKey(Schema.Boolean) })

export type BalanceGetSubscriptionBalances200 = Balance_getSubscriptionBalances_Response_200

export const BalanceGetSubscriptionBalances200 = Balance_getSubscriptionBalances_Response_200

export type BalanceCreateSubscriptionBalancesPathParams = { readonly "pid": string, readonly "cid": string }

export const BalanceCreateSubscriptionBalancesPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "cid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceCreateSubscriptionBalancesRequestJson = { readonly "balanceDefinitionId": string }

export const BalanceCreateSubscriptionBalancesRequestJson = Schema.Struct({ "balanceDefinitionId": Schema.String })

export type BalanceCreateSubscriptionBalances200 = Balance_createSubscriptionBalances_Response_200

export const BalanceCreateSubscriptionBalances200 = Balance_createSubscriptionBalances_Response_200

export type BalanceGetContactBalancesPathParams = { readonly "pid": string }

export const BalanceGetContactBalancesPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceGetContactBalancesQuery = { readonly "includeInternal"?: boolean, readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: LoyaltyBalanceProgramsPidContactBalancesGetParametersSort, readonly "sortField"?: LoyaltyBalanceProgramsPidContactBalancesGetParametersSortField, readonly "balanceDefinitionId": string }

export const BalanceGetContactBalancesQuery = Schema.Struct({ "includeInternal": Schema.optionalKey(Schema.Boolean), "limit": Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(500).annotate({ "expected": "a value less than or equal to 500" }))), "offset": Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "sort": Schema.optionalKey(LoyaltyBalanceProgramsPidContactBalancesGetParametersSort), "sortField": Schema.optionalKey(LoyaltyBalanceProgramsPidContactBalancesGetParametersSortField), "balanceDefinitionId": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceGetContactBalances200 = Balance_getContactBalances_Response_200

export const BalanceGetContactBalances200 = Balance_getContactBalances_Response_200

export type BalanceBeginTransactionPathParams = { readonly "pid": string }

export const BalanceBeginTransactionPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceBeginTransactionRequestJson = { readonly "amount": number, readonly "transactionType"?: LoyaltyBalanceProgramsPidTransactionsPostRequestBodyContentApplicationJsonSchemaTransactionType, readonly "balanceDefinitionId": string, readonly "contactId"?: number, readonly "LoyaltySubscriptionId"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "ttl"?: number, readonly "eventTime"?: string, readonly "autoComplete"?: boolean, readonly "balanceExpiryInMinutes"?: number }

export const BalanceBeginTransactionRequestJson = Schema.Struct({ "amount": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), "transactionType": Schema.optionalKey(LoyaltyBalanceProgramsPidTransactionsPostRequestBodyContentApplicationJsonSchemaTransactionType), "balanceDefinitionId": Schema.String.annotate({ "format": "uuid" }), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))), "LoyaltySubscriptionId": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "ttl": Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(10).annotate({ "expected": "a value greater than or equal to 10" }))), "eventTime": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "autoComplete": Schema.optionalKey(Schema.Boolean), "balanceExpiryInMinutes": Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))) })

export type BalanceBeginTransaction200 = Transaction

export const BalanceBeginTransaction200 = Transaction

export type BalanceCompleteTransactionPathParams = { readonly "pid": string, readonly "tid": string }

export const BalanceCompleteTransactionPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "tid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceCompleteTransaction200 = Transaction

export const BalanceCompleteTransaction200 = Transaction

export type BalanceCancelTransactionPathParams = { readonly "pid": string, readonly "tid": string }

export const BalanceCancelTransactionPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "tid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceCancelTransaction200 = Transaction

export const BalanceCancelTransaction200 = Transaction

export type BalanceCreateBalanceOrderPathParams = { readonly "pid": string }

export const BalanceCreateBalanceOrderPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceCreateBalanceOrderRequestJson = { readonly "amount": number, readonly "balanceDefinitionId": string, readonly "contactId": number, readonly "dueAt": string, readonly "expiresAt"?: string, readonly "meta"?: { readonly [x: string]: Schema.Json }, readonly "source": LoyaltyBalanceProgramsPidCreateOrderPostRequestBodyContentApplicationJsonSchemaSource }

export const BalanceCreateBalanceOrderRequestJson = Schema.Struct({ "amount": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), "balanceDefinitionId": Schema.String, "contactId": Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })), "dueAt": Schema.String, "expiresAt": Schema.optionalKey(Schema.String), "meta": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "source": LoyaltyBalanceProgramsPidCreateOrderPostRequestBodyContentApplicationJsonSchemaSource })

export type BalanceCreateBalanceOrder200 = Balance_createBalanceOrder_Response_200

export const BalanceCreateBalanceOrder200 = Balance_createBalanceOrder_Response_200

export type BalanceGetActiveBalancesApiPathParams = { readonly "pid": string }

export const BalanceGetActiveBalancesApiPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceGetActiveBalancesApiQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sortField"?: LoyaltyBalanceProgramsPidActiveBalanceGetParametersSortField, readonly "sort"?: LoyaltyBalanceProgramsPidActiveBalanceGetParametersSort, readonly "contactId": number, readonly "balanceDefinitionId": string, readonly "includeInternal"?: boolean }

export const BalanceGetActiveBalancesApiQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(500).annotate({ "expected": "a value less than or equal to 500" }))), "offset": Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "sortField": Schema.optionalKey(LoyaltyBalanceProgramsPidActiveBalanceGetParametersSortField), "sort": Schema.optionalKey(LoyaltyBalanceProgramsPidActiveBalanceGetParametersSort), "contactId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })), "balanceDefinitionId": Schema.String.annotate({ "format": "uuid" }), "includeInternal": Schema.optionalKey(Schema.Boolean) })

export type BalanceGetActiveBalancesApi200 = Balance_getActiveBalancesApi_Response_200

export const BalanceGetActiveBalancesApi200 = Balance_getActiveBalancesApi_Response_200

export type BalanceGetTransactionHistoryApiPathParams = { readonly "pid": string }

export const BalanceGetTransactionHistoryApiPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type BalanceGetTransactionHistoryApiQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sortField"?: LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSortField, readonly "sort"?: LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSort, readonly "contactId": number, readonly "balanceDefinitionId": string, readonly "status"?: LoyaltyBalanceProgramsPidTransactionHistoryGetParametersStatus, readonly "transactionType"?: LoyaltyBalanceProgramsPidTransactionHistoryGetParametersTransactionType, readonly "loyaltySubscriptionId"?: string }

export const BalanceGetTransactionHistoryApiQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(500).annotate({ "expected": "a value less than or equal to 500" }))), "offset": Schema.optionalKey(Schema.Int.check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "sortField": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSortField> => LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSortField).annotate({ "default": "createdAt" })), "sort": Schema.optionalKey(LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSort), "contactId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })), "balanceDefinitionId": Schema.String.annotate({ "format": "uuid" }), "status": Schema.optionalKey(LoyaltyBalanceProgramsPidTransactionHistoryGetParametersStatus), "transactionType": Schema.optionalKey(LoyaltyBalanceProgramsPidTransactionHistoryGetParametersTransactionType), "loyaltySubscriptionId": Schema.optionalKey(Schema.String) })

export type BalanceGetTransactionHistoryApi200 = Balance_getTransactionHistoryApi_Response_200

export const BalanceGetTransactionHistoryApi200 = Balance_getTransactionHistoryApi_Response_200

export type TierGetListOfTierGroupsPathParams = { readonly "pid": string }

export const TierGetListOfTierGroupsPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type TierGetListOfTierGroupsQuery = { readonly "version"?: LoyaltyTierProgramsPidTierGroupsGetParametersVersion }

export const TierGetListOfTierGroupsQuery = Schema.Struct({ "version": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyTierProgramsPidTierGroupsGetParametersVersion> => LoyaltyTierProgramsPidTierGroupsGetParametersVersion).annotate({ "default": "draft" })) })

export type TierGetListOfTierGroups200 = Tier_getListOfTierGroups_Response_200

export const TierGetListOfTierGroups200 = Tier_getListOfTierGroups_Response_200

export type TierCreateTierGroupPathParams = { readonly "pid": string }

export const TierCreateTierGroupPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type TierCreateTierGroupRequestJson = { readonly "downgradeStrategy"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy, readonly "name": string, readonly "meta"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaMeta, readonly "tierOrder"?: globalThis.ReadonlyArray<string>, readonly "upgradeStrategy"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy, readonly "upgradeSchedule"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeSchedule, readonly "downgradeSchedule"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeSchedule }

export const TierCreateTierGroupRequestJson = Schema.Struct({ "downgradeStrategy": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy> => LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy).annotate({ "default": "real_time" })), "name": Schema.String, "meta": Schema.optionalKey(LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaMeta), "tierOrder": Schema.optionalKey(Schema.Array(Schema.String)), "upgradeStrategy": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy> => LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy).annotate({ "default": "real_time" })), "upgradeSchedule": Schema.optionalKey(LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeSchedule), "downgradeSchedule": Schema.optionalKey(LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeSchedule) })

export type TierCreateTierGroup200 = TierGroup1

export const TierCreateTierGroup200 = TierGroup1

export type TierGetTierGroupPathParams = { readonly "pid": string, readonly "gid": string }

export const TierGetTierGroupPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "gid": Schema.String.annotate({ "format": "uuid" }) })

export type TierGetTierGroupQuery = { readonly "version"?: LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion }

export const TierGetTierGroupQuery = Schema.Struct({ "version": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion> => LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion).annotate({ "default": "draft" })) })

export type TierGetTierGroup200 = TierGroup1

export const TierGetTierGroup200 = TierGroup1

export type TierUpdateTierGroupPathParams = { readonly "pid": string, readonly "gid": string }

export const TierUpdateTierGroupPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "gid": Schema.String.annotate({ "format": "uuid" }) })

export type TierUpdateTierGroupRequestJson = { readonly "downgradeStrategy": LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaDowngradeStrategy, readonly "name": string, readonly "meta"?: LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaMeta, readonly "tierOrder": globalThis.ReadonlyArray<string>, readonly "upgradeStrategy": LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaUpgradeStrategy }

export const TierUpdateTierGroupRequestJson = Schema.Struct({ "downgradeStrategy": LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaDowngradeStrategy, "name": Schema.String, "meta": Schema.optionalKey(LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaMeta), "tierOrder": Schema.Array(Schema.String.annotate({ "format": "uuid" })), "upgradeStrategy": LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaUpgradeStrategy })

export type TierUpdateTierGroup200 = TierGroup1

export const TierUpdateTierGroup200 = TierGroup1

export type TierDeleteTierGroupPathParams = { readonly "pid": string, readonly "gid": string }

export const TierDeleteTierGroupPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "gid": Schema.String.annotate({ "format": "uuid" }) })

export type TierDeleteTierGroup204 = { readonly [x: string]: Schema.Json }

export const TierDeleteTierGroup204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type TierGetLoyaltyProgramTierPathParams = { readonly "pid": string }

export const TierGetLoyaltyProgramTierPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }) })

export type TierGetLoyaltyProgramTierQuery = { readonly "version"?: LoyaltyTierProgramsPidTiersGetParametersVersion }

export const TierGetLoyaltyProgramTierQuery = Schema.Struct({ "version": Schema.optionalKey(Schema.suspend((): Schema.Codec<LoyaltyTierProgramsPidTiersGetParametersVersion> => LoyaltyTierProgramsPidTiersGetParametersVersion).annotate({ "default": "draft" })) })

export type TierGetLoyaltyProgramTier200 = Tier_getLoyaltyProgramTier_Response_200

export const TierGetLoyaltyProgramTier200 = Tier_getLoyaltyProgramTier_Response_200

export type TierCreateTierForTierGroupPathParams = { readonly "pid": string, readonly "gid": string }

export const TierCreateTierForTierGroupPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "gid": Schema.String.annotate({ "format": "uuid" }) })

export type TierCreateTierForTierGroupRequestJson = { readonly "accessConditions": globalThis.ReadonlyArray<LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaAccessConditionsItems>, readonly "imageRef"?: string, readonly "name": string, readonly "tierRewards"?: globalThis.ReadonlyArray<LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaTierRewardsItems> }

export const TierCreateTierForTierGroupRequestJson = Schema.Struct({ "accessConditions": Schema.Array(LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaAccessConditionsItems), "imageRef": Schema.optionalKey(Schema.String), "name": Schema.String, "tierRewards": Schema.optionalKey(Schema.Array(LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaTierRewardsItems)) })

export type TierCreateTierForTierGroup200 = Tier

export const TierCreateTierForTierGroup200 = Tier

export type TierUpdateTierPathParams = { readonly "pid": string, readonly "tid": string }

export const TierUpdateTierPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "tid": Schema.String.annotate({ "format": "uuid" }) })

export type TierUpdateTierRequestJson = { readonly "accessConditions": globalThis.ReadonlyArray<LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaAccessConditionsItems>, readonly "imageRef"?: string, readonly "name": string, readonly "tierRewards": globalThis.ReadonlyArray<LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaTierRewardsItems> }

export const TierUpdateTierRequestJson = Schema.Struct({ "accessConditions": Schema.Array(LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaAccessConditionsItems), "imageRef": Schema.optionalKey(Schema.String), "name": Schema.String, "tierRewards": Schema.Array(LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaTierRewardsItems) })

export type TierUpdateTier200 = Tier

export const TierUpdateTier200 = Tier

export type TierDeleteTierPathParams = { readonly "pid": string, readonly "tid": string }

export const TierDeleteTierPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "tid": Schema.String.annotate({ "format": "uuid" }) })

export type TierDeleteTier204 = { readonly [x: string]: Schema.Json }

export const TierDeleteTier204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type TierAddSubscriptionToTierPathParams = { readonly "pid": string, readonly "cid": string, readonly "tid": string }

export const TierAddSubscriptionToTierPathParams = Schema.Struct({ "pid": Schema.String.annotate({ "format": "uuid" }), "cid": Schema.String.annotate({ "format": "uuid" }), "tid": Schema.String.annotate({ "format": "uuid" }) })

export type TierAddSubscriptionToTier200 = Tier_addSubscriptionToTier_Response_200

export const TierAddSubscriptionToTier200 = Tier_addSubscriptionToTier_Response_200

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class ProgramGroup extends HttpApiGroup.make("program")
  .add(HttpApiEndpoint.get("getLPList", "/loyalty/config/programs", { query: ProgramGetLPListQuery, success: ProgramGetLPList200 })
      .annotate(OpenApi.Identifier, "program.getLPList")
      .annotate(OpenApi.Summary, "Get loyalty program list"), 
    HttpApiEndpoint.post("createNewLP", "/loyalty/config/programs", { payload: ProgramCreateNewLPRequestJson, success: ProgramCreateNewLP200 })
      .annotate(OpenApi.Identifier, "program.createNewLP")
      .annotate(OpenApi.Summary, "Create loyalty program"), 
    HttpApiEndpoint.get("getLoyaltyProgramInfo", "/loyalty/config/programs/:pid", { params: ProgramGetLoyaltyProgramInfoPathParams, success: ProgramGetLoyaltyProgramInfo200 })
      .annotate(OpenApi.Identifier, "program.getLoyaltyProgramInfo")
      .annotate(OpenApi.Summary, "Get loyalty program Info"), 
    HttpApiEndpoint.put("updateLoyaltyProgram", "/loyalty/config/programs/:pid", { params: ProgramUpdateLoyaltyProgramPathParams, payload: ProgramUpdateLoyaltyProgramRequestJson, success: ProgramUpdateLoyaltyProgram200 })
      .annotate(OpenApi.Identifier, "program.updateLoyaltyProgram")
      .annotate(OpenApi.Summary, "Update loyalty program"), 
    HttpApiEndpoint.delete("deleteLoyaltyProgram", "/loyalty/config/programs/:pid", { params: ProgramDeleteLoyaltyProgramPathParams, success: ProgramDeleteLoyaltyProgram204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "program.deleteLoyaltyProgram")
      .annotate(OpenApi.Summary, "Delete Loyalty Program"), 
    HttpApiEndpoint.patch("partiallyUpdateLoyaltyProgram", "/loyalty/config/programs/:pid", { params: ProgramPartiallyUpdateLoyaltyProgramPathParams, payload: ProgramPartiallyUpdateLoyaltyProgramRequestJson, success: ProgramPartiallyUpdateLoyaltyProgram200 })
      .annotate(OpenApi.Identifier, "program.partiallyUpdateLoyaltyProgram")
      .annotate(OpenApi.Summary, "Partially update loyalty program"), 
    HttpApiEndpoint.post("publishLoyaltyProgram", "/loyalty/config/programs/:pid/publish", { params: ProgramPublishLoyaltyProgramPathParams, success: ProgramPublishLoyaltyProgram200 })
      .annotate(OpenApi.Identifier, "program.publishLoyaltyProgram")
      .annotate(OpenApi.Summary, "Publish loyalty program"), 
    HttpApiEndpoint.post("subscribeToLoyaltyProgram", "/loyalty/config/programs/:pid/subscriptions", { params: ProgramSubscribeToLoyaltyProgramPathParams, payload: ProgramSubscribeToLoyaltyProgramRequestJson, success: ProgramSubscribeToLoyaltyProgram200 })
      .annotate(OpenApi.Identifier, "program.subscribeToLoyaltyProgram")
      .annotate(OpenApi.Summary, "Create subscription"), 
    HttpApiEndpoint.post("subscribeMemberToASubscription", "/loyalty/config/programs/:pid/subscription-members", { params: ProgramSubscribeMemberToASubscriptionPathParams, payload: ProgramSubscribeMemberToASubscriptionRequestJson, success: ProgramSubscribeMemberToASubscription200 })
      .annotate(OpenApi.Identifier, "program.subscribeMemberToASubscription")
      .annotate(OpenApi.Summary, "Create subscription member"), 
    HttpApiEndpoint.delete("deleteContactMembers", "/loyalty/config/programs/:pid/subscription-members", { params: ProgramDeleteContactMembersPathParams, query: ProgramDeleteContactMembersQuery, success: ProgramDeleteContactMembers204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "program.deleteContactMembers")
      .annotate(OpenApi.Summary, "Delete subscription member"), 
    HttpApiEndpoint.delete("deleteContactSubscription", "/loyalty/config/programs/:pid/contact/:cid", { params: ProgramDeleteContactSubscriptionPathParams, success: ProgramDeleteContactSubscription204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "program.deleteContactSubscription")
      .annotate(OpenApi.Summary, "Delete subscription"), 
    HttpApiEndpoint.get("getParameterSubscriptionInfo", "/loyalty/config/programs/:pid/account-info", { params: ProgramGetParameterSubscriptionInfoPathParams, query: ProgramGetParameterSubscriptionInfoQuery, success: ProgramGetParameterSubscriptionInfo200 })
      .annotate(OpenApi.Identifier, "program.getParameterSubscriptionInfo")
      .annotate(OpenApi.Summary, "Get Subscription Data")) {}

class RewardGroup extends HttpApiGroup.make("reward")
  .add(HttpApiEndpoint.get("getCodeCount", "/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count", { params: RewardGetCodeCountPathParams, success: RewardGetCodeCount200 })
      .annotate(OpenApi.Identifier, "reward.getCodeCount")
      .annotate(OpenApi.Summary, "Get code count"), 
    HttpApiEndpoint.get("getVoucherForAContact", "/loyalty/offer/programs/:pid/vouchers", { params: RewardGetVoucherForAContactPathParams, query: RewardGetVoucherForAContactQuery, success: RewardGetVoucherForAContact200 })
      .annotate(OpenApi.Identifier, "reward.getVoucherForAContact")
      .annotate(OpenApi.Summary, "Get voucher for a contact"), 
    HttpApiEndpoint.get("getRewardPageApi", "/loyalty/offer/programs/:pid/offers", { params: RewardGetRewardPageApiPathParams, query: RewardGetRewardPageApiQuery, success: RewardGetRewardPageApi200 })
      .annotate(OpenApi.Identifier, "reward.getRewardPageApi")
      .annotate(OpenApi.Summary, "Get Reward Page API"), 
    HttpApiEndpoint.post("createReward", "/loyalty/offer/programs/:pid/offers", { params: RewardCreateRewardPathParams, payload: RewardCreateRewardRequestJson, success: RewardCreateReward200 })
      .annotate(OpenApi.Identifier, "reward.createReward")
      .annotate(OpenApi.Summary, "Create a reward"), 
    HttpApiEndpoint.get("getRewardInformation", "/loyalty/offer/programs/:pid/rewards/:rid", { params: RewardGetRewardInformationPathParams, query: RewardGetRewardInformationQuery, success: RewardGetRewardInformation200 })
      .annotate(OpenApi.Identifier, "reward.getRewardInformation")
      .annotate(OpenApi.Summary, "Get reward information"), 
    HttpApiEndpoint.post("createVoucher", "/loyalty/offer/programs/:pid/rewards/attribute", { params: RewardCreateVoucherPathParams, payload: RewardCreateVoucherRequestJson, success: RewardCreateVoucher200 })
      .annotate(OpenApi.Identifier, "reward.createVoucher")
      .annotate(OpenApi.Summary, "Create a voucher"), 
    HttpApiEndpoint.post("redeemVoucher", "/loyalty/offer/programs/:pid/rewards/redeem", { params: RewardRedeemVoucherPathParams, payload: RewardRedeemVoucherRequestJson, success: RewardRedeemVoucher200 })
      .annotate(OpenApi.Identifier, "reward.redeemVoucher")
      .annotate(OpenApi.Summary, "Create redeem voucher request"), 
    HttpApiEndpoint.post("completeRedeemTransaction", "/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete", { params: RewardCompleteRedeemTransactionPathParams, success: RewardCompleteRedeemTransaction200 })
      .annotate(OpenApi.Identifier, "reward.completeRedeemTransaction")
      .annotate(OpenApi.Summary, "Complete redeem voucher request"), 
    HttpApiEndpoint.delete("revokeVouchers", "/loyalty/offer/programs/:pid/rewards/revoke", { params: RewardRevokeVouchersPathParams, query: RewardRevokeVouchersQuery, success: RewardRevokeVouchers204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "reward.revokeVouchers")
      .annotate(OpenApi.Summary, "Revoke vouchers"), 
    HttpApiEndpoint.post("validateReward", "/loyalty/offer/programs/:pid/rewards/validate", { params: RewardValidateRewardPathParams, payload: RewardValidateRewardRequestJson, success: RewardValidateReward200 })
      .annotate(OpenApi.Identifier, "reward.validateReward")
      .annotate(OpenApi.Summary, "Validate a reward")) {}

class BalanceGroup extends HttpApiGroup.make("balance")
  .add(HttpApiEndpoint.get("getBalanceDefinitionList", "/loyalty/balance/programs/:pid/balance-definitions", { params: BalanceGetBalanceDefinitionListPathParams, query: BalanceGetBalanceDefinitionListQuery, success: BalanceGetBalanceDefinitionList200 })
      .annotate(OpenApi.Identifier, "balance.getBalanceDefinitionList")
      .annotate(OpenApi.Summary, "Get balance definition list"), 
    HttpApiEndpoint.post("createBalanceDefinition", "/loyalty/balance/programs/:pid/balance-definitions", { params: BalanceCreateBalanceDefinitionPathParams, payload: BalanceCreateBalanceDefinitionRequestJson, success: BalanceCreateBalanceDefinition200 })
      .annotate(OpenApi.Identifier, "balance.createBalanceDefinition")
      .annotate(OpenApi.Summary, "Create balance definition"), 
    HttpApiEndpoint.get("getBalanceDefinition", "/loyalty/balance/programs/:pid/balance-definitions/:bdid", { params: BalanceGetBalanceDefinitionPathParams, query: BalanceGetBalanceDefinitionQuery, success: BalanceGetBalanceDefinition200 })
      .annotate(OpenApi.Identifier, "balance.getBalanceDefinition")
      .annotate(OpenApi.Summary, "Get balance definition"), 
    HttpApiEndpoint.put("updateBalanceDefinition", "/loyalty/balance/programs/:pid/balance-definitions/:bdid", { params: BalanceUpdateBalanceDefinitionPathParams, payload: BalanceUpdateBalanceDefinitionRequestJson, success: BalanceUpdateBalanceDefinition200 })
      .annotate(OpenApi.Identifier, "balance.updateBalanceDefinition")
      .annotate(OpenApi.Summary, "Update balance definition"), 
    HttpApiEndpoint.delete("deleteBalanceDefinition", "/loyalty/balance/programs/:pid/balance-definitions/:bdid", { params: BalanceDeleteBalanceDefinitionPathParams, success: BalanceDeleteBalanceDefinition204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "balance.deleteBalanceDefinition")
      .annotate(OpenApi.Summary, "Delete balance definition"), 
    HttpApiEndpoint.post("createBalanceLimit", "/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits", { params: BalanceCreateBalanceLimitPathParams, payload: BalanceCreateBalanceLimitRequestJson, success: BalanceCreateBalanceLimit200 })
      .annotate(OpenApi.Identifier, "balance.createBalanceLimit")
      .annotate(OpenApi.Summary, "Create balance limits"), 
    HttpApiEndpoint.get("getBalanceLimit", "/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid", { params: BalanceGetBalanceLimitPathParams, query: BalanceGetBalanceLimitQuery, success: BalanceGetBalanceLimit200 })
      .annotate(OpenApi.Identifier, "balance.getBalanceLimit")
      .annotate(OpenApi.Summary, "Get balance limits"), 
    HttpApiEndpoint.put("updateBalanceLimit", "/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid", { params: BalanceUpdateBalanceLimitPathParams, payload: BalanceUpdateBalanceLimitRequestJson, success: BalanceUpdateBalanceLimit200 })
      .annotate(OpenApi.Identifier, "balance.updateBalanceLimit")
      .annotate(OpenApi.Summary, "Updates balance limit"), 
    HttpApiEndpoint.delete("deleteBalanceLimit", "/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid", { params: BalanceDeleteBalanceLimitPathParams, success: BalanceDeleteBalanceLimit204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "balance.deleteBalanceLimit")
      .annotate(OpenApi.Summary, "Delete balance limit"), 
    HttpApiEndpoint.get("getSubscriptionBalances", "/loyalty/balance/programs/:pid/subscriptions/:cid/balances", { params: BalanceGetSubscriptionBalancesPathParams, query: BalanceGetSubscriptionBalancesQuery, success: BalanceGetSubscriptionBalances200 })
      .annotate(OpenApi.Identifier, "balance.getSubscriptionBalances")
      .annotate(OpenApi.Summary, "Get subscription balances"), 
    HttpApiEndpoint.post("createSubscriptionBalances", "/loyalty/balance/programs/:pid/subscriptions/:cid/balances", { params: BalanceCreateSubscriptionBalancesPathParams, payload: BalanceCreateSubscriptionBalancesRequestJson, success: BalanceCreateSubscriptionBalances200 })
      .annotate(OpenApi.Identifier, "balance.createSubscriptionBalances")
      .annotate(OpenApi.Summary, "Create subscription balances"), 
    HttpApiEndpoint.get("getContactBalances", "/loyalty/balance/programs/:pid/contact-balances", { params: BalanceGetContactBalancesPathParams, query: BalanceGetContactBalancesQuery, success: BalanceGetContactBalances200 })
      .annotate(OpenApi.Identifier, "balance.getContactBalances")
      .annotate(OpenApi.Summary, "Get balance list"), 
    HttpApiEndpoint.post("beginTransaction", "/loyalty/balance/programs/:pid/transactions", { params: BalanceBeginTransactionPathParams, payload: BalanceBeginTransactionRequestJson, success: BalanceBeginTransaction200 })
      .annotate(OpenApi.Identifier, "balance.beginTransaction")
      .annotate(OpenApi.Summary, "Create new transaction"), 
    HttpApiEndpoint.post("completeTransaction", "/loyalty/balance/programs/:pid/transactions/:tid/complete", { params: BalanceCompleteTransactionPathParams, success: BalanceCompleteTransaction200 })
      .annotate(OpenApi.Identifier, "balance.completeTransaction")
      .annotate(OpenApi.Summary, "Complete transaction"), 
    HttpApiEndpoint.post("cancelTransaction", "/loyalty/balance/programs/:pid/transactions/:tid/cancel", { params: BalanceCancelTransactionPathParams, success: BalanceCancelTransaction200 })
      .annotate(OpenApi.Identifier, "balance.cancelTransaction")
      .annotate(OpenApi.Summary, "Cancel transaction"), 
    HttpApiEndpoint.post("createBalanceOrder", "/loyalty/balance/programs/:pid/create-order", { params: BalanceCreateBalanceOrderPathParams, payload: BalanceCreateBalanceOrderRequestJson, success: BalanceCreateBalanceOrder200 })
      .annotate(OpenApi.Identifier, "balance.createBalanceOrder")
      .annotate(OpenApi.Summary, "Create balance order"), 
    HttpApiEndpoint.get("getActiveBalancesApi", "/loyalty/balance/programs/:pid/active-balance", { params: BalanceGetActiveBalancesApiPathParams, query: BalanceGetActiveBalancesApiQuery, success: BalanceGetActiveBalancesApi200 })
      .annotate(OpenApi.Identifier, "balance.getActiveBalancesApi")
      .annotate(OpenApi.Summary, "Get Active Balances API"), 
    HttpApiEndpoint.get("getTransactionHistoryApi", "/loyalty/balance/programs/:pid/transaction-history", { params: BalanceGetTransactionHistoryApiPathParams, query: BalanceGetTransactionHistoryApiQuery, success: BalanceGetTransactionHistoryApi200 })
      .annotate(OpenApi.Identifier, "balance.getTransactionHistoryApi")
      .annotate(OpenApi.Summary, "Get Transaction History API")) {}

class TierGroup extends HttpApiGroup.make("tier")
  .add(HttpApiEndpoint.get("getListOfTierGroups", "/loyalty/tier/programs/:pid/tier-groups", { params: TierGetListOfTierGroupsPathParams, query: TierGetListOfTierGroupsQuery, success: TierGetListOfTierGroups200 })
      .annotate(OpenApi.Identifier, "tier.getListOfTierGroups")
      .annotate(OpenApi.Summary, "List tier groups"), 
    HttpApiEndpoint.post("createTierGroup", "/loyalty/tier/programs/:pid/tier-groups", { params: TierCreateTierGroupPathParams, payload: TierCreateTierGroupRequestJson, success: TierCreateTierGroup200 })
      .annotate(OpenApi.Identifier, "tier.createTierGroup")
      .annotate(OpenApi.Summary, "Create a tier group"), 
    HttpApiEndpoint.get("getTierGroup", "/loyalty/tier/programs/:pid/tier-groups/:gid", { params: TierGetTierGroupPathParams, query: TierGetTierGroupQuery, success: TierGetTierGroup200 })
      .annotate(OpenApi.Identifier, "tier.getTierGroup")
      .annotate(OpenApi.Summary, "Get tier group"), 
    HttpApiEndpoint.put("updateTierGroup", "/loyalty/tier/programs/:pid/tier-groups/:gid", { params: TierUpdateTierGroupPathParams, payload: TierUpdateTierGroupRequestJson, success: TierUpdateTierGroup200 })
      .annotate(OpenApi.Identifier, "tier.updateTierGroup")
      .annotate(OpenApi.Summary, "Update tier group"), 
    HttpApiEndpoint.delete("deleteTierGroup", "/loyalty/tier/programs/:pid/tier-groups/:gid", { params: TierDeleteTierGroupPathParams, success: TierDeleteTierGroup204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "tier.deleteTierGroup")
      .annotate(OpenApi.Summary, "Delete tier group"), 
    HttpApiEndpoint.get("getLoyaltyProgramTier", "/loyalty/tier/programs/:pid/tiers", { params: TierGetLoyaltyProgramTierPathParams, query: TierGetLoyaltyProgramTierQuery, success: TierGetLoyaltyProgramTier200 })
      .annotate(OpenApi.Identifier, "tier.getLoyaltyProgramTier")
      .annotate(OpenApi.Summary, "List tiers"), 
    HttpApiEndpoint.post("createTierForTierGroup", "/loyalty/tier/programs/:pid/tier-groups/:gid/tiers", { params: TierCreateTierForTierGroupPathParams, payload: TierCreateTierForTierGroupRequestJson, success: TierCreateTierForTierGroup200 })
      .annotate(OpenApi.Identifier, "tier.createTierForTierGroup")
      .annotate(OpenApi.Summary, "Create a tier"), 
    HttpApiEndpoint.put("updateTier", "/loyalty/tier/programs/:pid/tiers/:tid", { params: TierUpdateTierPathParams, payload: TierUpdateTierRequestJson, success: TierUpdateTier200 })
      .annotate(OpenApi.Identifier, "tier.updateTier")
      .annotate(OpenApi.Summary, "Update tier"), 
    HttpApiEndpoint.delete("deleteTier", "/loyalty/tier/programs/:pid/tiers/:tid", { params: TierDeleteTierPathParams, success: TierDeleteTier204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "tier.deleteTier")
      .annotate(OpenApi.Summary, "Delete tier"), 
    HttpApiEndpoint.post("addSubscriptionToTier", "/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid", { params: TierAddSubscriptionToTierPathParams, success: TierAddSubscriptionToTier200 })
      .annotate(OpenApi.Identifier, "tier.addSubscriptionToTier")
      .annotate(OpenApi.Summary, "Assign a tier")) {}

export class Loyalty extends HttpApi.make("Loyalty")
  .annotate(OpenApi.Title, "Loyalty")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(ProgramGroup, RewardGroup, BalanceGroup, TierGroup) {}
