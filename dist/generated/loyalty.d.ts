import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type LoyaltyConfigProgramsGetParametersSortField = "name" | "created_at" | "updated_at";
export declare const LoyaltyConfigProgramsGetParametersSortField: Schema.Literals<readonly ["name", "created_at", "updated_at"]>;
export type LoyaltyConfigProgramsGetParametersSort = "asc" | "desc";
export declare const LoyaltyConfigProgramsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type LoyaltyProgramState = "inactive" | "active" | "draft";
export declare const LoyaltyProgramState: Schema.Literals<readonly ["inactive", "active", "draft"]>;
export type LoyaltyProgram = {
    readonly "id"?: string;
    readonly "name"?: string;
    readonly "description"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "state"?: LoyaltyProgramState;
    readonly "subscriptionPoolId"?: string;
    readonly "subscriptionGeneratorId"?: string;
    readonly "pattern"?: string;
    readonly "codeCount"?: number;
    readonly "documentId"?: string;
    readonly "birthdayAttribute"?: string;
    readonly "createdAt"?: string;
    readonly "updatedAt"?: string;
};
export declare const LoyaltyProgram: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
    readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
    readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
    readonly pattern: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Program_getLPList_Response_200 = {
    readonly "items"?: globalThis.ReadonlyArray<LoyaltyProgram>;
};
export declare const Program_getLPList_Response_200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
        readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
        readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
        readonly pattern: Schema.optionalKey<Schema.String>;
        readonly codeCount: Schema.optionalKey<Schema.Number>;
        readonly documentId: Schema.optionalKey<Schema.String>;
        readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type LoyaltyConfigProgramsPidPutRequestBodyContentApplicationJsonSchemaMeta = {
    readonly [x: string]: Schema.Json;
};
export declare const LoyaltyConfigProgramsPidPutRequestBodyContentApplicationJsonSchemaMeta: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type LoyaltyConfigProgramsPidPatchRequestBodyContentApplicationJsonSchemaMeta = {
    readonly [x: string]: Schema.Json;
};
export declare const LoyaltyConfigProgramsPidPatchRequestBodyContentApplicationJsonSchemaMeta: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Program_publishLoyaltyProgram_Response_200 = {
    readonly [x: string]: Schema.Json;
};
export declare const Program_publishLoyaltyProgram_Response_200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Program_subscribeToLoyaltyProgram_Response_200 = {
    readonly "organizationId"?: number;
    readonly "loyaltyProgramId"?: string;
    readonly "versionId"?: number;
    readonly "contactId"?: number;
    readonly "loyaltySubscriptionId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "createdAt"?: string;
    readonly "updatedAt"?: string;
};
export declare const Program_subscribeToLoyaltyProgram_Response_200: Schema.Struct<{
    readonly organizationId: Schema.optionalKey<Schema.Number>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly versionId: Schema.optionalKey<Schema.Int>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Program_subscribeMemberToASubscription_Response_200 = {
    readonly "organizationId"?: number;
    readonly "ownerContactId"?: number;
    readonly "memberContactIds"?: globalThis.ReadonlyArray<number>;
    readonly "createdAt"?: string;
    readonly "updatedAt"?: string;
};
export declare const Program_subscribeMemberToASubscription_Response_200: Schema.Struct<{
    readonly organizationId: Schema.optionalKey<Schema.Number>;
    readonly ownerContactId: Schema.optionalKey<Schema.Number>;
    readonly memberContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalanceBalancesItems = {
    readonly "balanceDefinitionId"?: string;
    readonly "balanceDefinitionName"?: string;
    readonly "value"?: number;
};
export declare const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalanceBalancesItems: Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionName: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Number>;
}>;
export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalance = {
    readonly "balances"?: globalThis.ReadonlyArray<LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalanceBalancesItems>;
    readonly "contactId"?: number;
    readonly "loyaltyProgramId"?: string;
};
export declare const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalance: Schema.Struct<{
    readonly balances: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly balanceDefinitionName: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembersItems = {
    readonly "createdAt"?: string;
    readonly "memberContactId"?: number;
    readonly "updatedAt"?: string;
};
export declare const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembersItems: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly memberContactId: Schema.optionalKey<Schema.Int>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembership = {
    readonly "createdAt"?: string;
    readonly "loyaltySubscriptionId"?: string;
    readonly "updatedAt"?: string;
};
export declare const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembership: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItemsUnit = "PERCENT" | "EUR" | "USD" | "MXN" | "GBP" | "INR" | "CAD" | "SGD" | "RON" | "JPY" | "MYR" | "CLP" | "PEN" | "MAD" | "AUD" | "CHF" | "BRL";
export declare const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItemsUnit: Schema.Literals<readonly ["PERCENT", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>;
export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItems = {
    readonly "code"?: string;
    readonly "contactId"?: number;
    readonly "createdAt"?: string;
    readonly "expirationDate"?: string;
    readonly "id"?: string;
    readonly "loyaltyProgramId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "publicDescription"?: string;
    readonly "rewardId"?: string;
    readonly "rewardName"?: string;
    readonly "unit"?: LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItemsUnit;
    readonly "updatedAt"?: string;
    readonly "validFrom"?: string;
    readonly "value"?: number;
};
export declare const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItems: Schema.Struct<{
    readonly code: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly publicDescription: Schema.optionalKey<Schema.String>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
    readonly rewardName: Schema.optionalKey<Schema.String>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["PERCENT", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly validFrom: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Number>;
}>;
export type LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaTierItems = {
    readonly "contactId"?: number;
    readonly "createdAt"?: string;
    readonly "groupId"?: string;
    readonly "groupName"?: string;
    readonly "loyaltyProgramId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "tierId"?: string;
    readonly "tierName"?: string;
    readonly "updatedAt"?: string;
};
export declare const LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaTierItems: Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly groupName: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly tierId: Schema.optionalKey<Schema.String>;
    readonly tierName: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Program_getParameterSubscriptionInfo_Response_200 = {
    readonly "balance"?: LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaBalance;
    readonly "loyaltyProgramName"?: string;
    readonly "members"?: globalThis.ReadonlyArray<LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembersItems>;
    readonly "membership"?: LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaMembership;
    readonly "reward"?: globalThis.ReadonlyArray<LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaRewardItems>;
    readonly "tier"?: globalThis.ReadonlyArray<LoyaltyConfigProgramsPidAccountInfoGetResponsesContentApplicationJsonSchemaTierItems>;
};
export declare const Program_getParameterSubscriptionInfo_Response_200: Schema.Struct<{
    readonly balance: Schema.optionalKey<Schema.Struct<{
        readonly balances: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
            readonly balanceDefinitionName: Schema.optionalKey<Schema.String>;
            readonly value: Schema.optionalKey<Schema.Number>;
        }>>>;
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    }>>;
    readonly loyaltyProgramName: Schema.optionalKey<Schema.String>;
    readonly members: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly memberContactId: Schema.optionalKey<Schema.Int>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly membership: Schema.optionalKey<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly reward: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly code: Schema.optionalKey<Schema.String>;
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly expirationDate: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly publicDescription: Schema.optionalKey<Schema.String>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly rewardName: Schema.optionalKey<Schema.String>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["PERCENT", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly validFrom: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly tier: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly groupId: Schema.optionalKey<Schema.String>;
        readonly groupName: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly tierId: Schema.optionalKey<Schema.String>;
        readonly tierName: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type Reward_getCodeCount_Response_200 = {
    readonly "count"?: number;
};
export declare const Reward_getCodeCount_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
}>;
export type LoyaltyOfferProgramsPidVouchersGetParametersSort = "asc" | "desc";
export declare const LoyaltyOfferProgramsPidVouchersGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type LoyaltyOfferProgramsPidVouchersGetParametersSortField = "updatedAt" | "createdAt";
export declare const LoyaltyOfferProgramsPidVouchersGetParametersSortField: Schema.Literals<readonly ["updatedAt", "createdAt"]>;
export type LoyaltyOfferProgramsPidVouchersGetResponsesContentApplicationJsonSchemaContactRewardsItems = {
    readonly "code"?: string;
    readonly "consumedAt"?: string;
    readonly "createdAt"?: string;
    readonly "expirationDate"?: string;
    readonly "id"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "rewardId"?: string;
    readonly "unit"?: string;
    readonly "updatedAt"?: string;
    readonly "value"?: number;
    readonly "validFrom"?: string;
};
export declare const LoyaltyOfferProgramsPidVouchersGetResponsesContentApplicationJsonSchemaContactRewardsItems: Schema.Struct<{
    readonly code: Schema.optionalKey<Schema.String>;
    readonly consumedAt: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
    readonly unit: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly validFrom: Schema.optionalKey<Schema.String>;
}>;
export type Reward_getVoucherForAContact_Response_200 = {
    readonly "contactId"?: number;
    readonly "contactRewards"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidVouchersGetResponsesContentApplicationJsonSchemaContactRewardsItems>;
    readonly "count"?: number;
    readonly "loyaltyProgramId"?: string;
    readonly "loyaltySubscriptionId"?: string;
};
export declare const Reward_getVoucherForAContact_Response_200: Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly contactRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly code: Schema.optionalKey<Schema.String>;
        readonly consumedAt: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly expirationDate: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly unit: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Number>;
        readonly validFrom: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidOffersGetParametersVersion = "active" | "draft";
export declare const LoyaltyOfferProgramsPidOffersGetParametersVersion: Schema.Literals<readonly ["active", "draft"]>;
export type LoyaltyOfferProgramsPidOffersGetResponsesContentApplicationJsonSchemaItemsItems = {
    readonly "createdAt"?: string;
    readonly "endDate"?: string;
    readonly "id"?: string;
    readonly "loyaltyProgramId"?: string;
    readonly "name"?: string;
    readonly "publicImage"?: string;
    readonly "startDate"?: string;
    readonly "state"?: string;
    readonly "updatedAt"?: string;
};
export declare const LoyaltyOfferProgramsPidOffersGetResponsesContentApplicationJsonSchemaItemsItems: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly publicImage: Schema.optionalKey<Schema.String>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly state: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Reward_getRewardPageApi_Response_200 = {
    readonly "items"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidOffersGetResponsesContentApplicationJsonSchemaItemsItems>;
    readonly "totalCount"?: number;
};
export declare const Reward_getRewardPageApi_Response_200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly endDate: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly publicImage: Schema.optionalKey<Schema.String>;
        readonly startDate: Schema.optionalKey<Schema.String>;
        readonly state: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly totalCount: Schema.optionalKey<Schema.Int>;
}>;
export type Reward_createReward_Response_200 = {
    readonly "id"?: string;
    readonly "loyaltyProgramId"?: string;
    readonly "name"?: string;
    readonly "publicDescription"?: string;
    readonly "publicImage"?: string;
    readonly "publicName"?: string;
    readonly "createdAt"?: string;
    readonly "updatedAt"?: string;
};
export declare const Reward_createReward_Response_200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly publicDescription: Schema.optionalKey<Schema.String>;
    readonly publicImage: Schema.optionalKey<Schema.String>;
    readonly publicName: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidRewardsRidGetParametersVersion = "active" | "draft";
export declare const LoyaltyOfferProgramsPidRewardsRidGetParametersVersion: Schema.Literals<readonly ["active", "draft"]>;
export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier = "startOfPeriod" | "endOfPeriod" | "noModification";
export declare const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier: Schema.Literals<readonly ["startOfPeriod", "endOfPeriod", "noModification"]>;
export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaGenerator = {
    readonly "createdAt"?: string;
    readonly "description"?: string;
    readonly "id"?: string;
    readonly "name"?: string;
    readonly "pattern"?: string;
    readonly "updatedAt"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaGenerator: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly pattern: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaLimitsItems = {
    readonly "createdAt"?: string;
    readonly "durationUnit"?: string;
    readonly "durationValue"?: number;
    readonly "limitValue"?: number;
    readonly "rewardLimitId"?: string;
    readonly "slidingSchedule"?: boolean;
    readonly "type"?: string;
    readonly "updatedAt"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaLimitsItems: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly durationUnit: Schema.optionalKey<Schema.String>;
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly limitValue: Schema.optionalKey<Schema.Int>;
    readonly rewardLimitId: Schema.optionalKey<Schema.String>;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly type: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaProductsItems = {
    readonly "createdAt"?: string;
    readonly "imageRef"?: string;
    readonly "productId"?: string;
    readonly "value"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaProductsItems: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly productId: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRewardConfigs = {
    readonly "attribution"?: string;
    readonly "code"?: string;
    readonly "value"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRewardConfigs: Schema.Struct<{
    readonly attribution: Schema.optionalKey<Schema.String>;
    readonly code: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.String>;
}>;
export type NodeResponse = {
    readonly "args"?: globalThis.ReadonlyArray<NodeResponse>;
    readonly "array"?: globalThis.ReadonlyArray<NodeResponse>;
    readonly "boolean"?: boolean;
    readonly "description"?: string;
    readonly "float"?: number;
    readonly "int"?: number;
    readonly "op"?: string;
    readonly "string"?: string;
};
export declare const NodeResponse: Schema.Struct<{
    readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
    readonly boolean: Schema.optionalKey<Schema.Boolean>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly float: Schema.optionalKey<Schema.Number>;
    readonly int: Schema.optionalKey<Schema.Number>;
    readonly op: Schema.optionalKey<Schema.String>;
    readonly string: Schema.optionalKey<Schema.String>;
}>;
export type ValueResponse = {
    readonly "array"?: globalThis.ReadonlyArray<ValueResponse>;
    readonly "boolean"?: boolean;
    readonly "contactProperty"?: string;
    readonly "date"?: string;
    readonly "eventProperty"?: string;
    readonly "expression"?: NodeResponse;
    readonly "number"?: number;
    readonly "string"?: string;
};
export declare const ValueResponse: Schema.Struct<{
    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
    readonly boolean: Schema.optionalKey<Schema.Boolean>;
    readonly contactProperty: Schema.optionalKey<Schema.String>;
    readonly date: Schema.optionalKey<Schema.String>;
    readonly eventProperty: Schema.optionalKey<Schema.String>;
    readonly expression: Schema.optionalKey<Schema.Struct<{
        readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
        readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
        readonly boolean: Schema.optionalKey<Schema.Boolean>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly float: Schema.optionalKey<Schema.Number>;
        readonly int: Schema.optionalKey<Schema.Number>;
        readonly op: Schema.optionalKey<Schema.String>;
        readonly string: Schema.optionalKey<Schema.String>;
    }>>;
    readonly number: Schema.optionalKey<Schema.Number>;
    readonly string: Schema.optionalKey<Schema.String>;
}>;
export type RuleConditionResponse = {
    readonly "and"?: globalThis.ReadonlyArray<RuleConditionResponse>;
    readonly "lhs"?: ValueResponse;
    readonly "op"?: string;
    readonly "or"?: globalThis.ReadonlyArray<RuleConditionResponse>;
    readonly "rhs"?: ValueResponse;
};
export declare const RuleConditionResponse: Schema.Struct<{
    readonly and: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<RuleConditionResponse, RuleConditionResponse, never, never>>>>;
    readonly lhs: Schema.optionalKey<Schema.Struct<{
        readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
        readonly boolean: Schema.optionalKey<Schema.Boolean>;
        readonly contactProperty: Schema.optionalKey<Schema.String>;
        readonly date: Schema.optionalKey<Schema.String>;
        readonly eventProperty: Schema.optionalKey<Schema.String>;
        readonly expression: Schema.optionalKey<Schema.Struct<{
            readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
            readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
            readonly boolean: Schema.optionalKey<Schema.Boolean>;
            readonly description: Schema.optionalKey<Schema.String>;
            readonly float: Schema.optionalKey<Schema.Number>;
            readonly int: Schema.optionalKey<Schema.Number>;
            readonly op: Schema.optionalKey<Schema.String>;
            readonly string: Schema.optionalKey<Schema.String>;
        }>>;
        readonly number: Schema.optionalKey<Schema.Number>;
        readonly string: Schema.optionalKey<Schema.String>;
    }>>;
    readonly op: Schema.optionalKey<Schema.String>;
    readonly or: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<RuleConditionResponse, RuleConditionResponse, never, never>>>>;
    readonly rhs: Schema.optionalKey<Schema.Struct<{
        readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
        readonly boolean: Schema.optionalKey<Schema.Boolean>;
        readonly contactProperty: Schema.optionalKey<Schema.String>;
        readonly date: Schema.optionalKey<Schema.String>;
        readonly eventProperty: Schema.optionalKey<Schema.String>;
        readonly expression: Schema.optionalKey<Schema.Struct<{
            readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
            readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
            readonly boolean: Schema.optionalKey<Schema.Boolean>;
            readonly description: Schema.optionalKey<Schema.String>;
            readonly float: Schema.optionalKey<Schema.Number>;
            readonly int: Schema.optionalKey<Schema.Number>;
            readonly op: Schema.optionalKey<Schema.String>;
            readonly string: Schema.optionalKey<Schema.String>;
        }>>;
        readonly number: Schema.optionalKey<Schema.Number>;
        readonly string: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleEvent = {
    readonly "name"?: string;
    readonly "source"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleEvent: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly source: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItemsParametersItems = {
    readonly "name"?: string;
    readonly "value"?: ValueResponse;
};
export declare const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItemsParametersItems: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Struct<{
        readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
        readonly boolean: Schema.optionalKey<Schema.Boolean>;
        readonly contactProperty: Schema.optionalKey<Schema.String>;
        readonly date: Schema.optionalKey<Schema.String>;
        readonly eventProperty: Schema.optionalKey<Schema.String>;
        readonly expression: Schema.optionalKey<Schema.Struct<{
            readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
            readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
            readonly boolean: Schema.optionalKey<Schema.Boolean>;
            readonly description: Schema.optionalKey<Schema.String>;
            readonly float: Schema.optionalKey<Schema.Number>;
            readonly int: Schema.optionalKey<Schema.Number>;
            readonly op: Schema.optionalKey<Schema.String>;
            readonly string: Schema.optionalKey<Schema.String>;
        }>>;
        readonly number: Schema.optionalKey<Schema.Number>;
        readonly string: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItems = {
    readonly "action"?: string;
    readonly "parameters"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItemsParametersItems>;
    readonly "service"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItems: Schema.Struct<{
    readonly action: Schema.optionalKey<Schema.String>;
    readonly parameters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Struct<{
            readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
            readonly boolean: Schema.optionalKey<Schema.Boolean>;
            readonly contactProperty: Schema.optionalKey<Schema.String>;
            readonly date: Schema.optionalKey<Schema.String>;
            readonly eventProperty: Schema.optionalKey<Schema.String>;
            readonly expression: Schema.optionalKey<Schema.Struct<{
                readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                readonly boolean: Schema.optionalKey<Schema.Boolean>;
                readonly description: Schema.optionalKey<Schema.String>;
                readonly float: Schema.optionalKey<Schema.Number>;
                readonly int: Schema.optionalKey<Schema.Number>;
                readonly op: Schema.optionalKey<Schema.String>;
                readonly string: Schema.optionalKey<Schema.String>;
            }>>;
            readonly number: Schema.optionalKey<Schema.Number>;
            readonly string: Schema.optionalKey<Schema.String>;
        }>>;
    }>>>;
    readonly service: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRule = {
    readonly "condition"?: RuleConditionResponse;
    readonly "createdAt"?: string;
    readonly "description"?: string;
    readonly "event"?: LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleEvent;
    readonly "isInternal"?: boolean;
    readonly "loyaltyProgramId"?: string;
    readonly "loyaltyVersionId"?: number;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "name"?: string;
    readonly "results"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRuleResultsItems>;
    readonly "ruleId"?: string;
    readonly "ruleType"?: string;
    readonly "updatedAt"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRule: Schema.Struct<{
    readonly condition: Schema.optionalKey<Schema.Struct<{
        readonly and: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<RuleConditionResponse, RuleConditionResponse, never, never>>>>;
        readonly lhs: Schema.optionalKey<Schema.Struct<{
            readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
            readonly boolean: Schema.optionalKey<Schema.Boolean>;
            readonly contactProperty: Schema.optionalKey<Schema.String>;
            readonly date: Schema.optionalKey<Schema.String>;
            readonly eventProperty: Schema.optionalKey<Schema.String>;
            readonly expression: Schema.optionalKey<Schema.Struct<{
                readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                readonly boolean: Schema.optionalKey<Schema.Boolean>;
                readonly description: Schema.optionalKey<Schema.String>;
                readonly float: Schema.optionalKey<Schema.Number>;
                readonly int: Schema.optionalKey<Schema.Number>;
                readonly op: Schema.optionalKey<Schema.String>;
                readonly string: Schema.optionalKey<Schema.String>;
            }>>;
            readonly number: Schema.optionalKey<Schema.Number>;
            readonly string: Schema.optionalKey<Schema.String>;
        }>>;
        readonly op: Schema.optionalKey<Schema.String>;
        readonly or: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<RuleConditionResponse, RuleConditionResponse, never, never>>>>;
        readonly rhs: Schema.optionalKey<Schema.Struct<{
            readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
            readonly boolean: Schema.optionalKey<Schema.Boolean>;
            readonly contactProperty: Schema.optionalKey<Schema.String>;
            readonly date: Schema.optionalKey<Schema.String>;
            readonly eventProperty: Schema.optionalKey<Schema.String>;
            readonly expression: Schema.optionalKey<Schema.Struct<{
                readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                readonly boolean: Schema.optionalKey<Schema.Boolean>;
                readonly description: Schema.optionalKey<Schema.String>;
                readonly float: Schema.optionalKey<Schema.Number>;
                readonly int: Schema.optionalKey<Schema.Number>;
                readonly op: Schema.optionalKey<Schema.String>;
                readonly string: Schema.optionalKey<Schema.String>;
            }>>;
            readonly number: Schema.optionalKey<Schema.Number>;
            readonly string: Schema.optionalKey<Schema.String>;
        }>>;
    }>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly event: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly source: Schema.optionalKey<Schema.String>;
    }>>;
    readonly isInternal: Schema.optionalKey<Schema.Boolean>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly loyaltyVersionId: Schema.optionalKey<Schema.Int>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly results: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly action: Schema.optionalKey<Schema.String>;
        readonly parameters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly name: Schema.optionalKey<Schema.String>;
            readonly value: Schema.optionalKey<Schema.Struct<{
                readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
                readonly boolean: Schema.optionalKey<Schema.Boolean>;
                readonly contactProperty: Schema.optionalKey<Schema.String>;
                readonly date: Schema.optionalKey<Schema.String>;
                readonly eventProperty: Schema.optionalKey<Schema.String>;
                readonly expression: Schema.optionalKey<Schema.Struct<{
                    readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly boolean: Schema.optionalKey<Schema.Boolean>;
                    readonly description: Schema.optionalKey<Schema.String>;
                    readonly float: Schema.optionalKey<Schema.Number>;
                    readonly int: Schema.optionalKey<Schema.Number>;
                    readonly op: Schema.optionalKey<Schema.String>;
                    readonly string: Schema.optionalKey<Schema.String>;
                }>>;
                readonly number: Schema.optionalKey<Schema.Number>;
                readonly string: Schema.optionalKey<Schema.String>;
            }>>;
        }>>>;
        readonly service: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly ruleId: Schema.optionalKey<Schema.String>;
    readonly ruleType: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Reward_getRewardInformation_Response_200 = {
    readonly "attributionPerConsumer"?: number;
    readonly "balanceDefinitionId"?: string;
    readonly "code"?: string;
    readonly "codeCount"?: number;
    readonly "codeGeneratorId"?: string;
    readonly "codePoolId"?: string;
    readonly "config"?: string;
    readonly "createdAt"?: string;
    readonly "disabledAt"?: string;
    readonly "endDate"?: string;
    readonly "expirationDate"?: string;
    readonly "expirationModifier"?: LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier;
    readonly "expirationUnit"?: string;
    readonly "expirationValue"?: number;
    readonly "generator"?: LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaGenerator;
    readonly "id"?: string;
    readonly "limits"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaLimitsItems>;
    readonly "loyaltyProgramId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "name"?: string;
    readonly "products"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaProductsItems>;
    readonly "publicDescription"?: string;
    readonly "publicImage"?: string;
    readonly "publicName"?: string;
    readonly "redeemPerConsumer"?: number;
    readonly "redeemRules"?: globalThis.ReadonlyArray<string>;
    readonly "rewardConfigs"?: LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRewardConfigs;
    readonly "rule"?: LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaRule;
    readonly "startDate"?: string;
    readonly "subtractBalanceDefinitionId"?: string;
    readonly "subtractBalanceStrategy"?: string;
    readonly "subtractBalanceValue"?: number;
    readonly "subtractTotalBalance"?: boolean;
    readonly "totalAttribution"?: number;
    readonly "totalRedeem"?: number;
    readonly "triggerId"?: string;
    readonly "unit"?: string;
    readonly "updatedAt"?: string;
    readonly "value"?: number;
    readonly "valueType"?: string;
};
export declare const Reward_getRewardInformation_Response_200: Schema.Struct<{
    readonly attributionPerConsumer: Schema.optionalKey<Schema.Int>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly code: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly codeGeneratorId: Schema.optionalKey<Schema.String>;
    readonly codePoolId: Schema.optionalKey<Schema.String>;
    readonly config: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly disabledAt: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly expirationModifier: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier, LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier, never, never>>>;
    readonly expirationUnit: Schema.optionalKey<Schema.String>;
    readonly expirationValue: Schema.optionalKey<Schema.Int>;
    readonly generator: Schema.optionalKey<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly pattern: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly limits: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly durationUnit: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly limitValue: Schema.optionalKey<Schema.Int>;
        readonly rewardLimitId: Schema.optionalKey<Schema.String>;
        readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly products: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly imageRef: Schema.optionalKey<Schema.String>;
        readonly productId: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly publicDescription: Schema.optionalKey<Schema.String>;
    readonly publicImage: Schema.optionalKey<Schema.String>;
    readonly publicName: Schema.optionalKey<Schema.String>;
    readonly redeemPerConsumer: Schema.optionalKey<Schema.Int>;
    readonly redeemRules: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly rewardConfigs: Schema.optionalKey<Schema.Struct<{
        readonly attribution: Schema.optionalKey<Schema.String>;
        readonly code: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>;
    readonly rule: Schema.optionalKey<Schema.Struct<{
        readonly condition: Schema.optionalKey<Schema.Struct<{
            readonly and: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<RuleConditionResponse, RuleConditionResponse, never, never>>>>;
            readonly lhs: Schema.optionalKey<Schema.Struct<{
                readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
                readonly boolean: Schema.optionalKey<Schema.Boolean>;
                readonly contactProperty: Schema.optionalKey<Schema.String>;
                readonly date: Schema.optionalKey<Schema.String>;
                readonly eventProperty: Schema.optionalKey<Schema.String>;
                readonly expression: Schema.optionalKey<Schema.Struct<{
                    readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly boolean: Schema.optionalKey<Schema.Boolean>;
                    readonly description: Schema.optionalKey<Schema.String>;
                    readonly float: Schema.optionalKey<Schema.Number>;
                    readonly int: Schema.optionalKey<Schema.Number>;
                    readonly op: Schema.optionalKey<Schema.String>;
                    readonly string: Schema.optionalKey<Schema.String>;
                }>>;
                readonly number: Schema.optionalKey<Schema.Number>;
                readonly string: Schema.optionalKey<Schema.String>;
            }>>;
            readonly op: Schema.optionalKey<Schema.String>;
            readonly or: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<RuleConditionResponse, RuleConditionResponse, never, never>>>>;
            readonly rhs: Schema.optionalKey<Schema.Struct<{
                readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
                readonly boolean: Schema.optionalKey<Schema.Boolean>;
                readonly contactProperty: Schema.optionalKey<Schema.String>;
                readonly date: Schema.optionalKey<Schema.String>;
                readonly eventProperty: Schema.optionalKey<Schema.String>;
                readonly expression: Schema.optionalKey<Schema.Struct<{
                    readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly boolean: Schema.optionalKey<Schema.Boolean>;
                    readonly description: Schema.optionalKey<Schema.String>;
                    readonly float: Schema.optionalKey<Schema.Number>;
                    readonly int: Schema.optionalKey<Schema.Number>;
                    readonly op: Schema.optionalKey<Schema.String>;
                    readonly string: Schema.optionalKey<Schema.String>;
                }>>;
                readonly number: Schema.optionalKey<Schema.Number>;
                readonly string: Schema.optionalKey<Schema.String>;
            }>>;
        }>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly event: Schema.optionalKey<Schema.Struct<{
            readonly name: Schema.optionalKey<Schema.String>;
            readonly source: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly loyaltyVersionId: Schema.optionalKey<Schema.Int>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly results: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly action: Schema.optionalKey<Schema.String>;
            readonly parameters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly name: Schema.optionalKey<Schema.String>;
                readonly value: Schema.optionalKey<Schema.Struct<{
                    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
                    readonly boolean: Schema.optionalKey<Schema.Boolean>;
                    readonly contactProperty: Schema.optionalKey<Schema.String>;
                    readonly date: Schema.optionalKey<Schema.String>;
                    readonly eventProperty: Schema.optionalKey<Schema.String>;
                    readonly expression: Schema.optionalKey<Schema.Struct<{
                        readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                        readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                        readonly boolean: Schema.optionalKey<Schema.Boolean>;
                        readonly description: Schema.optionalKey<Schema.String>;
                        readonly float: Schema.optionalKey<Schema.Number>;
                        readonly int: Schema.optionalKey<Schema.Number>;
                        readonly op: Schema.optionalKey<Schema.String>;
                        readonly string: Schema.optionalKey<Schema.String>;
                    }>>;
                    readonly number: Schema.optionalKey<Schema.Number>;
                    readonly string: Schema.optionalKey<Schema.String>;
                }>>;
            }>>>;
            readonly service: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly ruleId: Schema.optionalKey<Schema.String>;
        readonly ruleType: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly subtractBalanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly subtractBalanceStrategy: Schema.optionalKey<Schema.String>;
    readonly subtractBalanceValue: Schema.optionalKey<Schema.Int>;
    readonly subtractTotalBalance: Schema.optionalKey<Schema.Boolean>;
    readonly totalAttribution: Schema.optionalKey<Schema.Int>;
    readonly totalRedeem: Schema.optionalKey<Schema.Int>;
    readonly triggerId: Schema.optionalKey<Schema.String>;
    readonly unit: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly valueType: Schema.optionalKey<Schema.String>;
}>;
export type Reward_createVoucher_Response_200 = {
    readonly "code"?: string;
    readonly "consumedAt"?: string;
    readonly "contactId"?: number;
    readonly "createdAt"?: string;
    readonly "expirationDate"?: string;
    readonly "id"?: string;
    readonly "loyaltyProgramId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "rewardId"?: string;
    readonly "updatedAt"?: string;
    readonly "value"?: number;
    readonly "validFrom"?: string;
};
export declare const Reward_createVoucher_Response_200: Schema.Struct<{
    readonly code: Schema.optionalKey<Schema.String>;
    readonly consumedAt: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly validFrom: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderBilling = {
    readonly "address"?: string;
    readonly "city"?: string;
    readonly "countryCode"?: string;
    readonly "paymentMethod"?: string;
    readonly "phone"?: number;
    readonly "postCode"?: number;
    readonly "region"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderBilling: Schema.Struct<{
    readonly address: Schema.optionalKey<Schema.String>;
    readonly city: Schema.optionalKey<Schema.String>;
    readonly countryCode: Schema.optionalKey<Schema.String>;
    readonly paymentMethod: Schema.optionalKey<Schema.String>;
    readonly phone: Schema.optionalKey<Schema.Number>;
    readonly postCode: Schema.optionalKey<Schema.Number>;
    readonly region: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderIdentifiers = {
    readonly "ext_id"?: string;
    readonly "loyalty_subscription_id"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderIdentifiers: Schema.Struct<{
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly loyalty_subscription_id: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderProductsItems = {
    readonly "category"?: globalThis.ReadonlyArray<string>;
    readonly "price"?: number;
    readonly "productId"?: string;
    readonly "quantity"?: number;
    readonly "variantId"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderProductsItems: Schema.Struct<{
    readonly category: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly price: Schema.optionalKey<Schema.Number>;
    readonly productId: Schema.optionalKey<Schema.String>;
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly variantId: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrder = {
    readonly "amount"?: number;
    readonly "billing"?: LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderBilling;
    readonly "contact_id"?: number;
    readonly "coupons"?: globalThis.ReadonlyArray<string>;
    readonly "createdAt"?: string;
    readonly "email"?: string;
    readonly "id"?: string;
    readonly "identifiers"?: LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderIdentifiers;
    readonly "products"?: globalThis.ReadonlyArray<LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrderProductsItems>;
    readonly "status"?: string;
    readonly "storeId"?: string;
    readonly "updatedAt"?: string;
};
export declare const LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrder: Schema.Struct<{
    readonly amount: Schema.optionalKey<Schema.Number>;
    readonly billing: Schema.optionalKey<Schema.Struct<{
        readonly address: Schema.optionalKey<Schema.String>;
        readonly city: Schema.optionalKey<Schema.String>;
        readonly countryCode: Schema.optionalKey<Schema.String>;
        readonly paymentMethod: Schema.optionalKey<Schema.String>;
        readonly phone: Schema.optionalKey<Schema.Number>;
        readonly postCode: Schema.optionalKey<Schema.Number>;
        readonly region: Schema.optionalKey<Schema.String>;
    }>>;
    readonly contact_id: Schema.optionalKey<Schema.Number>;
    readonly coupons: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly loyalty_subscription_id: Schema.optionalKey<Schema.String>;
    }>>;
    readonly products: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly category: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly price: Schema.optionalKey<Schema.Number>;
        readonly productId: Schema.optionalKey<Schema.String>;
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly variantId: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly storeId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Redeem = {
    readonly "cancelledAt"?: string;
    readonly "completedAt"?: string;
    readonly "contactId"?: number;
    readonly "createdAt"?: string;
    readonly "debitTransactionId"?: string;
    readonly "expiresAt"?: string;
    readonly "id"?: string;
    readonly "loyaltyProgramId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "rejectReason"?: string;
    readonly "rejectedAt"?: string;
    readonly "rewardAttributionId"?: string;
    readonly "status"?: string;
    readonly "updatedAt"?: string;
};
export declare const Redeem: Schema.Struct<{
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly debitTransactionId: Schema.optionalKey<Schema.String>;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly rewardAttributionId: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Reward_validateReward_Response_200 = {
    readonly "authorize"?: boolean;
};
export declare const Reward_validateReward_Response_200: Schema.Struct<{
    readonly authorize: Schema.optionalKey<Schema.Boolean>;
}>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField = "name" | "created_at" | "updated_at";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField: Schema.Literals<readonly ["name", "created_at", "updated_at"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort = "asc" | "desc";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion = "active" | "draft";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion: Schema.Literals<readonly ["active", "draft"]>;
export type BalanceDefinitionUnit = "POINTS" | "EUR" | "USD" | "MXN" | "GBP" | "INR" | "CAD" | "SGD" | "RON" | "JPY" | "MYR" | "CLP" | "PEN" | "MAD" | "AUD" | "CHF" | "BRL";
export declare const BalanceDefinitionUnit: Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>;
export type BalanceDefinitionBalanceOptionAmountOvertakingStrategy = "strict" | "partial";
export declare const BalanceDefinitionBalanceOptionAmountOvertakingStrategy: Schema.Literals<readonly ["strict", "partial"]>;
export type BalanceDefinitionBalanceOptionCreditRounding = "lower" | "upper" | "natural";
export declare const BalanceDefinitionBalanceOptionCreditRounding: Schema.Literals<readonly ["lower", "upper", "natural"]>;
export type BalanceDefinitionBalanceOptionDebitRounding = "lower" | "upper" | "natural";
export declare const BalanceDefinitionBalanceOptionDebitRounding: Schema.Literals<readonly ["lower", "upper", "natural"]>;
export type BalanceDefinitionBalanceAvailabilityDurationUnit = "day" | "week" | "month" | "year";
export declare const BalanceDefinitionBalanceAvailabilityDurationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
export type BalanceDefinitionBalanceAvailabilityDurationModifier = "noModification" | "startOfPeriod" | "endOfPeriod";
export declare const BalanceDefinitionBalanceAvailabilityDurationModifier: Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>;
export type BalanceDefinition = {
    readonly "id"?: string;
    readonly "name"?: string;
    readonly "description"?: string;
    readonly "imageRef"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "unit"?: BalanceDefinitionUnit;
    readonly "minAmount"?: number;
    readonly "maxAmount"?: number;
    readonly "maxCreditAmountLimit"?: number;
    readonly "maxDebitAmountLimit"?: number;
    readonly "balanceOptionAmountOvertakingStrategy"?: BalanceDefinitionBalanceOptionAmountOvertakingStrategy;
    readonly "balanceOptionCreditRounding"?: BalanceDefinitionBalanceOptionCreditRounding;
    readonly "balanceOptionDebitRounding"?: BalanceDefinitionBalanceOptionDebitRounding;
    readonly "balanceAvailabilityDurationValue"?: number;
    readonly "balanceAvailabilityDurationUnit"?: BalanceDefinitionBalanceAvailabilityDurationUnit;
    readonly "balanceAvailabilityDurationModifier"?: BalanceDefinitionBalanceAvailabilityDurationModifier;
    readonly "balanceExpirationDate"?: string;
    readonly "createdAt"?: string;
    readonly "updatedAt"?: string;
    readonly "deletedAt"?: string;
};
export declare const BalanceDefinition: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.String>;
}>;
export type Balance_getBalanceDefinitionList_Response_200 = {
    readonly "items"?: globalThis.ReadonlyArray<BalanceDefinition>;
};
export declare const Balance_getBalanceDefinitionList_Response_200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly imageRef: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
        readonly minAmount: Schema.optionalKey<Schema.Number>;
        readonly maxAmount: Schema.optionalKey<Schema.Number>;
        readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
        readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
        readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
        readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
        readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
        readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
        readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
        readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier = "noModification" | "startOfPeriod" | "endOfPeriod";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier: Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit = "day" | "week" | "month" | "year";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy = "strict" | "partial";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy: Schema.Literals<readonly ["strict", "partial"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding = "lower" | "upper" | "natural";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding: Schema.Literals<readonly ["lower", "upper", "natural"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding = "lower" | "upper" | "natural";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding: Schema.Literals<readonly ["lower", "upper", "natural"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaMeta = {
    readonly "isInternal"?: boolean;
};
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaMeta: Schema.Struct<{
    readonly isInternal: Schema.optionalKey<Schema.Boolean>;
}>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaUnit = "POINTS" | "EUR" | "USD" | "MXN" | "GBP" | "INR" | "CAD" | "SGD" | "RON" | "JPY" | "MYR" | "CLP" | "PEN" | "MAD" | "AUD" | "CHF" | "BRL";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaUnit: Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion = "active" | "draft";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion: Schema.Literals<readonly ["active", "draft"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier = "noModification" | "startOfPeriod" | "endOfPeriod";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier: Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit = "day" | "week" | "month" | "year";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy = "strict" | "partial";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy: Schema.Literals<readonly ["strict", "partial"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding = "lower" | "upper" | "natural";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding: Schema.Literals<readonly ["lower", "upper", "natural"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding = "lower" | "upper" | "natural";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding: Schema.Literals<readonly ["lower", "upper", "natural"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaMeta = {
    readonly "isInternal"?: boolean;
};
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaMeta: Schema.Struct<{
    readonly isInternal: Schema.optionalKey<Schema.Boolean>;
}>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaUnit = "POINTS" | "EUR" | "USD" | "MXN" | "GBP" | "INR" | "CAD" | "SGD" | "RON" | "JPY" | "MYR" | "CLP" | "PEN" | "MAD" | "AUD" | "CHF" | "BRL";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaUnit: Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaConstraintType = "transaction" | "amount";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaConstraintType: Schema.Literals<readonly ["transaction", "amount"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaDurationUnit = "day" | "week" | "month" | "year";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaDurationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaTransactionType = "credit" | "debit";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaTransactionType: Schema.Literals<readonly ["credit", "debit"]>;
export type BalanceLimitTransactionType = "credit" | "debit";
export declare const BalanceLimitTransactionType: Schema.Literals<readonly ["credit", "debit"]>;
export type BalanceLimitConstraintType = "transaction" | "amount";
export declare const BalanceLimitConstraintType: Schema.Literals<readonly ["transaction", "amount"]>;
export type BalanceLimitDurationUnit = "hour" | "day" | "week" | "month" | "year";
export declare const BalanceLimitDurationUnit: Schema.Literals<readonly ["hour", "day", "week", "month", "year"]>;
export type BalanceLimit = {
    readonly "id"?: string;
    readonly "balanceDefinitionId"?: string;
    readonly "transactionType"?: BalanceLimitTransactionType;
    readonly "constraintType"?: BalanceLimitConstraintType;
    readonly "durationValue"?: number;
    readonly "durationUnit"?: BalanceLimitDurationUnit;
    readonly "value"?: number;
    readonly "slidingSchedule"?: boolean;
    readonly "createdAt"?: string;
    readonly "updatedAt"?: string;
};
export declare const BalanceLimit: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly constraintType: Schema.optionalKey<Schema.Literals<readonly ["transaction", "amount"]>>;
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["hour", "day", "week", "month", "year"]>>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion = "active" | "draft";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion: Schema.Literals<readonly ["active", "draft"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaConstraintType = "transaction" | "amount";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaConstraintType: Schema.Literals<readonly ["transaction", "amount"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaDurationUnit = "day" | "week" | "month" | "year";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaDurationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
export type LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaTransactionType = "credit" | "debit";
export declare const LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaTransactionType: Schema.Literals<readonly ["credit", "debit"]>;
export type LoyaltyBalanceProgramsPidSubscriptionsCidBalancesGetResponsesContentApplicationJsonSchemaBalanceItems = {
    readonly "balanceDefinitionId"?: string;
    readonly "value"?: string;
};
export declare const LoyaltyBalanceProgramsPidSubscriptionsCidBalancesGetResponsesContentApplicationJsonSchemaBalanceItems: Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.String>;
}>;
export type Balance_getSubscriptionBalances_Response_200 = {
    readonly "loyaltyProgramId"?: string;
    readonly "contactId"?: number;
    readonly "balance"?: globalThis.ReadonlyArray<LoyaltyBalanceProgramsPidSubscriptionsCidBalancesGetResponsesContentApplicationJsonSchemaBalanceItems>;
};
export declare const Balance_getSubscriptionBalances_Response_200: Schema.Struct<{
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly balance: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type Balance_createSubscriptionBalances_Response_200 = {
    readonly "id"?: string;
    readonly "amount"?: string;
    readonly "loyaltyProgramId"?: string;
    readonly "organizationId"?: number;
    readonly "contactId"?: number;
    readonly "balanceDefinitionId"?: string;
    readonly "createdAt"?: string;
    readonly "expiresAt"?: string;
    readonly "consumedAt"?: string;
};
export declare const Balance_createSubscriptionBalances_Response_200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly organizationId: Schema.optionalKey<Schema.Number>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly consumedAt: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyBalanceProgramsPidContactBalancesGetParametersSort = "asc" | "desc";
export declare const LoyaltyBalanceProgramsPidContactBalancesGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type LoyaltyBalanceProgramsPidContactBalancesGetParametersSortField = "updatedAt" | "value";
export declare const LoyaltyBalanceProgramsPidContactBalancesGetParametersSortField: Schema.Literals<readonly ["updatedAt", "value"]>;
export type LoyaltyBalanceProgramsPidContactBalancesGetResponsesContentApplicationJsonSchemaBalancesItems = {
    readonly "contactId"?: number;
    readonly "loyaltySubscriptionId"?: string;
    readonly "updatedAt"?: string;
    readonly "value"?: number;
};
export declare const LoyaltyBalanceProgramsPidContactBalancesGetResponsesContentApplicationJsonSchemaBalancesItems: Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Number>;
}>;
export type Balance_getContactBalances_Response_200 = {
    readonly "balanceDefinitionId"?: string;
    readonly "balances"?: globalThis.ReadonlyArray<LoyaltyBalanceProgramsPidContactBalancesGetResponsesContentApplicationJsonSchemaBalancesItems>;
    readonly "count"?: number;
    readonly "loyaltyProgramId"?: string;
};
export declare const Balance_getContactBalances_Response_200: Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly balances: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyBalanceProgramsPidTransactionsPostRequestBodyContentApplicationJsonSchemaTransactionType = "credit" | "debit";
export declare const LoyaltyBalanceProgramsPidTransactionsPostRequestBodyContentApplicationJsonSchemaTransactionType: Schema.Literals<readonly ["credit", "debit"]>;
export type TransactionTransactionType = "credit" | "debit";
export declare const TransactionTransactionType: Schema.Literals<readonly ["credit", "debit"]>;
export type TransactionStatus = "draft" | "completed" | "rejected" | "cancelled" | "expired";
export declare const TransactionStatus: Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>;
export type Transaction = {
    readonly "id"?: string;
    readonly "amount"?: string;
    readonly "balance"?: string;
    readonly "transactionType"?: TransactionTransactionType;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "status"?: TransactionStatus;
    readonly "loyaltyProgramId"?: string;
    readonly "balanceDefinitionId"?: string;
    readonly "contactId"?: number;
    readonly "eventTime"?: string;
    readonly "rejectReason"?: string;
    readonly "rejectedAt"?: string;
    readonly "expirationDate"?: string;
    readonly "completedAt"?: string;
    readonly "cancelledAt"?: string;
    readonly "createdAt"?: string;
    readonly "updatedAt"?: string;
};
export declare const Transaction: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly balance: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly eventTime: Schema.optionalKey<Schema.String>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyBalanceProgramsPidCreateOrderPostRequestBodyContentApplicationJsonSchemaSource = "engine" | "user";
export declare const LoyaltyBalanceProgramsPidCreateOrderPostRequestBodyContentApplicationJsonSchemaSource: Schema.Literals<readonly ["engine", "user"]>;
export type Balance_createBalanceOrder_Response_200 = {
    readonly "amount": number;
    readonly "balanceDefinitionId"?: string;
    readonly "contactId": number;
    readonly "createdAt": string;
    readonly "dueAt": string;
    readonly "expiresAt"?: string;
    readonly "id"?: string;
    readonly "loyaltyProgramId": string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "processedAt"?: string;
    readonly "transactionid"?: string;
    readonly "updatedAt": string;
};
export declare const Balance_createBalanceOrder_Response_200: Schema.Struct<{
    readonly amount: Schema.Number;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.Int;
    readonly createdAt: Schema.String;
    readonly dueAt: Schema.String;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.String;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly processedAt: Schema.optionalKey<Schema.String>;
    readonly transactionid: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.String;
}>;
export type LoyaltyBalanceProgramsPidActiveBalanceGetParametersSortField = "createdAt";
export declare const LoyaltyBalanceProgramsPidActiveBalanceGetParametersSortField: Schema.Literal<"createdAt">;
export type LoyaltyBalanceProgramsPidActiveBalanceGetParametersSort = "asc" | "desc";
export declare const LoyaltyBalanceProgramsPidActiveBalanceGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type LoyaltyBalanceProgramsPidActiveBalanceGetResponsesContentApplicationJsonSchemaActiveBalancesItems = {
    readonly "id"?: string;
    readonly "amount"?: string;
    readonly "createdAt"?: string;
    readonly "expiresAt"?: string;
};
export declare const LoyaltyBalanceProgramsPidActiveBalanceGetResponsesContentApplicationJsonSchemaActiveBalancesItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
}>;
export type Balance_getActiveBalancesApi_Response_200 = {
    readonly "count"?: number;
    readonly "loyaltyProgramId"?: string;
    readonly "contactId"?: number;
    readonly "balanceDefinitionId"?: string;
    readonly "activeBalances"?: globalThis.ReadonlyArray<LoyaltyBalanceProgramsPidActiveBalanceGetResponsesContentApplicationJsonSchemaActiveBalancesItems>;
};
export declare const Balance_getActiveBalancesApi_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly activeBalances: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly amount: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly expiresAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSortField = "createdAt";
export declare const LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSortField: Schema.Literal<"createdAt">;
export type LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSort = "asc" | "desc";
export declare const LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type LoyaltyBalanceProgramsPidTransactionHistoryGetParametersStatus = "draft" | "completed" | "rejected" | "cancelled" | "expired";
export declare const LoyaltyBalanceProgramsPidTransactionHistoryGetParametersStatus: Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>;
export type LoyaltyBalanceProgramsPidTransactionHistoryGetParametersTransactionType = "credit" | "debit";
export declare const LoyaltyBalanceProgramsPidTransactionHistoryGetParametersTransactionType: Schema.Literals<readonly ["credit", "debit"]>;
export type LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItemsTransactionType = "credit" | "debit";
export declare const LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItemsTransactionType: Schema.Literals<readonly ["credit", "debit"]>;
export type LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItems = {
    readonly "amount"?: string;
    readonly "transactionType"?: LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItemsTransactionType;
    readonly "balanceExpirationDate"?: string;
    readonly "cancelledAt"?: string;
    readonly "completedAt"?: string;
    readonly "createdAt"?: string;
    readonly "id"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "rejectReason"?: string;
    readonly "rejectedAt"?: string;
    readonly "status"?: string;
};
export declare const LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItems: Schema.Struct<{
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.String>;
}>;
export type Balance_getTransactionHistoryApi_Response_200 = {
    readonly "balanceDefinitionId"?: string;
    readonly "contactId"?: number;
    readonly "count"?: number;
    readonly "loyaltyProgramId"?: string;
    readonly "transactionHistory"?: globalThis.ReadonlyArray<LoyaltyBalanceProgramsPidTransactionHistoryGetResponsesContentApplicationJsonSchemaTransactionHistoryItems>;
};
export declare const Balance_getTransactionHistoryApi_Response_200: Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly transactionHistory: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly amount: Schema.optionalKey<Schema.String>;
        readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
        readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
        readonly cancelledAt: Schema.optionalKey<Schema.String>;
        readonly completedAt: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly rejectReason: Schema.optionalKey<Schema.String>;
        readonly rejectedAt: Schema.optionalKey<Schema.String>;
        readonly status: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type LoyaltyTierProgramsPidTierGroupsGetParametersVersion = "active" | "draft";
export declare const LoyaltyTierProgramsPidTierGroupsGetParametersVersion: Schema.Literals<readonly ["active", "draft"]>;
export type TierGroupDowngradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary";
export declare const TierGroupDowngradeStrategy: Schema.Literals<readonly ["real_time", "membership_anniversary", "tier_anniversary"]>;
export type TierGroupUpgradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary";
export declare const TierGroupUpgradeStrategy: Schema.Literals<readonly ["real_time", "membership_anniversary", "tier_anniversary"]>;
export type TierGroupUpgradeScheduleDurationUnit = "day" | "week" | "month" | "year";
export declare const TierGroupUpgradeScheduleDurationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
export type TierGroupUpgradeScheduleDurationModifier = "start_of_period" | "end_of_period";
export declare const TierGroupUpgradeScheduleDurationModifier: Schema.Literals<readonly ["start_of_period", "end_of_period"]>;
export type TierGroupUpgradeSchedule = {
    readonly "strategy"?: string;
    readonly "durationValue"?: number;
    readonly "durationUnit"?: TierGroupUpgradeScheduleDurationUnit;
    readonly "durationModifier"?: TierGroupUpgradeScheduleDurationModifier;
    readonly "scheduledDate"?: string;
};
export declare const TierGroupUpgradeSchedule: Schema.Struct<{
    readonly strategy: Schema.optionalKey<Schema.String>;
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
    readonly scheduledDate: Schema.optionalKey<Schema.String>;
}>;
export type TierGroupDowngradeScheduleDurationUnit = "day" | "week" | "month" | "year";
export declare const TierGroupDowngradeScheduleDurationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
export type TierGroupDowngradeScheduleDurationModifier = "start_of_period" | "end_of_period";
export declare const TierGroupDowngradeScheduleDurationModifier: Schema.Literals<readonly ["start_of_period", "end_of_period"]>;
export type TierGroupDowngradeSchedule = {
    readonly "strategy"?: string;
    readonly "durationValue"?: number;
    readonly "durationUnit"?: TierGroupDowngradeScheduleDurationUnit;
    readonly "durationModifier"?: TierGroupDowngradeScheduleDurationModifier;
    readonly "scheduledDate"?: string;
};
export declare const TierGroupDowngradeSchedule: Schema.Struct<{
    readonly strategy: Schema.optionalKey<Schema.String>;
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
    readonly scheduledDate: Schema.optionalKey<Schema.String>;
}>;
export type TierGroup1 = {
    readonly "createdAt"?: string;
    readonly "downgradeStrategy"?: TierGroupDowngradeStrategy;
    readonly "id"?: string;
    readonly "loyaltyProgramId"?: string;
    readonly "name"?: string;
    readonly "tierOrder"?: globalThis.ReadonlyArray<string>;
    readonly "updatedAt"?: string;
    readonly "upgradeStrategy"?: TierGroupUpgradeStrategy;
    readonly "upgradeSchedule"?: TierGroupUpgradeSchedule;
    readonly "downgradeSchedule"?: TierGroupDowngradeSchedule;
};
export declare const TierGroup1: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupDowngradeStrategy, TierGroupDowngradeStrategy, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupUpgradeStrategy, TierGroupUpgradeStrategy, never, never>>>;
    readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
    readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type Tier_getListOfTierGroups_Response_200 = {
    readonly "items"?: globalThis.ReadonlyArray<TierGroup1>;
};
export declare const Tier_getListOfTierGroups_Response_200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupDowngradeStrategy, TierGroupDowngradeStrategy, never, never>>>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupUpgradeStrategy, TierGroupUpgradeStrategy, never, never>>>;
        readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
            readonly strategy: Schema.optionalKey<Schema.String>;
            readonly durationValue: Schema.optionalKey<Schema.Int>;
            readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
            readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
            readonly scheduledDate: Schema.optionalKey<Schema.String>;
        }>>;
        readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
            readonly strategy: Schema.optionalKey<Schema.String>;
            readonly durationValue: Schema.optionalKey<Schema.Int>;
            readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
            readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
            readonly scheduledDate: Schema.optionalKey<Schema.String>;
        }>>;
    }>>>;
}>;
export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary";
export declare const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy: Schema.Literals<readonly ["real_time", "membership_anniversary", "tier_anniversary"]>;
export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaMeta = {
    readonly "isInternal"?: boolean;
};
export declare const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaMeta: Schema.Struct<{
    readonly isInternal: Schema.optionalKey<Schema.Boolean>;
}>;
export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary";
export declare const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy: Schema.Literals<readonly ["real_time", "membership_anniversary", "tier_anniversary"]>;
export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationUnit = "day" | "week" | "month" | "year";
export declare const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationModifier = "start_of_period" | "end_of_period";
export declare const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationModifier: Schema.Literals<readonly ["start_of_period", "end_of_period"]>;
export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeSchedule = {
    readonly "durationValue"?: number;
    readonly "durationUnit"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationUnit;
    readonly "durationModifier"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeScheduleDurationModifier;
    readonly "scheduledDate"?: string;
};
export declare const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeSchedule: Schema.Struct<{
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
    readonly scheduledDate: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationUnit = "day" | "week" | "month" | "year";
export declare const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationModifier = "start_of_period" | "end_of_period";
export declare const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationModifier: Schema.Literals<readonly ["start_of_period", "end_of_period"]>;
export type LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeSchedule = {
    readonly "durationValue"?: number;
    readonly "durationUnit"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationUnit;
    readonly "durationModifier"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeScheduleDurationModifier;
    readonly "scheduledDate"?: string;
};
export declare const LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeSchedule: Schema.Struct<{
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
    readonly scheduledDate: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion = "active" | "draft";
export declare const LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion: Schema.Literals<readonly ["active", "draft"]>;
export type LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaDowngradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary";
export declare const LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaDowngradeStrategy: Schema.Literals<readonly ["real_time", "membership_anniversary", "tier_anniversary"]>;
export type LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaMeta = {
    readonly "isInternal"?: boolean;
};
export declare const LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaMeta: Schema.Struct<{
    readonly isInternal: Schema.optionalKey<Schema.Boolean>;
}>;
export type LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaUpgradeStrategy = "real_time" | "membership_anniversary" | "tier_anniversary";
export declare const LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaUpgradeStrategy: Schema.Literals<readonly ["real_time", "membership_anniversary", "tier_anniversary"]>;
export type LoyaltyTierProgramsPidTiersGetParametersVersion = "active" | "draft";
export declare const LoyaltyTierProgramsPidTiersGetParametersVersion: Schema.Literals<readonly ["active", "draft"]>;
export type TierAccessConditionsItems = {
    readonly "balanceDefinitionId"?: string;
    readonly "createdAt"?: string;
    readonly "minimumValue"?: number;
    readonly "updatedAt"?: string;
};
export declare const TierAccessConditionsItems: Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly minimumValue: Schema.optionalKey<Schema.Int>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type TierTierRewardsItems = {
    readonly "createdAt"?: string;
    readonly "rewardId"?: string;
    readonly "updatedAt"?: string;
};
export declare const TierTierRewardsItems: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Tier = {
    readonly "accessConditions"?: globalThis.ReadonlyArray<TierAccessConditionsItems>;
    readonly "createdAt"?: string;
    readonly "groupId"?: string;
    readonly "imageRef"?: string;
    readonly "loyaltyProgramId"?: string;
    readonly "name"?: string;
    readonly "tierId"?: string;
    readonly "tierRewards"?: globalThis.ReadonlyArray<TierTierRewardsItems>;
    readonly "updatedAt"?: string;
};
export declare const Tier: Schema.Struct<{
    readonly accessConditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly minimumValue: Schema.optionalKey<Schema.Int>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierId: Schema.optionalKey<Schema.String>;
    readonly tierRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Tier_getLoyaltyProgramTier_Response_200 = {
    readonly "items"?: globalThis.ReadonlyArray<Tier>;
};
export declare const Tier_getLoyaltyProgramTier_Response_200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly accessConditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
            readonly createdAt: Schema.optionalKey<Schema.String>;
            readonly minimumValue: Schema.optionalKey<Schema.Int>;
            readonly updatedAt: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly groupId: Schema.optionalKey<Schema.String>;
        readonly imageRef: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly tierId: Schema.optionalKey<Schema.String>;
        readonly tierRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.optionalKey<Schema.String>;
            readonly rewardId: Schema.optionalKey<Schema.String>;
            readonly updatedAt: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaAccessConditionsItems = {
    readonly "balanceDefinitionId"?: string;
    readonly "minimumValue"?: number;
};
export declare const LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaAccessConditionsItems: Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly minimumValue: Schema.optionalKey<Schema.Int>;
}>;
export type LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaTierRewardsItems = {
    readonly "rewardId"?: string;
};
export declare const LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaTierRewardsItems: Schema.Struct<{
    readonly rewardId: Schema.optionalKey<Schema.String>;
}>;
export type LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaAccessConditionsItems = {
    readonly "balanceDefinitionId"?: string;
    readonly "minimumValue"?: number;
};
export declare const LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaAccessConditionsItems: Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly minimumValue: Schema.optionalKey<Schema.Int>;
}>;
export type LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaTierRewardsItems = {
    readonly "rewardId"?: string;
};
export declare const LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaTierRewardsItems: Schema.Struct<{
    readonly rewardId: Schema.optionalKey<Schema.String>;
}>;
export type Tier_addSubscriptionToTier_Response_200 = {
    readonly "contactId"?: number;
    readonly "createdAt"?: string;
    readonly "groupId"?: string;
    readonly "id"?: string;
    readonly "loyaltyProgramId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "updatedAt"?: string;
};
export declare const Tier_addSubscriptionToTier_Response_200: Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type ProgramGetLPListQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort_field"?: LoyaltyConfigProgramsGetParametersSortField;
    readonly "sort"?: LoyaltyConfigProgramsGetParametersSort;
};
export declare const ProgramGetLPListQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Int>;
    readonly sort_field: Schema.optionalKey<Schema.Literals<readonly ["name", "created_at", "updated_at"]>>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
}>;
export type ProgramGetLPList200 = Program_getLPList_Response_200;
export declare const ProgramGetLPList200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
        readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
        readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
        readonly pattern: Schema.optionalKey<Schema.String>;
        readonly codeCount: Schema.optionalKey<Schema.Number>;
        readonly documentId: Schema.optionalKey<Schema.String>;
        readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type ProgramCreateNewLPRequestJson = {
    readonly "description"?: string;
    readonly "documentId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "name": string;
};
export declare const ProgramCreateNewLPRequestJson: Schema.Struct<{
    readonly description: Schema.optionalKey<Schema.String>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly name: Schema.String;
}>;
export type ProgramCreateNewLP200 = LoyaltyProgram;
export declare const ProgramCreateNewLP200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
    readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
    readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
    readonly pattern: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type ProgramGetLoyaltyProgramInfoPathParams = {
    readonly "pid": string;
};
export declare const ProgramGetLoyaltyProgramInfoPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type ProgramGetLoyaltyProgramInfo200 = LoyaltyProgram;
export declare const ProgramGetLoyaltyProgramInfo200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
    readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
    readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
    readonly pattern: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type ProgramUpdateLoyaltyProgramPathParams = {
    readonly "pid": string;
};
export declare const ProgramUpdateLoyaltyProgramPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type ProgramUpdateLoyaltyProgramRequestJson = {
    readonly "description"?: string;
    readonly "meta"?: LoyaltyConfigProgramsPidPutRequestBodyContentApplicationJsonSchemaMeta;
    readonly "name": string;
};
export declare const ProgramUpdateLoyaltyProgramRequestJson: Schema.Struct<{
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly name: Schema.String;
}>;
export type ProgramUpdateLoyaltyProgram200 = LoyaltyProgram;
export declare const ProgramUpdateLoyaltyProgram200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
    readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
    readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
    readonly pattern: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type ProgramDeleteLoyaltyProgramPathParams = {
    readonly "pid": string;
};
export declare const ProgramDeleteLoyaltyProgramPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type ProgramDeleteLoyaltyProgram204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ProgramDeleteLoyaltyProgram204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ProgramPartiallyUpdateLoyaltyProgramPathParams = {
    readonly "pid": string;
};
export declare const ProgramPartiallyUpdateLoyaltyProgramPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type ProgramPartiallyUpdateLoyaltyProgramRequestJson = {
    readonly "description"?: string;
    readonly "meta"?: LoyaltyConfigProgramsPidPatchRequestBodyContentApplicationJsonSchemaMeta;
    readonly "name"?: string;
};
export declare const ProgramPartiallyUpdateLoyaltyProgramRequestJson: Schema.Struct<{
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type ProgramPartiallyUpdateLoyaltyProgram200 = LoyaltyProgram;
export declare const ProgramPartiallyUpdateLoyaltyProgram200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
    readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
    readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
    readonly pattern: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type ProgramPublishLoyaltyProgramPathParams = {
    readonly "pid": string;
};
export declare const ProgramPublishLoyaltyProgramPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type ProgramPublishLoyaltyProgram200 = Program_publishLoyaltyProgram_Response_200;
export declare const ProgramPublishLoyaltyProgram200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ProgramSubscribeToLoyaltyProgramPathParams = {
    readonly "pid": string;
};
export declare const ProgramSubscribeToLoyaltyProgramPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type ProgramSubscribeToLoyaltyProgramRequestJson = {
    readonly "contactId": number;
    readonly "loyaltySubscriptionId"?: string;
    readonly "creationDate"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
};
export declare const ProgramSubscribeToLoyaltyProgramRequestJson: Schema.Struct<{
    readonly contactId: Schema.Number;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly creationDate: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
}>;
export type ProgramSubscribeToLoyaltyProgram200 = Program_subscribeToLoyaltyProgram_Response_200;
export declare const ProgramSubscribeToLoyaltyProgram200: Schema.Struct<{
    readonly organizationId: Schema.optionalKey<Schema.Number>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly versionId: Schema.optionalKey<Schema.Int>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type ProgramSubscribeMemberToASubscriptionPathParams = {
    readonly "pid": string;
};
export declare const ProgramSubscribeMemberToASubscriptionPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type ProgramSubscribeMemberToASubscriptionRequestJson = {
    readonly "contactId"?: number;
    readonly "loyaltySubscriptionId"?: string;
    readonly "memberContactIds": globalThis.ReadonlyArray<number>;
};
export declare const ProgramSubscribeMemberToASubscriptionRequestJson: Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly memberContactIds: Schema.$Array<Schema.Int>;
}>;
export type ProgramSubscribeMemberToASubscription200 = Program_subscribeMemberToASubscription_Response_200;
export declare const ProgramSubscribeMemberToASubscription200: Schema.Struct<{
    readonly organizationId: Schema.optionalKey<Schema.Number>;
    readonly ownerContactId: Schema.optionalKey<Schema.Number>;
    readonly memberContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type ProgramDeleteContactMembersPathParams = {
    readonly "pid": string;
};
export declare const ProgramDeleteContactMembersPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type ProgramDeleteContactMembersQuery = {
    readonly "memberContactIds": string;
};
export declare const ProgramDeleteContactMembersQuery: Schema.Struct<{
    readonly memberContactIds: Schema.String;
}>;
export type ProgramDeleteContactMembers204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ProgramDeleteContactMembers204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ProgramDeleteContactSubscriptionPathParams = {
    readonly "pid": string;
    readonly "cid": number;
};
export declare const ProgramDeleteContactSubscriptionPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly cid: Schema.Int;
}>;
export type ProgramDeleteContactSubscription204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ProgramDeleteContactSubscription204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ProgramGetParameterSubscriptionInfoPathParams = {
    readonly "pid": string;
};
export declare const ProgramGetParameterSubscriptionInfoPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type ProgramGetParameterSubscriptionInfoQuery = {
    readonly "contactId"?: string;
    readonly "params"?: string;
    readonly "loyaltySubscriptionId"?: string;
    readonly "includeInternal"?: boolean;
};
export declare const ProgramGetParameterSubscriptionInfoQuery: Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.String>;
    readonly params: Schema.optionalKey<Schema.String>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly includeInternal: Schema.optionalKey<Schema.Boolean>;
}>;
export type ProgramGetParameterSubscriptionInfo200 = Program_getParameterSubscriptionInfo_Response_200;
export declare const ProgramGetParameterSubscriptionInfo200: Schema.Struct<{
    readonly balance: Schema.optionalKey<Schema.Struct<{
        readonly balances: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
            readonly balanceDefinitionName: Schema.optionalKey<Schema.String>;
            readonly value: Schema.optionalKey<Schema.Number>;
        }>>>;
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    }>>;
    readonly loyaltyProgramName: Schema.optionalKey<Schema.String>;
    readonly members: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly memberContactId: Schema.optionalKey<Schema.Int>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly membership: Schema.optionalKey<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly reward: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly code: Schema.optionalKey<Schema.String>;
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly expirationDate: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly publicDescription: Schema.optionalKey<Schema.String>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly rewardName: Schema.optionalKey<Schema.String>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["PERCENT", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly validFrom: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly tier: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly groupId: Schema.optionalKey<Schema.String>;
        readonly groupName: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly tierId: Schema.optionalKey<Schema.String>;
        readonly tierName: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type RewardGetCodeCountPathParams = {
    readonly "pid": string;
    readonly "cpid": string;
};
export declare const RewardGetCodeCountPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly cpid: Schema.String;
}>;
export type RewardGetCodeCount200 = Reward_getCodeCount_Response_200;
export declare const RewardGetCodeCount200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
}>;
export type RewardGetVoucherForAContactPathParams = {
    readonly "pid": string;
};
export declare const RewardGetVoucherForAContactPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type RewardGetVoucherForAContactQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: LoyaltyOfferProgramsPidVouchersGetParametersSort;
    readonly "sortField"?: LoyaltyOfferProgramsPidVouchersGetParametersSortField;
    readonly "contactId": number;
    readonly "metadata_key_value"?: string;
    readonly "rewardId"?: string;
};
export declare const RewardGetVoucherForAContactQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidVouchersGetParametersSort, LoyaltyOfferProgramsPidVouchersGetParametersSort, never, never>>>;
    readonly sortField: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidVouchersGetParametersSortField, LoyaltyOfferProgramsPidVouchersGetParametersSortField, never, never>>>;
    readonly contactId: Schema.Int;
    readonly metadata_key_value: Schema.optionalKey<Schema.String>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
}>;
export type RewardGetVoucherForAContact200 = Reward_getVoucherForAContact_Response_200;
export declare const RewardGetVoucherForAContact200: Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly contactRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly code: Schema.optionalKey<Schema.String>;
        readonly consumedAt: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly expirationDate: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly unit: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Number>;
        readonly validFrom: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
}>;
export type RewardGetRewardPageApiPathParams = {
    readonly "pid": string;
};
export declare const RewardGetRewardPageApiPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type RewardGetRewardPageApiQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "state"?: string;
    readonly "version"?: LoyaltyOfferProgramsPidOffersGetParametersVersion;
};
export declare const RewardGetRewardPageApiQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly state: Schema.optionalKey<Schema.String>;
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidOffersGetParametersVersion, LoyaltyOfferProgramsPidOffersGetParametersVersion, never, never>>>;
}>;
export type RewardGetRewardPageApi200 = Reward_getRewardPageApi_Response_200;
export declare const RewardGetRewardPageApi200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly endDate: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly publicImage: Schema.optionalKey<Schema.String>;
        readonly startDate: Schema.optionalKey<Schema.String>;
        readonly state: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly totalCount: Schema.optionalKey<Schema.Int>;
}>;
export type RewardCreateRewardPathParams = {
    readonly "pid": string;
};
export declare const RewardCreateRewardPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type RewardCreateRewardRequestJson = {
    readonly "name": string;
    readonly "publicDescription"?: string;
    readonly "publicImage"?: string;
    readonly "publicName"?: string;
};
export declare const RewardCreateRewardRequestJson: Schema.Struct<{
    readonly name: Schema.String;
    readonly publicDescription: Schema.optionalKey<Schema.String>;
    readonly publicImage: Schema.optionalKey<Schema.String>;
    readonly publicName: Schema.optionalKey<Schema.String>;
}>;
export type RewardCreateReward200 = Reward_createReward_Response_200;
export declare const RewardCreateReward200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly publicDescription: Schema.optionalKey<Schema.String>;
    readonly publicImage: Schema.optionalKey<Schema.String>;
    readonly publicName: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type RewardGetRewardInformationPathParams = {
    readonly "pid": string;
    readonly "rid": string;
};
export declare const RewardGetRewardInformationPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly rid: Schema.String;
}>;
export type RewardGetRewardInformationQuery = {
    readonly "version"?: LoyaltyOfferProgramsPidRewardsRidGetParametersVersion;
};
export declare const RewardGetRewardInformationQuery: Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidRewardsRidGetParametersVersion, LoyaltyOfferProgramsPidRewardsRidGetParametersVersion, never, never>>>;
}>;
export type RewardGetRewardInformation200 = Reward_getRewardInformation_Response_200;
export declare const RewardGetRewardInformation200: Schema.Struct<{
    readonly attributionPerConsumer: Schema.optionalKey<Schema.Int>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly code: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly codeGeneratorId: Schema.optionalKey<Schema.String>;
    readonly codePoolId: Schema.optionalKey<Schema.String>;
    readonly config: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly disabledAt: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly expirationModifier: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier, LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier, never, never>>>;
    readonly expirationUnit: Schema.optionalKey<Schema.String>;
    readonly expirationValue: Schema.optionalKey<Schema.Int>;
    readonly generator: Schema.optionalKey<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly pattern: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly limits: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly durationUnit: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly limitValue: Schema.optionalKey<Schema.Int>;
        readonly rewardLimitId: Schema.optionalKey<Schema.String>;
        readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly products: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly imageRef: Schema.optionalKey<Schema.String>;
        readonly productId: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly publicDescription: Schema.optionalKey<Schema.String>;
    readonly publicImage: Schema.optionalKey<Schema.String>;
    readonly publicName: Schema.optionalKey<Schema.String>;
    readonly redeemPerConsumer: Schema.optionalKey<Schema.Int>;
    readonly redeemRules: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly rewardConfigs: Schema.optionalKey<Schema.Struct<{
        readonly attribution: Schema.optionalKey<Schema.String>;
        readonly code: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>;
    readonly rule: Schema.optionalKey<Schema.Struct<{
        readonly condition: Schema.optionalKey<Schema.Struct<{
            readonly and: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<RuleConditionResponse, RuleConditionResponse, never, never>>>>;
            readonly lhs: Schema.optionalKey<Schema.Struct<{
                readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
                readonly boolean: Schema.optionalKey<Schema.Boolean>;
                readonly contactProperty: Schema.optionalKey<Schema.String>;
                readonly date: Schema.optionalKey<Schema.String>;
                readonly eventProperty: Schema.optionalKey<Schema.String>;
                readonly expression: Schema.optionalKey<Schema.Struct<{
                    readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly boolean: Schema.optionalKey<Schema.Boolean>;
                    readonly description: Schema.optionalKey<Schema.String>;
                    readonly float: Schema.optionalKey<Schema.Number>;
                    readonly int: Schema.optionalKey<Schema.Number>;
                    readonly op: Schema.optionalKey<Schema.String>;
                    readonly string: Schema.optionalKey<Schema.String>;
                }>>;
                readonly number: Schema.optionalKey<Schema.Number>;
                readonly string: Schema.optionalKey<Schema.String>;
            }>>;
            readonly op: Schema.optionalKey<Schema.String>;
            readonly or: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<RuleConditionResponse, RuleConditionResponse, never, never>>>>;
            readonly rhs: Schema.optionalKey<Schema.Struct<{
                readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
                readonly boolean: Schema.optionalKey<Schema.Boolean>;
                readonly contactProperty: Schema.optionalKey<Schema.String>;
                readonly date: Schema.optionalKey<Schema.String>;
                readonly eventProperty: Schema.optionalKey<Schema.String>;
                readonly expression: Schema.optionalKey<Schema.Struct<{
                    readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly boolean: Schema.optionalKey<Schema.Boolean>;
                    readonly description: Schema.optionalKey<Schema.String>;
                    readonly float: Schema.optionalKey<Schema.Number>;
                    readonly int: Schema.optionalKey<Schema.Number>;
                    readonly op: Schema.optionalKey<Schema.String>;
                    readonly string: Schema.optionalKey<Schema.String>;
                }>>;
                readonly number: Schema.optionalKey<Schema.Number>;
                readonly string: Schema.optionalKey<Schema.String>;
            }>>;
        }>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly event: Schema.optionalKey<Schema.Struct<{
            readonly name: Schema.optionalKey<Schema.String>;
            readonly source: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly loyaltyVersionId: Schema.optionalKey<Schema.Int>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly results: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly action: Schema.optionalKey<Schema.String>;
            readonly parameters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly name: Schema.optionalKey<Schema.String>;
                readonly value: Schema.optionalKey<Schema.Struct<{
                    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
                    readonly boolean: Schema.optionalKey<Schema.Boolean>;
                    readonly contactProperty: Schema.optionalKey<Schema.String>;
                    readonly date: Schema.optionalKey<Schema.String>;
                    readonly eventProperty: Schema.optionalKey<Schema.String>;
                    readonly expression: Schema.optionalKey<Schema.Struct<{
                        readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                        readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                        readonly boolean: Schema.optionalKey<Schema.Boolean>;
                        readonly description: Schema.optionalKey<Schema.String>;
                        readonly float: Schema.optionalKey<Schema.Number>;
                        readonly int: Schema.optionalKey<Schema.Number>;
                        readonly op: Schema.optionalKey<Schema.String>;
                        readonly string: Schema.optionalKey<Schema.String>;
                    }>>;
                    readonly number: Schema.optionalKey<Schema.Number>;
                    readonly string: Schema.optionalKey<Schema.String>;
                }>>;
            }>>>;
            readonly service: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly ruleId: Schema.optionalKey<Schema.String>;
        readonly ruleType: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly subtractBalanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly subtractBalanceStrategy: Schema.optionalKey<Schema.String>;
    readonly subtractBalanceValue: Schema.optionalKey<Schema.Int>;
    readonly subtractTotalBalance: Schema.optionalKey<Schema.Boolean>;
    readonly totalAttribution: Schema.optionalKey<Schema.Int>;
    readonly totalRedeem: Schema.optionalKey<Schema.Int>;
    readonly triggerId: Schema.optionalKey<Schema.String>;
    readonly unit: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly valueType: Schema.optionalKey<Schema.String>;
}>;
export type RewardCreateVoucherPathParams = {
    readonly "pid": string;
};
export declare const RewardCreateVoucherPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type RewardCreateVoucherRequestJson = {
    readonly "code"?: string;
    readonly "contactId"?: number;
    readonly "expirationDate"?: string;
    readonly "loyaltySubscriptionId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "rewardId": string;
    readonly "value"?: number;
    readonly "validFrom"?: string;
};
export declare const RewardCreateVoucherRequestJson: Schema.Struct<{
    readonly code: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rewardId: Schema.String;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly validFrom: Schema.optionalKey<Schema.String>;
}>;
export type RewardCreateVoucher200 = Reward_createVoucher_Response_200;
export declare const RewardCreateVoucher200: Schema.Struct<{
    readonly code: Schema.optionalKey<Schema.String>;
    readonly consumedAt: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly validFrom: Schema.optionalKey<Schema.String>;
}>;
export type RewardRedeemVoucherPathParams = {
    readonly "pid": string;
};
export declare const RewardRedeemVoucherPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type RewardRedeemVoucherRequestJson = {
    readonly "attributedRewardId"?: string;
    readonly "code"?: string;
    readonly "contactId"?: number;
    readonly "loyaltySubscriptionId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "order"?: LoyaltyOfferProgramsPidRewardsRedeemPostRequestBodyContentApplicationJsonSchemaOrder;
    readonly "rewardId"?: string;
    readonly "ttl"?: number;
    readonly "autoComplete"?: boolean;
};
export declare const RewardRedeemVoucherRequestJson: Schema.Struct<{
    readonly attributedRewardId: Schema.optionalKey<Schema.String>;
    readonly code: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly order: Schema.optionalKey<Schema.Struct<{
        readonly amount: Schema.optionalKey<Schema.Number>;
        readonly billing: Schema.optionalKey<Schema.Struct<{
            readonly address: Schema.optionalKey<Schema.String>;
            readonly city: Schema.optionalKey<Schema.String>;
            readonly countryCode: Schema.optionalKey<Schema.String>;
            readonly paymentMethod: Schema.optionalKey<Schema.String>;
            readonly phone: Schema.optionalKey<Schema.Number>;
            readonly postCode: Schema.optionalKey<Schema.Number>;
            readonly region: Schema.optionalKey<Schema.String>;
        }>>;
        readonly contact_id: Schema.optionalKey<Schema.Number>;
        readonly coupons: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly loyalty_subscription_id: Schema.optionalKey<Schema.String>;
        }>>;
        readonly products: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly category: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly price: Schema.optionalKey<Schema.Number>;
            readonly productId: Schema.optionalKey<Schema.String>;
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly variantId: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly status: Schema.optionalKey<Schema.String>;
        readonly storeId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
    readonly ttl: Schema.optionalKey<Schema.Int>;
    readonly autoComplete: Schema.optionalKey<Schema.Boolean>;
}>;
export type RewardRedeemVoucher200 = Redeem;
export declare const RewardRedeemVoucher200: Schema.Struct<{
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly debitTransactionId: Schema.optionalKey<Schema.String>;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly rewardAttributionId: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type RewardCompleteRedeemTransactionPathParams = {
    readonly "pid": string;
    readonly "tid": string;
};
export declare const RewardCompleteRedeemTransactionPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly tid: Schema.String;
}>;
export type RewardCompleteRedeemTransaction200 = Redeem;
export declare const RewardCompleteRedeemTransaction200: Schema.Struct<{
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly debitTransactionId: Schema.optionalKey<Schema.String>;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly rewardAttributionId: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type RewardRevokeVouchersPathParams = {
    readonly "pid": string;
};
export declare const RewardRevokeVouchersPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type RewardRevokeVouchersQuery = {
    readonly "attributedRewardIds"?: string;
};
export declare const RewardRevokeVouchersQuery: Schema.Struct<{
    readonly attributedRewardIds: Schema.optionalKey<Schema.String>;
}>;
export type RewardRevokeVouchers204 = {
    readonly [x: string]: Schema.Json;
};
export declare const RewardRevokeVouchers204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type RewardValidateRewardPathParams = {
    readonly "pid": string;
};
export declare const RewardValidateRewardPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type RewardValidateRewardRequestJson = {
    readonly "attributedRewardId"?: string;
    readonly "code"?: string;
    readonly "contactId"?: number;
    readonly "loyaltySubscriptionId"?: string;
    readonly "pointOfSellId"?: string;
    readonly "rewardId"?: string;
};
export declare const RewardValidateRewardRequestJson: Schema.Struct<{
    readonly attributedRewardId: Schema.optionalKey<Schema.String>;
    readonly code: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly pointOfSellId: Schema.optionalKey<Schema.String>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
}>;
export type RewardValidateReward200 = Reward_validateReward_Response_200;
export declare const RewardValidateReward200: Schema.Struct<{
    readonly authorize: Schema.optionalKey<Schema.Boolean>;
}>;
export type BalanceGetBalanceDefinitionListPathParams = {
    readonly "pid": string;
};
export declare const BalanceGetBalanceDefinitionListPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type BalanceGetBalanceDefinitionListQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sortField"?: LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField;
    readonly "sort"?: LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort;
    readonly "version"?: LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion;
};
export declare const BalanceGetBalanceDefinitionListQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sortField: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField, LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField, never, never>>>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort, LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort, never, never>>>;
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion, LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion, never, never>>>;
}>;
export type BalanceGetBalanceDefinitionList200 = Balance_getBalanceDefinitionList_Response_200;
export declare const BalanceGetBalanceDefinitionList200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly imageRef: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
        readonly minAmount: Schema.optionalKey<Schema.Number>;
        readonly maxAmount: Schema.optionalKey<Schema.Number>;
        readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
        readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
        readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
        readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
        readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
        readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
        readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
        readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type BalanceCreateBalanceDefinitionPathParams = {
    readonly "pid": string;
};
export declare const BalanceCreateBalanceDefinitionPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type BalanceCreateBalanceDefinitionRequestJson = {
    readonly "balanceAvailabilityDurationModifier"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier;
    readonly "balanceAvailabilityDurationUnit"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit;
    readonly "balanceAvailabilityDurationValue"?: number;
    readonly "balanceExpirationDate"?: string;
    readonly "balanceOptionAmountOvertakingStrategy"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy;
    readonly "balanceOptionCreditRounding"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding;
    readonly "balanceOptionDebitRounding"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding;
    readonly "description"?: string;
    readonly "imageRef"?: string;
    readonly "maxAmount"?: number;
    readonly "maxCreditAmountLimit"?: number;
    readonly "maxDebitAmountLimit"?: number;
    readonly "meta"?: LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaMeta;
    readonly "minAmount"?: number;
    readonly "name": string;
    readonly "unit": LoyaltyBalanceProgramsPidBalanceDefinitionsPostRequestBodyContentApplicationJsonSchemaUnit;
};
export declare const BalanceCreateBalanceDefinitionRequestJson: Schema.Struct<{
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly meta: Schema.optionalKey<Schema.Struct<{
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.String;
    readonly unit: Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>;
}>;
export type BalanceCreateBalanceDefinition200 = BalanceDefinition;
export declare const BalanceCreateBalanceDefinition200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.String>;
}>;
export type BalanceGetBalanceDefinitionPathParams = {
    readonly "pid": string;
    readonly "bdid": string;
};
export declare const BalanceGetBalanceDefinitionPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
}>;
export type BalanceGetBalanceDefinitionQuery = {
    readonly "version"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion;
};
export declare const BalanceGetBalanceDefinitionQuery: Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion, LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion, never, never>>>;
}>;
export type BalanceGetBalanceDefinition200 = BalanceDefinition;
export declare const BalanceGetBalanceDefinition200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.String>;
}>;
export type BalanceUpdateBalanceDefinitionPathParams = {
    readonly "pid": string;
    readonly "bdid": string;
};
export declare const BalanceUpdateBalanceDefinitionPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
}>;
export type BalanceUpdateBalanceDefinitionRequestJson = {
    readonly "balanceAvailabilityDurationModifier"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationModifier;
    readonly "balanceAvailabilityDurationUnit"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceAvailabilityDurationUnit;
    readonly "balanceAvailabilityDurationValue"?: number;
    readonly "balanceExpirationDate"?: string;
    readonly "balanceOptionAmountOvertakingStrategy"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionAmountOvertakingStrategy;
    readonly "balanceOptionCreditRounding"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionCreditRounding;
    readonly "balanceOptionDebitRounding"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaBalanceOptionDebitRounding;
    readonly "description"?: string;
    readonly "imageRef"?: string;
    readonly "maxAmount"?: number;
    readonly "maxCreditAmountLimit"?: number;
    readonly "maxDebitAmountLimit"?: number;
    readonly "meta"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaMeta;
    readonly "minAmount"?: number;
    readonly "name": string;
    readonly "unit": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidPutRequestBodyContentApplicationJsonSchemaUnit;
};
export declare const BalanceUpdateBalanceDefinitionRequestJson: Schema.Struct<{
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly meta: Schema.optionalKey<Schema.Struct<{
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.String;
    readonly unit: Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>;
}>;
export type BalanceUpdateBalanceDefinition200 = BalanceDefinition;
export declare const BalanceUpdateBalanceDefinition200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.String>;
}>;
export type BalanceDeleteBalanceDefinitionPathParams = {
    readonly "pid": string;
    readonly "bdid": string;
};
export declare const BalanceDeleteBalanceDefinitionPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
}>;
export type BalanceDeleteBalanceDefinition204 = {
    readonly [x: string]: Schema.Json;
};
export declare const BalanceDeleteBalanceDefinition204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type BalanceCreateBalanceLimitPathParams = {
    readonly "pid": string;
    readonly "bdid": string;
};
export declare const BalanceCreateBalanceLimitPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
}>;
export type BalanceCreateBalanceLimitRequestJson = {
    readonly "constraintType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaConstraintType;
    readonly "durationUnit": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaDurationUnit;
    readonly "durationValue": number;
    readonly "slidingSchedule"?: boolean;
    readonly "transactionType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsPostRequestBodyContentApplicationJsonSchemaTransactionType;
    readonly "value": number;
};
export declare const BalanceCreateBalanceLimitRequestJson: Schema.Struct<{
    readonly constraintType: Schema.Literals<readonly ["transaction", "amount"]>;
    readonly durationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
    readonly durationValue: Schema.Int;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly transactionType: Schema.Literals<readonly ["credit", "debit"]>;
    readonly value: Schema.Int;
}>;
export type BalanceCreateBalanceLimit200 = BalanceLimit;
export declare const BalanceCreateBalanceLimit200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly constraintType: Schema.optionalKey<Schema.Literals<readonly ["transaction", "amount"]>>;
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["hour", "day", "week", "month", "year"]>>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type BalanceGetBalanceLimitPathParams = {
    readonly "pid": string;
    readonly "bdid": string;
    readonly "blid": string;
};
export declare const BalanceGetBalanceLimitPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
    readonly blid: Schema.String;
}>;
export type BalanceGetBalanceLimitQuery = {
    readonly "version"?: LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion;
};
export declare const BalanceGetBalanceLimitQuery: Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion, LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion, never, never>>>;
}>;
export type BalanceGetBalanceLimit200 = BalanceLimit;
export declare const BalanceGetBalanceLimit200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly constraintType: Schema.optionalKey<Schema.Literals<readonly ["transaction", "amount"]>>;
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["hour", "day", "week", "month", "year"]>>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type BalanceUpdateBalanceLimitPathParams = {
    readonly "pid": string;
    readonly "bdid": string;
    readonly "blid": string;
};
export declare const BalanceUpdateBalanceLimitPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
    readonly blid: Schema.String;
}>;
export type BalanceUpdateBalanceLimitRequestJson = {
    readonly "constraintType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaConstraintType;
    readonly "durationUnit": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaDurationUnit;
    readonly "durationValue": number;
    readonly "slidingSchedule"?: boolean;
    readonly "transactionType": LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidPutRequestBodyContentApplicationJsonSchemaTransactionType;
    readonly "value": number;
};
export declare const BalanceUpdateBalanceLimitRequestJson: Schema.Struct<{
    readonly constraintType: Schema.Literals<readonly ["transaction", "amount"]>;
    readonly durationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
    readonly durationValue: Schema.Int;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly transactionType: Schema.Literals<readonly ["credit", "debit"]>;
    readonly value: Schema.Int;
}>;
export type BalanceUpdateBalanceLimit200 = BalanceLimit;
export declare const BalanceUpdateBalanceLimit200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly constraintType: Schema.optionalKey<Schema.Literals<readonly ["transaction", "amount"]>>;
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["hour", "day", "week", "month", "year"]>>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type BalanceDeleteBalanceLimitPathParams = {
    readonly "pid": string;
    readonly "bdid": string;
    readonly "blid": string;
};
export declare const BalanceDeleteBalanceLimitPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
    readonly blid: Schema.String;
}>;
export type BalanceDeleteBalanceLimit204 = {
    readonly [x: string]: Schema.Json;
};
export declare const BalanceDeleteBalanceLimit204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type BalanceGetSubscriptionBalancesPathParams = {
    readonly "cid": string;
    readonly "pid": string;
};
export declare const BalanceGetSubscriptionBalancesPathParams: Schema.Struct<{
    readonly cid: Schema.String;
    readonly pid: Schema.String;
}>;
export type BalanceGetSubscriptionBalancesQuery = {
    readonly "includeInternal"?: boolean;
};
export declare const BalanceGetSubscriptionBalancesQuery: Schema.Struct<{
    readonly includeInternal: Schema.optionalKey<Schema.Boolean>;
}>;
export type BalanceGetSubscriptionBalances200 = Balance_getSubscriptionBalances_Response_200;
export declare const BalanceGetSubscriptionBalances200: Schema.Struct<{
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly balance: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type BalanceCreateSubscriptionBalancesPathParams = {
    readonly "pid": string;
    readonly "cid": string;
};
export declare const BalanceCreateSubscriptionBalancesPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly cid: Schema.String;
}>;
export type BalanceCreateSubscriptionBalancesRequestJson = {
    readonly "balanceDefinitionId": string;
};
export declare const BalanceCreateSubscriptionBalancesRequestJson: Schema.Struct<{
    readonly balanceDefinitionId: Schema.String;
}>;
export type BalanceCreateSubscriptionBalances200 = Balance_createSubscriptionBalances_Response_200;
export declare const BalanceCreateSubscriptionBalances200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly organizationId: Schema.optionalKey<Schema.Number>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly consumedAt: Schema.optionalKey<Schema.String>;
}>;
export type BalanceGetContactBalancesPathParams = {
    readonly "pid": string;
};
export declare const BalanceGetContactBalancesPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type BalanceGetContactBalancesQuery = {
    readonly "includeInternal"?: boolean;
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: LoyaltyBalanceProgramsPidContactBalancesGetParametersSort;
    readonly "sortField"?: LoyaltyBalanceProgramsPidContactBalancesGetParametersSortField;
    readonly "balanceDefinitionId": string;
};
export declare const BalanceGetContactBalancesQuery: Schema.Struct<{
    readonly includeInternal: Schema.optionalKey<Schema.Boolean>;
    readonly limit: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Int>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly sortField: Schema.optionalKey<Schema.Literals<readonly ["updatedAt", "value"]>>;
    readonly balanceDefinitionId: Schema.String;
}>;
export type BalanceGetContactBalances200 = Balance_getContactBalances_Response_200;
export declare const BalanceGetContactBalances200: Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly balances: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
}>;
export type BalanceBeginTransactionPathParams = {
    readonly "pid": string;
};
export declare const BalanceBeginTransactionPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type BalanceBeginTransactionRequestJson = {
    readonly "amount": number;
    readonly "transactionType"?: LoyaltyBalanceProgramsPidTransactionsPostRequestBodyContentApplicationJsonSchemaTransactionType;
    readonly "balanceDefinitionId": string;
    readonly "contactId"?: number;
    readonly "LoyaltySubscriptionId"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "ttl"?: number;
    readonly "eventTime"?: string;
    readonly "autoComplete"?: boolean;
    readonly "balanceExpiryInMinutes"?: number;
};
export declare const BalanceBeginTransactionRequestJson: Schema.Struct<{
    readonly amount: Schema.Number;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly balanceDefinitionId: Schema.String;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly LoyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly ttl: Schema.optionalKey<Schema.Int>;
    readonly eventTime: Schema.optionalKey<Schema.String>;
    readonly autoComplete: Schema.optionalKey<Schema.Boolean>;
    readonly balanceExpiryInMinutes: Schema.optionalKey<Schema.Int>;
}>;
export type BalanceBeginTransaction200 = Transaction;
export declare const BalanceBeginTransaction200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly balance: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly eventTime: Schema.optionalKey<Schema.String>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type BalanceCompleteTransactionPathParams = {
    readonly "pid": string;
    readonly "tid": string;
};
export declare const BalanceCompleteTransactionPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly tid: Schema.String;
}>;
export type BalanceCompleteTransaction200 = Transaction;
export declare const BalanceCompleteTransaction200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly balance: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly eventTime: Schema.optionalKey<Schema.String>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type BalanceCancelTransactionPathParams = {
    readonly "pid": string;
    readonly "tid": string;
};
export declare const BalanceCancelTransactionPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly tid: Schema.String;
}>;
export type BalanceCancelTransaction200 = Transaction;
export declare const BalanceCancelTransaction200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly balance: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly eventTime: Schema.optionalKey<Schema.String>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type BalanceCreateBalanceOrderPathParams = {
    readonly "pid": string;
};
export declare const BalanceCreateBalanceOrderPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type BalanceCreateBalanceOrderRequestJson = {
    readonly "amount": number;
    readonly "balanceDefinitionId": string;
    readonly "contactId": number;
    readonly "dueAt": string;
    readonly "expiresAt"?: string;
    readonly "meta"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "source": LoyaltyBalanceProgramsPidCreateOrderPostRequestBodyContentApplicationJsonSchemaSource;
};
export declare const BalanceCreateBalanceOrderRequestJson: Schema.Struct<{
    readonly amount: Schema.Number;
    readonly balanceDefinitionId: Schema.String;
    readonly contactId: Schema.Int;
    readonly dueAt: Schema.String;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly source: Schema.Literals<readonly ["engine", "user"]>;
}>;
export type BalanceCreateBalanceOrder200 = Balance_createBalanceOrder_Response_200;
export declare const BalanceCreateBalanceOrder200: Schema.Struct<{
    readonly amount: Schema.Number;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.Int;
    readonly createdAt: Schema.String;
    readonly dueAt: Schema.String;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.String;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly processedAt: Schema.optionalKey<Schema.String>;
    readonly transactionid: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.String;
}>;
export type BalanceGetActiveBalancesApiPathParams = {
    readonly "pid": string;
};
export declare const BalanceGetActiveBalancesApiPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type BalanceGetActiveBalancesApiQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sortField"?: LoyaltyBalanceProgramsPidActiveBalanceGetParametersSortField;
    readonly "sort"?: LoyaltyBalanceProgramsPidActiveBalanceGetParametersSort;
    readonly "contactId": number;
    readonly "balanceDefinitionId": string;
    readonly "includeInternal"?: boolean;
};
export declare const BalanceGetActiveBalancesApiQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Int>;
    readonly sortField: Schema.optionalKey<Schema.Literal<"createdAt">>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly contactId: Schema.Number;
    readonly balanceDefinitionId: Schema.String;
    readonly includeInternal: Schema.optionalKey<Schema.Boolean>;
}>;
export type BalanceGetActiveBalancesApi200 = Balance_getActiveBalancesApi_Response_200;
export declare const BalanceGetActiveBalancesApi200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly activeBalances: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly amount: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly expiresAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type BalanceGetTransactionHistoryApiPathParams = {
    readonly "pid": string;
};
export declare const BalanceGetTransactionHistoryApiPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type BalanceGetTransactionHistoryApiQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sortField"?: LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSortField;
    readonly "sort"?: LoyaltyBalanceProgramsPidTransactionHistoryGetParametersSort;
    readonly "contactId": number;
    readonly "balanceDefinitionId": string;
    readonly "status"?: LoyaltyBalanceProgramsPidTransactionHistoryGetParametersStatus;
    readonly "transactionType"?: LoyaltyBalanceProgramsPidTransactionHistoryGetParametersTransactionType;
    readonly "loyaltySubscriptionId"?: string;
};
export declare const BalanceGetTransactionHistoryApiQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Int>;
    readonly sortField: Schema.optionalKey<Schema.suspend<Schema.Codec<"createdAt", "createdAt", never, never>>>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly contactId: Schema.Number;
    readonly balanceDefinitionId: Schema.String;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
}>;
export type BalanceGetTransactionHistoryApi200 = Balance_getTransactionHistoryApi_Response_200;
export declare const BalanceGetTransactionHistoryApi200: Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly transactionHistory: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly amount: Schema.optionalKey<Schema.String>;
        readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
        readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
        readonly cancelledAt: Schema.optionalKey<Schema.String>;
        readonly completedAt: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly rejectReason: Schema.optionalKey<Schema.String>;
        readonly rejectedAt: Schema.optionalKey<Schema.String>;
        readonly status: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type TierGetListOfTierGroupsPathParams = {
    readonly "pid": string;
};
export declare const TierGetListOfTierGroupsPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type TierGetListOfTierGroupsQuery = {
    readonly "version"?: LoyaltyTierProgramsPidTierGroupsGetParametersVersion;
};
export declare const TierGetListOfTierGroupsQuery: Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyTierProgramsPidTierGroupsGetParametersVersion, LoyaltyTierProgramsPidTierGroupsGetParametersVersion, never, never>>>;
}>;
export type TierGetListOfTierGroups200 = Tier_getListOfTierGroups_Response_200;
export declare const TierGetListOfTierGroups200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupDowngradeStrategy, TierGroupDowngradeStrategy, never, never>>>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupUpgradeStrategy, TierGroupUpgradeStrategy, never, never>>>;
        readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
            readonly strategy: Schema.optionalKey<Schema.String>;
            readonly durationValue: Schema.optionalKey<Schema.Int>;
            readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
            readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
            readonly scheduledDate: Schema.optionalKey<Schema.String>;
        }>>;
        readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
            readonly strategy: Schema.optionalKey<Schema.String>;
            readonly durationValue: Schema.optionalKey<Schema.Int>;
            readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
            readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
            readonly scheduledDate: Schema.optionalKey<Schema.String>;
        }>>;
    }>>>;
}>;
export type TierCreateTierGroupPathParams = {
    readonly "pid": string;
};
export declare const TierCreateTierGroupPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type TierCreateTierGroupRequestJson = {
    readonly "downgradeStrategy"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy;
    readonly "name": string;
    readonly "meta"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaMeta;
    readonly "tierOrder"?: globalThis.ReadonlyArray<string>;
    readonly "upgradeStrategy"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy;
    readonly "upgradeSchedule"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeSchedule;
    readonly "downgradeSchedule"?: LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeSchedule;
};
export declare const TierCreateTierGroupRequestJson: Schema.Struct<{
    readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy, LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy, never, never>>>;
    readonly name: Schema.String;
    readonly meta: Schema.optionalKey<Schema.Struct<{
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy, LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy, never, never>>>;
    readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
    readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type TierCreateTierGroup200 = TierGroup1;
export declare const TierCreateTierGroup200: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupDowngradeStrategy, TierGroupDowngradeStrategy, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupUpgradeStrategy, TierGroupUpgradeStrategy, never, never>>>;
    readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
    readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type TierGetTierGroupPathParams = {
    readonly "pid": string;
    readonly "gid": string;
};
export declare const TierGetTierGroupPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly gid: Schema.String;
}>;
export type TierGetTierGroupQuery = {
    readonly "version"?: LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion;
};
export declare const TierGetTierGroupQuery: Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion, LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion, never, never>>>;
}>;
export type TierGetTierGroup200 = TierGroup1;
export declare const TierGetTierGroup200: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupDowngradeStrategy, TierGroupDowngradeStrategy, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupUpgradeStrategy, TierGroupUpgradeStrategy, never, never>>>;
    readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
    readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type TierUpdateTierGroupPathParams = {
    readonly "pid": string;
    readonly "gid": string;
};
export declare const TierUpdateTierGroupPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly gid: Schema.String;
}>;
export type TierUpdateTierGroupRequestJson = {
    readonly "downgradeStrategy": LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaDowngradeStrategy;
    readonly "name": string;
    readonly "meta"?: LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaMeta;
    readonly "tierOrder": globalThis.ReadonlyArray<string>;
    readonly "upgradeStrategy": LoyaltyTierProgramsPidTierGroupsGidPutRequestBodyContentApplicationJsonSchemaUpgradeStrategy;
};
export declare const TierUpdateTierGroupRequestJson: Schema.Struct<{
    readonly downgradeStrategy: Schema.Literals<readonly ["real_time", "membership_anniversary", "tier_anniversary"]>;
    readonly name: Schema.String;
    readonly meta: Schema.optionalKey<Schema.Struct<{
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly tierOrder: Schema.$Array<Schema.String>;
    readonly upgradeStrategy: Schema.Literals<readonly ["real_time", "membership_anniversary", "tier_anniversary"]>;
}>;
export type TierUpdateTierGroup200 = TierGroup1;
export declare const TierUpdateTierGroup200: Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupDowngradeStrategy, TierGroupDowngradeStrategy, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupUpgradeStrategy, TierGroupUpgradeStrategy, never, never>>>;
    readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
    readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type TierDeleteTierGroupPathParams = {
    readonly "pid": string;
    readonly "gid": string;
};
export declare const TierDeleteTierGroupPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly gid: Schema.String;
}>;
export type TierDeleteTierGroup204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TierDeleteTierGroup204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TierGetLoyaltyProgramTierPathParams = {
    readonly "pid": string;
};
export declare const TierGetLoyaltyProgramTierPathParams: Schema.Struct<{
    readonly pid: Schema.String;
}>;
export type TierGetLoyaltyProgramTierQuery = {
    readonly "version"?: LoyaltyTierProgramsPidTiersGetParametersVersion;
};
export declare const TierGetLoyaltyProgramTierQuery: Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyTierProgramsPidTiersGetParametersVersion, LoyaltyTierProgramsPidTiersGetParametersVersion, never, never>>>;
}>;
export type TierGetLoyaltyProgramTier200 = Tier_getLoyaltyProgramTier_Response_200;
export declare const TierGetLoyaltyProgramTier200: Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly accessConditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
            readonly createdAt: Schema.optionalKey<Schema.String>;
            readonly minimumValue: Schema.optionalKey<Schema.Int>;
            readonly updatedAt: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly groupId: Schema.optionalKey<Schema.String>;
        readonly imageRef: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly tierId: Schema.optionalKey<Schema.String>;
        readonly tierRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.optionalKey<Schema.String>;
            readonly rewardId: Schema.optionalKey<Schema.String>;
            readonly updatedAt: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type TierCreateTierForTierGroupPathParams = {
    readonly "pid": string;
    readonly "gid": string;
};
export declare const TierCreateTierForTierGroupPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly gid: Schema.String;
}>;
export type TierCreateTierForTierGroupRequestJson = {
    readonly "accessConditions": globalThis.ReadonlyArray<LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaAccessConditionsItems>;
    readonly "imageRef"?: string;
    readonly "name": string;
    readonly "tierRewards"?: globalThis.ReadonlyArray<LoyaltyTierProgramsPidTierGroupsGidTiersPostRequestBodyContentApplicationJsonSchemaTierRewardsItems>;
};
export declare const TierCreateTierForTierGroupRequestJson: Schema.Struct<{
    readonly accessConditions: Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly minimumValue: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly name: Schema.String;
    readonly tierRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rewardId: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type TierCreateTierForTierGroup200 = Tier;
export declare const TierCreateTierForTierGroup200: Schema.Struct<{
    readonly accessConditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly minimumValue: Schema.optionalKey<Schema.Int>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierId: Schema.optionalKey<Schema.String>;
    readonly tierRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type TierUpdateTierPathParams = {
    readonly "pid": string;
    readonly "tid": string;
};
export declare const TierUpdateTierPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly tid: Schema.String;
}>;
export type TierUpdateTierRequestJson = {
    readonly "accessConditions": globalThis.ReadonlyArray<LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaAccessConditionsItems>;
    readonly "imageRef"?: string;
    readonly "name": string;
    readonly "tierRewards": globalThis.ReadonlyArray<LoyaltyTierProgramsPidTiersTidPutRequestBodyContentApplicationJsonSchemaTierRewardsItems>;
};
export declare const TierUpdateTierRequestJson: Schema.Struct<{
    readonly accessConditions: Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly minimumValue: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly name: Schema.String;
    readonly tierRewards: Schema.$Array<Schema.Struct<{
        readonly rewardId: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type TierUpdateTier200 = Tier;
export declare const TierUpdateTier200: Schema.Struct<{
    readonly accessConditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly minimumValue: Schema.optionalKey<Schema.Int>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierId: Schema.optionalKey<Schema.String>;
    readonly tierRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type TierDeleteTierPathParams = {
    readonly "pid": string;
    readonly "tid": string;
};
export declare const TierDeleteTierPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly tid: Schema.String;
}>;
export type TierDeleteTier204 = {
    readonly [x: string]: Schema.Json;
};
export declare const TierDeleteTier204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type TierAddSubscriptionToTierPathParams = {
    readonly "pid": string;
    readonly "cid": string;
    readonly "tid": string;
};
export declare const TierAddSubscriptionToTierPathParams: Schema.Struct<{
    readonly pid: Schema.String;
    readonly cid: Schema.String;
    readonly tid: Schema.String;
}>;
export type TierAddSubscriptionToTier200 = Tier_addSubscriptionToTier_Response_200;
export declare const TierAddSubscriptionToTier200: Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const ProgramGroup_base: HttpApiGroup.HttpApiGroup<"program", HttpApiEndpoint.HttpApiEndpoint<"createNewLP", "POST", "/loyalty/config/programs", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly description: Schema.optionalKey<Schema.String>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly name: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
    readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
    readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
    readonly pattern: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteContactMembers", "DELETE", "/loyalty/config/programs/:pid/subscription-members", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly memberContactIds: Schema.String;
}>>, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteContactSubscription", "DELETE", "/loyalty/config/programs/:pid/contact/:cid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly cid: Schema.Int;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteLoyaltyProgram", "DELETE", "/loyalty/config/programs/:pid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getLPList", "GET", "/loyalty/config/programs", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Int>;
    readonly sort_field: Schema.optionalKey<Schema.Literals<readonly ["name", "created_at", "updated_at"]>>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
        readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
        readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
        readonly pattern: Schema.optionalKey<Schema.String>;
        readonly codeCount: Schema.optionalKey<Schema.Number>;
        readonly documentId: Schema.optionalKey<Schema.String>;
        readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getLoyaltyProgramInfo", "GET", "/loyalty/config/programs/:pid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
    readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
    readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
    readonly pattern: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getParameterSubscriptionInfo", "GET", "/loyalty/config/programs/:pid/account-info", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.String>;
    readonly params: Schema.optionalKey<Schema.String>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly includeInternal: Schema.optionalKey<Schema.Boolean>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly balance: Schema.optionalKey<Schema.Struct<{
        readonly balances: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
            readonly balanceDefinitionName: Schema.optionalKey<Schema.String>;
            readonly value: Schema.optionalKey<Schema.Number>;
        }>>>;
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    }>>;
    readonly loyaltyProgramName: Schema.optionalKey<Schema.String>;
    readonly members: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly memberContactId: Schema.optionalKey<Schema.Int>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly membership: Schema.optionalKey<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly reward: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly code: Schema.optionalKey<Schema.String>;
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly expirationDate: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly publicDescription: Schema.optionalKey<Schema.String>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly rewardName: Schema.optionalKey<Schema.String>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["PERCENT", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly validFrom: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly tier: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly groupId: Schema.optionalKey<Schema.String>;
        readonly groupName: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly tierId: Schema.optionalKey<Schema.String>;
        readonly tierName: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"partiallyUpdateLoyaltyProgram", "PATCH", "/loyalty/config/programs/:pid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly name: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
    readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
    readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
    readonly pattern: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"publishLoyaltyProgram", "POST", "/loyalty/config/programs/:pid/publish", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"subscribeMemberToASubscription", "POST", "/loyalty/config/programs/:pid/subscription-members", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly memberContactIds: Schema.$Array<Schema.Int>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly organizationId: Schema.optionalKey<Schema.Number>;
    readonly ownerContactId: Schema.optionalKey<Schema.Number>;
    readonly memberContactIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"subscribeToLoyaltyProgram", "POST", "/loyalty/config/programs/:pid/subscriptions", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly contactId: Schema.Number;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly creationDate: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly organizationId: Schema.optionalKey<Schema.Number>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly versionId: Schema.optionalKey<Schema.Int>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateLoyaltyProgram", "PUT", "/loyalty/config/programs/:pid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly name: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly state: Schema.optionalKey<Schema.Literals<readonly ["inactive", "active", "draft"]>>;
    readonly subscriptionPoolId: Schema.optionalKey<Schema.String>;
    readonly subscriptionGeneratorId: Schema.optionalKey<Schema.String>;
    readonly pattern: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly documentId: Schema.optionalKey<Schema.String>;
    readonly birthdayAttribute: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never>, false>;
declare class ProgramGroup extends ProgramGroup_base {
}
declare const RewardGroup_base: HttpApiGroup.HttpApiGroup<"reward", HttpApiEndpoint.HttpApiEndpoint<"completeRedeemTransaction", "POST", "/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly tid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly debitTransactionId: Schema.optionalKey<Schema.String>;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly rewardAttributionId: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createReward", "POST", "/loyalty/offer/programs/:pid/offers", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
    readonly publicDescription: Schema.optionalKey<Schema.String>;
    readonly publicImage: Schema.optionalKey<Schema.String>;
    readonly publicName: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly publicDescription: Schema.optionalKey<Schema.String>;
    readonly publicImage: Schema.optionalKey<Schema.String>;
    readonly publicName: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createVoucher", "POST", "/loyalty/offer/programs/:pid/rewards/attribute", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly code: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rewardId: Schema.String;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly validFrom: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly code: Schema.optionalKey<Schema.String>;
    readonly consumedAt: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly validFrom: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getCodeCount", "GET", "/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly cpid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getRewardInformation", "GET", "/loyalty/offer/programs/:pid/rewards/:rid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly rid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidRewardsRidGetParametersVersion, LoyaltyOfferProgramsPidRewardsRidGetParametersVersion, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributionPerConsumer: Schema.optionalKey<Schema.Int>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly code: Schema.optionalKey<Schema.String>;
    readonly codeCount: Schema.optionalKey<Schema.Number>;
    readonly codeGeneratorId: Schema.optionalKey<Schema.String>;
    readonly codePoolId: Schema.optionalKey<Schema.String>;
    readonly config: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly disabledAt: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly expirationModifier: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier, LoyaltyOfferProgramsPidRewardsRidGetResponsesContentApplicationJsonSchemaExpirationModifier, never, never>>>;
    readonly expirationUnit: Schema.optionalKey<Schema.String>;
    readonly expirationValue: Schema.optionalKey<Schema.Int>;
    readonly generator: Schema.optionalKey<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly pattern: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly limits: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly durationUnit: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly limitValue: Schema.optionalKey<Schema.Int>;
        readonly rewardLimitId: Schema.optionalKey<Schema.String>;
        readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly products: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly imageRef: Schema.optionalKey<Schema.String>;
        readonly productId: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly publicDescription: Schema.optionalKey<Schema.String>;
    readonly publicImage: Schema.optionalKey<Schema.String>;
    readonly publicName: Schema.optionalKey<Schema.String>;
    readonly redeemPerConsumer: Schema.optionalKey<Schema.Int>;
    readonly redeemRules: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly rewardConfigs: Schema.optionalKey<Schema.Struct<{
        readonly attribution: Schema.optionalKey<Schema.String>;
        readonly code: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>;
    readonly rule: Schema.optionalKey<Schema.Struct<{
        readonly condition: Schema.optionalKey<Schema.Struct<{
            readonly and: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<RuleConditionResponse, RuleConditionResponse, never, never>>>>;
            readonly lhs: Schema.optionalKey<Schema.Struct<{
                readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
                readonly boolean: Schema.optionalKey<Schema.Boolean>;
                readonly contactProperty: Schema.optionalKey<Schema.String>;
                readonly date: Schema.optionalKey<Schema.String>;
                readonly eventProperty: Schema.optionalKey<Schema.String>;
                readonly expression: Schema.optionalKey<Schema.Struct<{
                    readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly boolean: Schema.optionalKey<Schema.Boolean>;
                    readonly description: Schema.optionalKey<Schema.String>;
                    readonly float: Schema.optionalKey<Schema.Number>;
                    readonly int: Schema.optionalKey<Schema.Number>;
                    readonly op: Schema.optionalKey<Schema.String>;
                    readonly string: Schema.optionalKey<Schema.String>;
                }>>;
                readonly number: Schema.optionalKey<Schema.Number>;
                readonly string: Schema.optionalKey<Schema.String>;
            }>>;
            readonly op: Schema.optionalKey<Schema.String>;
            readonly or: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<RuleConditionResponse, RuleConditionResponse, never, never>>>>;
            readonly rhs: Schema.optionalKey<Schema.Struct<{
                readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
                readonly boolean: Schema.optionalKey<Schema.Boolean>;
                readonly contactProperty: Schema.optionalKey<Schema.String>;
                readonly date: Schema.optionalKey<Schema.String>;
                readonly eventProperty: Schema.optionalKey<Schema.String>;
                readonly expression: Schema.optionalKey<Schema.Struct<{
                    readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                    readonly boolean: Schema.optionalKey<Schema.Boolean>;
                    readonly description: Schema.optionalKey<Schema.String>;
                    readonly float: Schema.optionalKey<Schema.Number>;
                    readonly int: Schema.optionalKey<Schema.Number>;
                    readonly op: Schema.optionalKey<Schema.String>;
                    readonly string: Schema.optionalKey<Schema.String>;
                }>>;
                readonly number: Schema.optionalKey<Schema.Number>;
                readonly string: Schema.optionalKey<Schema.String>;
            }>>;
        }>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly event: Schema.optionalKey<Schema.Struct<{
            readonly name: Schema.optionalKey<Schema.String>;
            readonly source: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly loyaltyVersionId: Schema.optionalKey<Schema.Int>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly results: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly action: Schema.optionalKey<Schema.String>;
            readonly parameters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly name: Schema.optionalKey<Schema.String>;
                readonly value: Schema.optionalKey<Schema.Struct<{
                    readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<ValueResponse, ValueResponse, never, never>>>>;
                    readonly boolean: Schema.optionalKey<Schema.Boolean>;
                    readonly contactProperty: Schema.optionalKey<Schema.String>;
                    readonly date: Schema.optionalKey<Schema.String>;
                    readonly eventProperty: Schema.optionalKey<Schema.String>;
                    readonly expression: Schema.optionalKey<Schema.Struct<{
                        readonly args: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                        readonly array: Schema.optionalKey<Schema.$Array<Schema.suspend<Schema.Codec<NodeResponse, NodeResponse, never, never>>>>;
                        readonly boolean: Schema.optionalKey<Schema.Boolean>;
                        readonly description: Schema.optionalKey<Schema.String>;
                        readonly float: Schema.optionalKey<Schema.Number>;
                        readonly int: Schema.optionalKey<Schema.Number>;
                        readonly op: Schema.optionalKey<Schema.String>;
                        readonly string: Schema.optionalKey<Schema.String>;
                    }>>;
                    readonly number: Schema.optionalKey<Schema.Number>;
                    readonly string: Schema.optionalKey<Schema.String>;
                }>>;
            }>>>;
            readonly service: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly ruleId: Schema.optionalKey<Schema.String>;
        readonly ruleType: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly subtractBalanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly subtractBalanceStrategy: Schema.optionalKey<Schema.String>;
    readonly subtractBalanceValue: Schema.optionalKey<Schema.Int>;
    readonly subtractTotalBalance: Schema.optionalKey<Schema.Boolean>;
    readonly totalAttribution: Schema.optionalKey<Schema.Int>;
    readonly totalRedeem: Schema.optionalKey<Schema.Int>;
    readonly triggerId: Schema.optionalKey<Schema.String>;
    readonly unit: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly valueType: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getRewardPageApi", "GET", "/loyalty/offer/programs/:pid/offers", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly state: Schema.optionalKey<Schema.String>;
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidOffersGetParametersVersion, LoyaltyOfferProgramsPidOffersGetParametersVersion, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly endDate: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly publicImage: Schema.optionalKey<Schema.String>;
        readonly startDate: Schema.optionalKey<Schema.String>;
        readonly state: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly totalCount: Schema.optionalKey<Schema.Int>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getVoucherForAContact", "GET", "/loyalty/offer/programs/:pid/vouchers", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidVouchersGetParametersSort, LoyaltyOfferProgramsPidVouchersGetParametersSort, never, never>>>;
    readonly sortField: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyOfferProgramsPidVouchersGetParametersSortField, LoyaltyOfferProgramsPidVouchersGetParametersSortField, never, never>>>;
    readonly contactId: Schema.Int;
    readonly metadata_key_value: Schema.optionalKey<Schema.String>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly contactRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly code: Schema.optionalKey<Schema.String>;
        readonly consumedAt: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly expirationDate: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly unit: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Number>;
        readonly validFrom: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"redeemVoucher", "POST", "/loyalty/offer/programs/:pid/rewards/redeem", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributedRewardId: Schema.optionalKey<Schema.String>;
    readonly code: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly order: Schema.optionalKey<Schema.Struct<{
        readonly amount: Schema.optionalKey<Schema.Number>;
        readonly billing: Schema.optionalKey<Schema.Struct<{
            readonly address: Schema.optionalKey<Schema.String>;
            readonly city: Schema.optionalKey<Schema.String>;
            readonly countryCode: Schema.optionalKey<Schema.String>;
            readonly paymentMethod: Schema.optionalKey<Schema.String>;
            readonly phone: Schema.optionalKey<Schema.Number>;
            readonly postCode: Schema.optionalKey<Schema.Number>;
            readonly region: Schema.optionalKey<Schema.String>;
        }>>;
        readonly contact_id: Schema.optionalKey<Schema.Number>;
        readonly coupons: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly loyalty_subscription_id: Schema.optionalKey<Schema.String>;
        }>>;
        readonly products: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly category: Schema.optionalKey<Schema.$Array<Schema.String>>;
            readonly price: Schema.optionalKey<Schema.Number>;
            readonly productId: Schema.optionalKey<Schema.String>;
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly variantId: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly status: Schema.optionalKey<Schema.String>;
        readonly storeId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
    readonly ttl: Schema.optionalKey<Schema.Int>;
    readonly autoComplete: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly debitTransactionId: Schema.optionalKey<Schema.String>;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly rewardAttributionId: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"revokeVouchers", "DELETE", "/loyalty/offer/programs/:pid/rewards/revoke", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly attributedRewardIds: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"validateReward", "POST", "/loyalty/offer/programs/:pid/rewards/validate", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly attributedRewardId: Schema.optionalKey<Schema.String>;
    readonly code: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly pointOfSellId: Schema.optionalKey<Schema.String>;
    readonly rewardId: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly authorize: Schema.optionalKey<Schema.Boolean>;
}>>, never, never, never>, false>;
declare class RewardGroup extends RewardGroup_base {
}
declare const BalanceGroup_base: HttpApiGroup.HttpApiGroup<"balance", HttpApiEndpoint.HttpApiEndpoint<"beginTransaction", "POST", "/loyalty/balance/programs/:pid/transactions", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly amount: Schema.Number;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly balanceDefinitionId: Schema.String;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly LoyaltySubscriptionId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly ttl: Schema.optionalKey<Schema.Int>;
    readonly eventTime: Schema.optionalKey<Schema.String>;
    readonly autoComplete: Schema.optionalKey<Schema.Boolean>;
    readonly balanceExpiryInMinutes: Schema.optionalKey<Schema.Int>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly balance: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly eventTime: Schema.optionalKey<Schema.String>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"cancelTransaction", "POST", "/loyalty/balance/programs/:pid/transactions/:tid/cancel", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly tid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly balance: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly eventTime: Schema.optionalKey<Schema.String>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"completeTransaction", "POST", "/loyalty/balance/programs/:pid/transactions/:tid/complete", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly tid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly balance: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly eventTime: Schema.optionalKey<Schema.String>;
    readonly rejectReason: Schema.optionalKey<Schema.String>;
    readonly rejectedAt: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly completedAt: Schema.optionalKey<Schema.String>;
    readonly cancelledAt: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createBalanceDefinition", "POST", "/loyalty/balance/programs/:pid/balance-definitions", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly meta: Schema.optionalKey<Schema.Struct<{
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.String;
    readonly unit: Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createBalanceLimit", "POST", "/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly constraintType: Schema.Literals<readonly ["transaction", "amount"]>;
    readonly durationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
    readonly durationValue: Schema.Int;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly transactionType: Schema.Literals<readonly ["credit", "debit"]>;
    readonly value: Schema.Int;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly constraintType: Schema.optionalKey<Schema.Literals<readonly ["transaction", "amount"]>>;
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["hour", "day", "week", "month", "year"]>>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createBalanceOrder", "POST", "/loyalty/balance/programs/:pid/create-order", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly amount: Schema.Number;
    readonly balanceDefinitionId: Schema.String;
    readonly contactId: Schema.Int;
    readonly dueAt: Schema.String;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly source: Schema.Literals<readonly ["engine", "user"]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly amount: Schema.Number;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.Int;
    readonly createdAt: Schema.String;
    readonly dueAt: Schema.String;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.String;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly processedAt: Schema.optionalKey<Schema.String>;
    readonly transactionid: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createSubscriptionBalances", "POST", "/loyalty/balance/programs/:pid/subscriptions/:cid/balances", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly cid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly balanceDefinitionId: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly amount: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly organizationId: Schema.optionalKey<Schema.Number>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly expiresAt: Schema.optionalKey<Schema.String>;
    readonly consumedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteBalanceDefinition", "DELETE", "/loyalty/balance/programs/:pid/balance-definitions/:bdid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteBalanceLimit", "DELETE", "/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
    readonly blid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getActiveBalancesApi", "GET", "/loyalty/balance/programs/:pid/active-balance", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Int>;
    readonly sortField: Schema.optionalKey<Schema.Literal<"createdAt">>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly contactId: Schema.Number;
    readonly balanceDefinitionId: Schema.String;
    readonly includeInternal: Schema.optionalKey<Schema.Boolean>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly activeBalances: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly amount: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly expiresAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getBalanceDefinition", "GET", "/loyalty/balance/programs/:pid/balance-definitions/:bdid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion, LoyaltyBalanceProgramsPidBalanceDefinitionsBdidGetParametersVersion, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getBalanceDefinitionList", "GET", "/loyalty/balance/programs/:pid/balance-definitions", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sortField: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField, LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSortField, never, never>>>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort, LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersSort, never, never>>>;
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion, LoyaltyBalanceProgramsPidBalanceDefinitionsGetParametersVersion, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly imageRef: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
        readonly minAmount: Schema.optionalKey<Schema.Number>;
        readonly maxAmount: Schema.optionalKey<Schema.Number>;
        readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
        readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
        readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
        readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
        readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
        readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
        readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
        readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly deletedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getBalanceLimit", "GET", "/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
    readonly blid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion, LoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidGetParametersVersion, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly constraintType: Schema.optionalKey<Schema.Literals<readonly ["transaction", "amount"]>>;
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["hour", "day", "week", "month", "year"]>>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getContactBalances", "GET", "/loyalty/balance/programs/:pid/contact-balances", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly includeInternal: Schema.optionalKey<Schema.Boolean>;
    readonly limit: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Int>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly sortField: Schema.optionalKey<Schema.Literals<readonly ["updatedAt", "value"]>>;
    readonly balanceDefinitionId: Schema.String;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly balances: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly contactId: Schema.optionalKey<Schema.Int>;
        readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.Number>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSubscriptionBalances", "GET", "/loyalty/balance/programs/:pid/subscriptions/:cid/balances", Schema.toCodecStringTree<Schema.Struct<{
    readonly cid: Schema.String;
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly includeInternal: Schema.optionalKey<Schema.Boolean>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly balance: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly value: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getTransactionHistoryApi", "GET", "/loyalty/balance/programs/:pid/transaction-history", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Int>;
    readonly offset: Schema.optionalKey<Schema.Int>;
    readonly sortField: Schema.optionalKey<Schema.suspend<Schema.Codec<"createdAt", "createdAt", never, never>>>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["asc", "desc"]>>;
    readonly contactId: Schema.Number;
    readonly balanceDefinitionId: Schema.String;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["draft", "completed", "rejected", "cancelled", "expired"]>>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly loyaltySubscriptionId: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly transactionHistory: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly amount: Schema.optionalKey<Schema.String>;
        readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
        readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
        readonly cancelledAt: Schema.optionalKey<Schema.String>;
        readonly completedAt: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly rejectReason: Schema.optionalKey<Schema.String>;
        readonly rejectedAt: Schema.optionalKey<Schema.String>;
        readonly status: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateBalanceDefinition", "PUT", "/loyalty/balance/programs/:pid/balance-definitions/:bdid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly meta: Schema.optionalKey<Schema.Struct<{
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.String;
    readonly unit: Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["POINTS", "EUR", "USD", "MXN", "GBP", "INR", "CAD", "SGD", "RON", "JPY", "MYR", "CLP", "PEN", "MAD", "AUD", "CHF", "BRL"]>>;
    readonly minAmount: Schema.optionalKey<Schema.Number>;
    readonly maxAmount: Schema.optionalKey<Schema.Number>;
    readonly maxCreditAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly maxDebitAmountLimit: Schema.optionalKey<Schema.Number>;
    readonly balanceOptionAmountOvertakingStrategy: Schema.optionalKey<Schema.Literals<readonly ["strict", "partial"]>>;
    readonly balanceOptionCreditRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceOptionDebitRounding: Schema.optionalKey<Schema.Literals<readonly ["lower", "upper", "natural"]>>;
    readonly balanceAvailabilityDurationValue: Schema.optionalKey<Schema.Int>;
    readonly balanceAvailabilityDurationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
    readonly balanceAvailabilityDurationModifier: Schema.optionalKey<Schema.Literals<readonly ["noModification", "startOfPeriod", "endOfPeriod"]>>;
    readonly balanceExpirationDate: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateBalanceLimit", "PUT", "/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly bdid: Schema.String;
    readonly blid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly constraintType: Schema.Literals<readonly ["transaction", "amount"]>;
    readonly durationUnit: Schema.Literals<readonly ["day", "week", "month", "year"]>;
    readonly durationValue: Schema.Int;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly transactionType: Schema.Literals<readonly ["credit", "debit"]>;
    readonly value: Schema.Int;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
    readonly transactionType: Schema.optionalKey<Schema.Literals<readonly ["credit", "debit"]>>;
    readonly constraintType: Schema.optionalKey<Schema.Literals<readonly ["transaction", "amount"]>>;
    readonly durationValue: Schema.optionalKey<Schema.Int>;
    readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["hour", "day", "week", "month", "year"]>>;
    readonly value: Schema.optionalKey<Schema.Number>;
    readonly slidingSchedule: Schema.optionalKey<Schema.Boolean>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never>, false>;
declare class BalanceGroup extends BalanceGroup_base {
}
declare const TierGroup_base: HttpApiGroup.HttpApiGroup<"tier", HttpApiEndpoint.HttpApiEndpoint<"addSubscriptionToTier", "POST", "/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly cid: Schema.String;
    readonly tid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly contactId: Schema.optionalKey<Schema.Int>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly meta: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createTierForTierGroup", "POST", "/loyalty/tier/programs/:pid/tier-groups/:gid/tiers", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly gid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly accessConditions: Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly minimumValue: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly name: Schema.String;
    readonly tierRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly rewardId: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly accessConditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly minimumValue: Schema.optionalKey<Schema.Int>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierId: Schema.optionalKey<Schema.String>;
    readonly tierRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createTierGroup", "POST", "/loyalty/tier/programs/:pid/tier-groups", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy, LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaDowngradeStrategy, never, never>>>;
    readonly name: Schema.String;
    readonly meta: Schema.optionalKey<Schema.Struct<{
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy, LoyaltyTierProgramsPidTierGroupsPostRequestBodyContentApplicationJsonSchemaUpgradeStrategy, never, never>>>;
    readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
    readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupDowngradeStrategy, TierGroupDowngradeStrategy, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupUpgradeStrategy, TierGroupUpgradeStrategy, never, never>>>;
    readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
    readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteTier", "DELETE", "/loyalty/tier/programs/:pid/tiers/:tid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly tid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteTierGroup", "DELETE", "/loyalty/tier/programs/:pid/tier-groups/:gid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly gid: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getListOfTierGroups", "GET", "/loyalty/tier/programs/:pid/tier-groups", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyTierProgramsPidTierGroupsGetParametersVersion, LoyaltyTierProgramsPidTierGroupsGetParametersVersion, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupDowngradeStrategy, TierGroupDowngradeStrategy, never, never>>>;
        readonly id: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
        readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupUpgradeStrategy, TierGroupUpgradeStrategy, never, never>>>;
        readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
            readonly strategy: Schema.optionalKey<Schema.String>;
            readonly durationValue: Schema.optionalKey<Schema.Int>;
            readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
            readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
            readonly scheduledDate: Schema.optionalKey<Schema.String>;
        }>>;
        readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
            readonly strategy: Schema.optionalKey<Schema.String>;
            readonly durationValue: Schema.optionalKey<Schema.Int>;
            readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
            readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
            readonly scheduledDate: Schema.optionalKey<Schema.String>;
        }>>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getLoyaltyProgramTier", "GET", "/loyalty/tier/programs/:pid/tiers", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyTierProgramsPidTiersGetParametersVersion, LoyaltyTierProgramsPidTiersGetParametersVersion, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly accessConditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
            readonly createdAt: Schema.optionalKey<Schema.String>;
            readonly minimumValue: Schema.optionalKey<Schema.Int>;
            readonly updatedAt: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly groupId: Schema.optionalKey<Schema.String>;
        readonly imageRef: Schema.optionalKey<Schema.String>;
        readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly tierId: Schema.optionalKey<Schema.String>;
        readonly tierRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly createdAt: Schema.optionalKey<Schema.String>;
            readonly rewardId: Schema.optionalKey<Schema.String>;
            readonly updatedAt: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getTierGroup", "GET", "/loyalty/tier/programs/:pid/tier-groups/:gid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly gid: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly version: Schema.optionalKey<Schema.suspend<Schema.Codec<LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion, LoyaltyTierProgramsPidTierGroupsGidGetParametersVersion, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupDowngradeStrategy, TierGroupDowngradeStrategy, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupUpgradeStrategy, TierGroupUpgradeStrategy, never, never>>>;
    readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
    readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateTier", "PUT", "/loyalty/tier/programs/:pid/tiers/:tid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly tid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly accessConditions: Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly minimumValue: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly name: Schema.String;
    readonly tierRewards: Schema.$Array<Schema.Struct<{
        readonly rewardId: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly accessConditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly balanceDefinitionId: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly minimumValue: Schema.optionalKey<Schema.Int>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly imageRef: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierId: Schema.optionalKey<Schema.String>;
    readonly tierRewards: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.optionalKey<Schema.String>;
        readonly rewardId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateTierGroup", "PUT", "/loyalty/tier/programs/:pid/tier-groups/:gid", Schema.toCodecStringTree<Schema.Struct<{
    readonly pid: Schema.String;
    readonly gid: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly downgradeStrategy: Schema.Literals<readonly ["real_time", "membership_anniversary", "tier_anniversary"]>;
    readonly name: Schema.String;
    readonly meta: Schema.optionalKey<Schema.Struct<{
        readonly isInternal: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly tierOrder: Schema.$Array<Schema.String>;
    readonly upgradeStrategy: Schema.Literals<readonly ["real_time", "membership_anniversary", "tier_anniversary"]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.optionalKey<Schema.String>;
    readonly downgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupDowngradeStrategy, TierGroupDowngradeStrategy, never, never>>>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly loyaltyProgramId: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly tierOrder: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
    readonly upgradeStrategy: Schema.optionalKey<Schema.suspend<Schema.Codec<TierGroupUpgradeStrategy, TierGroupUpgradeStrategy, never, never>>>;
    readonly upgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
    readonly downgradeSchedule: Schema.optionalKey<Schema.Struct<{
        readonly strategy: Schema.optionalKey<Schema.String>;
        readonly durationValue: Schema.optionalKey<Schema.Int>;
        readonly durationUnit: Schema.optionalKey<Schema.Literals<readonly ["day", "week", "month", "year"]>>;
        readonly durationModifier: Schema.optionalKey<Schema.Literals<readonly ["start_of_period", "end_of_period"]>>;
        readonly scheduledDate: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, never, never>, false>;
declare class TierGroup extends TierGroup_base {
}
declare const Loyalty_base: HttpApi.HttpApi<"Loyalty", typeof ProgramGroup | typeof RewardGroup | typeof BalanceGroup | typeof TierGroup>;
export declare class Loyalty extends Loyalty_base {
}
export {};
