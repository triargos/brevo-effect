import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type SortOrder = "desc" | "asc";
export declare const SortOrder: Schema.Literals<readonly ["desc", "asc"]>;
export type SegmentFolderId = string;
export declare const SegmentFolderId: Schema.String;
export type Segment = {
    readonly "id": number;
    readonly "segmentName": string;
    readonly "segmentFolderId": SegmentFolderId;
    readonly "categoryName": string;
    readonly "createdAt": string;
    readonly "updatedAt": string;
};
export declare const Segment: Schema.Struct<{
    readonly id: Schema.Number;
    readonly segmentName: Schema.String;
    readonly segmentFolderId: Schema.String;
    readonly categoryName: Schema.String;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
}>;
export type SegmentList = {
    readonly "count": number;
    readonly "segments": globalThis.ReadonlyArray<Segment>;
};
export declare const SegmentList: Schema.Struct<{
    readonly count: Schema.Number;
    readonly segments: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly segmentName: Schema.String;
        readonly segmentFolderId: Schema.String;
        readonly categoryName: Schema.String;
        readonly createdAt: Schema.String;
        readonly updatedAt: Schema.String;
    }>>;
}>;
export type SegmentName = string;
export declare const SegmentName: Schema.String;
export type ContactAttributeConditionType = "contactAttribute";
export declare const ContactAttributeConditionType: Schema.Literal<"contactAttribute">;
export type Filter = {
    readonly "type": "text";
} | {
    readonly "type": "number";
} | {
    readonly "type": "boolean";
} | {
    readonly "type": "category";
} | {
    readonly "type": "multipleCategory";
} | {
    readonly "type": "date";
};
export declare const Filter: Schema.Union<readonly [Schema.Struct<{
    readonly type: Schema.Literal<"text">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"number">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"boolean">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"category">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"multipleCategory">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"date">;
}>]>;
export type SubscriptionStatusConditionType = "subscriptionStatus";
export declare const SubscriptionStatusConditionType: Schema.Literal<"subscriptionStatus">;
export type Channel = "email" | "sms" | "whatsapp";
export declare const Channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
export type SubscriptionStatus = "subscribed" | "unsubscribed";
export declare const SubscriptionStatus: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
export type EmailActivityConditionType = "emailActivity";
export declare const EmailActivityConditionType: Schema.Literal<"emailActivity">;
export type EmailActivity = "sent" | "received" | "opened" | "clicked" | "unsubscribed" | "hardBounced" | "softBounced";
export declare const EmailActivity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
export type CampaignType = "any" | "marketing" | "transactional";
export declare const CampaignType: Schema.Literals<readonly ["any", "marketing", "transactional"]>;
export type OccurrenceOperator = "atLeast" | "moreThan" | "equals" | "atMost" | "lessThan" | "notEquals";
export declare const OccurrenceOperator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
export type Occurrence = {
    readonly "operator": OccurrenceOperator;
    readonly "count": number;
};
export declare const Occurrence: Schema.Struct<{
    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
    readonly count: Schema.Int;
}>;
export type AllTimeTimeframeType = "allTime";
export declare const AllTimeTimeframeType: Schema.Literal<"allTime">;
export type TodayTimeframeType = "today";
export declare const TodayTimeframeType: Schema.Literal<"today">;
export type YesterdayTimeframeType = "yesterday";
export declare const YesterdayTimeframeType: Schema.Literal<"yesterday">;
export type InTheLastTimeframeType = "inTheLast";
export declare const InTheLastTimeframeType: Schema.Literal<"inTheLast">;
export type Quantity = number;
export declare const Quantity: Schema.Int;
export type TimeUnit = "day" | "week" | "month";
export declare const TimeUnit: Schema.Literals<readonly ["day", "week", "month"]>;
export type MoreThanAgoTimeframeType = "moreThanAgo";
export declare const MoreThanAgoTimeframeType: Schema.Literal<"moreThanAgo">;
export type OnDateTimeframeType = "onDate";
export declare const OnDateTimeframeType: Schema.Literal<"onDate">;
export type ActivityTimeframe = {
    readonly "type": AllTimeTimeframeType;
} | {
    readonly "type": TodayTimeframeType;
} | {
    readonly "type": YesterdayTimeframeType;
} | {
    readonly "type": InTheLastTimeframeType;
    readonly "quantity": Quantity;
    readonly "unit": TimeUnit;
} | {
    readonly "type": MoreThanAgoTimeframeType;
    readonly "quantity": Quantity;
    readonly "unit": TimeUnit;
} | {
    readonly "type": OnDateTimeframeType;
    readonly "date": string;
} | {
    readonly "type": "before";
    readonly "date": string;
} | {
    readonly "type": "after";
    readonly "date": string;
} | {
    readonly "type": "between";
    readonly "from": string;
    readonly "to": string;
} | {
    readonly "type": "betweenDaysAgo";
    readonly "fromDaysAgo": number;
    readonly "toDaysAgo": number;
};
export declare const ActivityTimeframe: Schema.Union<readonly [Schema.Struct<{
    readonly type: Schema.Literal<"allTime">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"today">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"yesterday">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"inTheLast">;
    readonly quantity: Schema.Int;
    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"moreThanAgo">;
    readonly quantity: Schema.Int;
    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"onDate">;
    readonly date: Schema.String;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"before">;
    readonly date: Schema.String;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"after">;
    readonly date: Schema.String;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"between">;
    readonly from: Schema.String;
    readonly to: Schema.String;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"betweenDaysAgo">;
    readonly fromDaysAgo: Schema.Int;
    readonly toDaysAgo: Schema.Int;
}>]>;
export type IdFilterOperator = "in" | "notIn";
export declare const IdFilterOperator: Schema.Literals<readonly ["in", "notIn"]>;
export type CampaignIdFilter = {
    readonly "operator": IdFilterOperator;
    readonly "values": globalThis.ReadonlyArray<number>;
};
export declare const CampaignIdFilter: Schema.Struct<{
    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
    readonly values: Schema.$Array<Schema.Number>;
}>;
export type TagFilter = {
    readonly "operator": IdFilterOperator;
    readonly "values": globalThis.ReadonlyArray<string>;
};
export declare const TagFilter: Schema.Struct<{
    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
    readonly values: Schema.$Array<Schema.String>;
}>;
export type TextValueFilterType = "text";
export declare const TextValueFilterType: Schema.Literal<"text">;
export type TextValueOperator = "equals" | "notEquals" | "contains" | "notContains" | "startsWith" | "notStartsWith" | "endsWith" | "notEndsWith";
export declare const TextValueOperator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
export type TextValueFilter = {
    readonly "type": TextValueFilterType;
    readonly "operator": TextValueOperator;
    readonly "values": globalThis.ReadonlyArray<string>;
};
export declare const TextValueFilter: Schema.Struct<{
    readonly type: Schema.Literal<"text">;
    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
    readonly values: Schema.$Array<Schema.String>;
}>;
export type TextPresenceFilterType = "text";
export declare const TextPresenceFilterType: Schema.Literal<"text">;
export type PresenceOperator = "isSet" | "isNotSet";
export declare const PresenceOperator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
export type TextPresenceFilter = {
    readonly "type": TextPresenceFilterType;
    readonly "operator": PresenceOperator;
};
export declare const TextPresenceFilter: Schema.Struct<{
    readonly type: Schema.Literal<"text">;
    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
}>;
export type TextFilter = TextValueFilter | TextPresenceFilter;
export declare const TextFilter: Schema.Union<readonly [Schema.Struct<{
    readonly type: Schema.Literal<"text">;
    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
    readonly values: Schema.$Array<Schema.String>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"text">;
    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
}>]>;
export type SmsActivityConditionType = "smsActivity";
export declare const SmsActivityConditionType: Schema.Literal<"smsActivity">;
export type SmsActivity = "sent" | "received" | "clicked" | "unsubscribed" | "hardBounced" | "softBounced";
export declare const SmsActivity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
export type WhatsappActivityConditionType = "whatsappActivity";
export declare const WhatsappActivityConditionType: Schema.Literal<"whatsappActivity">;
export type WhatsappActivity = "sent" | "received" | "opened" | "unsubscribed" | "replied";
export declare const WhatsappActivity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
export type EventConditionType = "event";
export declare const EventConditionType: Schema.Literal<"event">;
export type EventPropertyFilter = {
    readonly "type": "text";
} | {
    readonly "type": "number";
} | {
    readonly "type": "boolean";
} | {
    readonly "type": "date";
};
export declare const EventPropertyFilter: Schema.Union<readonly [Schema.Struct<{
    readonly type: Schema.Literal<"text">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"number">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"boolean">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"date">;
}>]>;
export type PropertyFilter = {
    readonly "property": string;
    readonly "filter": EventPropertyFilter;
};
export declare const PropertyFilter: Schema.Struct<{
    readonly property: Schema.String;
    readonly filter: Schema.Union<readonly [Schema.Struct<{
        readonly type: Schema.Literal<"text">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"number">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"boolean">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"date">;
    }>]>;
}>;
export type Condition = {
    readonly "type": ContactAttributeConditionType;
    readonly "attribute": string;
    readonly "filter": Filter;
} | {
    readonly "type": "contactProperty";
} | {
    readonly "type": "listMembership";
} | {
    readonly "type": "consentGroupMembership";
} | {
    readonly "type": SubscriptionStatusConditionType;
    readonly "channel": Channel;
    readonly "status": SubscriptionStatus;
} | {
    readonly "type": EmailActivityConditionType;
    readonly "activity": EmailActivity;
    readonly "campaignType"?: CampaignType;
    readonly "performed"?: boolean;
    readonly "occurrence"?: Occurrence;
    readonly "timeframe": ActivityTimeframe;
    readonly "campaignIds"?: CampaignIdFilter;
    readonly "tags"?: TagFilter;
    readonly "linkUrl"?: TextFilter;
    readonly "includeAppleMpp"?: boolean;
} | {
    readonly "type": SmsActivityConditionType;
    readonly "activity": SmsActivity;
    readonly "performed"?: boolean;
    readonly "occurrence"?: Occurrence;
    readonly "timeframe": ActivityTimeframe;
    readonly "campaignIds"?: CampaignIdFilter;
} | {
    readonly "type": WhatsappActivityConditionType;
    readonly "activity": WhatsappActivity;
    readonly "performed"?: boolean;
    readonly "occurrence"?: Occurrence;
    readonly "timeframe": ActivityTimeframe;
    readonly "campaignIds"?: CampaignIdFilter;
} | {
    readonly "type": EventConditionType;
    readonly "eventName": string;
    readonly "source"?: string;
    readonly "performed"?: boolean;
    readonly "occurrence"?: Occurrence;
    readonly "timeframe": ActivityTimeframe;
    readonly "propertyFilters"?: globalThis.ReadonlyArray<PropertyFilter>;
};
export declare const Condition: Schema.Union<readonly [Schema.Struct<{
    readonly type: Schema.Literal<"contactAttribute">;
    readonly attribute: Schema.String;
    readonly filter: Schema.Union<readonly [Schema.Struct<{
        readonly type: Schema.Literal<"text">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"number">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"boolean">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"category">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"multipleCategory">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"date">;
    }>]>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"contactProperty">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"listMembership">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"consentGroupMembership">;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"subscriptionStatus">;
    readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
    readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"emailActivity">;
    readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
    readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
    readonly performed: Schema.optionalKey<Schema.Boolean>;
    readonly occurrence: Schema.optionalKey<Schema.Struct<{
        readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
        readonly count: Schema.Int;
    }>>;
    readonly timeframe: Schema.Union<readonly [Schema.Struct<{
        readonly type: Schema.Literal<"allTime">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"today">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"yesterday">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"inTheLast">;
        readonly quantity: Schema.Int;
        readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"moreThanAgo">;
        readonly quantity: Schema.Int;
        readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"onDate">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"before">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"after">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"between">;
        readonly from: Schema.String;
        readonly to: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"betweenDaysAgo">;
        readonly fromDaysAgo: Schema.Int;
        readonly toDaysAgo: Schema.Int;
    }>]>;
    readonly campaignIds: Schema.optionalKey<Schema.Struct<{
        readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
        readonly values: Schema.$Array<Schema.Number>;
    }>>;
    readonly tags: Schema.optionalKey<Schema.Struct<{
        readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
        readonly values: Schema.$Array<Schema.String>;
    }>>;
    readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly type: Schema.Literal<"text">;
        readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
        readonly values: Schema.$Array<Schema.String>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"text">;
        readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
    }>]>>;
    readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"smsActivity">;
    readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
    readonly performed: Schema.optionalKey<Schema.Boolean>;
    readonly occurrence: Schema.optionalKey<Schema.Struct<{
        readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
        readonly count: Schema.Int;
    }>>;
    readonly timeframe: Schema.Union<readonly [Schema.Struct<{
        readonly type: Schema.Literal<"allTime">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"today">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"yesterday">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"inTheLast">;
        readonly quantity: Schema.Int;
        readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"moreThanAgo">;
        readonly quantity: Schema.Int;
        readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"onDate">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"before">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"after">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"between">;
        readonly from: Schema.String;
        readonly to: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"betweenDaysAgo">;
        readonly fromDaysAgo: Schema.Int;
        readonly toDaysAgo: Schema.Int;
    }>]>;
    readonly campaignIds: Schema.optionalKey<Schema.Struct<{
        readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
        readonly values: Schema.$Array<Schema.Number>;
    }>>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"whatsappActivity">;
    readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
    readonly performed: Schema.optionalKey<Schema.Boolean>;
    readonly occurrence: Schema.optionalKey<Schema.Struct<{
        readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
        readonly count: Schema.Int;
    }>>;
    readonly timeframe: Schema.Union<readonly [Schema.Struct<{
        readonly type: Schema.Literal<"allTime">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"today">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"yesterday">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"inTheLast">;
        readonly quantity: Schema.Int;
        readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"moreThanAgo">;
        readonly quantity: Schema.Int;
        readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"onDate">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"before">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"after">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"between">;
        readonly from: Schema.String;
        readonly to: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"betweenDaysAgo">;
        readonly fromDaysAgo: Schema.Int;
        readonly toDaysAgo: Schema.Int;
    }>]>;
    readonly campaignIds: Schema.optionalKey<Schema.Struct<{
        readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
        readonly values: Schema.$Array<Schema.Number>;
    }>>;
}>, Schema.Struct<{
    readonly type: Schema.Literal<"event">;
    readonly eventName: Schema.String;
    readonly source: Schema.optionalKey<Schema.String>;
    readonly performed: Schema.optionalKey<Schema.Boolean>;
    readonly occurrence: Schema.optionalKey<Schema.Struct<{
        readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
        readonly count: Schema.Int;
    }>>;
    readonly timeframe: Schema.Union<readonly [Schema.Struct<{
        readonly type: Schema.Literal<"allTime">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"today">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"yesterday">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"inTheLast">;
        readonly quantity: Schema.Int;
        readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"moreThanAgo">;
        readonly quantity: Schema.Int;
        readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"onDate">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"before">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"after">;
        readonly date: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"between">;
        readonly from: Schema.String;
        readonly to: Schema.String;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"betweenDaysAgo">;
        readonly fromDaysAgo: Schema.Int;
        readonly toDaysAgo: Schema.Int;
    }>]>;
    readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly property: Schema.String;
        readonly filter: Schema.Union<readonly [Schema.Struct<{
            readonly type: Schema.Literal<"text">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"number">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"boolean">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"date">;
        }>]>;
    }>>>;
}>]>;
export type MatchAllGroup = {
    readonly "matchAll": globalThis.ReadonlyArray<Condition>;
};
export declare const MatchAllGroup: Schema.Struct<{
    readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
        readonly type: Schema.Literal<"contactAttribute">;
        readonly attribute: Schema.String;
        readonly filter: Schema.Union<readonly [Schema.Struct<{
            readonly type: Schema.Literal<"text">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"number">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"boolean">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"category">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"multipleCategory">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"date">;
        }>]>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"contactProperty">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"listMembership">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"consentGroupMembership">;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"subscriptionStatus">;
        readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
        readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"emailActivity">;
        readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
        readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
        readonly performed: Schema.optionalKey<Schema.Boolean>;
        readonly occurrence: Schema.optionalKey<Schema.Struct<{
            readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
            readonly count: Schema.Int;
        }>>;
        readonly timeframe: Schema.Union<readonly [Schema.Struct<{
            readonly type: Schema.Literal<"allTime">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"today">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"yesterday">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"inTheLast">;
            readonly quantity: Schema.Int;
            readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"moreThanAgo">;
            readonly quantity: Schema.Int;
            readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"onDate">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"before">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"after">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"between">;
            readonly from: Schema.String;
            readonly to: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"betweenDaysAgo">;
            readonly fromDaysAgo: Schema.Int;
            readonly toDaysAgo: Schema.Int;
        }>]>;
        readonly campaignIds: Schema.optionalKey<Schema.Struct<{
            readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
            readonly values: Schema.$Array<Schema.Number>;
        }>>;
        readonly tags: Schema.optionalKey<Schema.Struct<{
            readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
            readonly values: Schema.$Array<Schema.String>;
        }>>;
        readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly type: Schema.Literal<"text">;
            readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
            readonly values: Schema.$Array<Schema.String>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"text">;
            readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
        }>]>>;
        readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"smsActivity">;
        readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
        readonly performed: Schema.optionalKey<Schema.Boolean>;
        readonly occurrence: Schema.optionalKey<Schema.Struct<{
            readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
            readonly count: Schema.Int;
        }>>;
        readonly timeframe: Schema.Union<readonly [Schema.Struct<{
            readonly type: Schema.Literal<"allTime">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"today">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"yesterday">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"inTheLast">;
            readonly quantity: Schema.Int;
            readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"moreThanAgo">;
            readonly quantity: Schema.Int;
            readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"onDate">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"before">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"after">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"between">;
            readonly from: Schema.String;
            readonly to: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"betweenDaysAgo">;
            readonly fromDaysAgo: Schema.Int;
            readonly toDaysAgo: Schema.Int;
        }>]>;
        readonly campaignIds: Schema.optionalKey<Schema.Struct<{
            readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
            readonly values: Schema.$Array<Schema.Number>;
        }>>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"whatsappActivity">;
        readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
        readonly performed: Schema.optionalKey<Schema.Boolean>;
        readonly occurrence: Schema.optionalKey<Schema.Struct<{
            readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
            readonly count: Schema.Int;
        }>>;
        readonly timeframe: Schema.Union<readonly [Schema.Struct<{
            readonly type: Schema.Literal<"allTime">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"today">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"yesterday">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"inTheLast">;
            readonly quantity: Schema.Int;
            readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"moreThanAgo">;
            readonly quantity: Schema.Int;
            readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"onDate">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"before">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"after">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"between">;
            readonly from: Schema.String;
            readonly to: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"betweenDaysAgo">;
            readonly fromDaysAgo: Schema.Int;
            readonly toDaysAgo: Schema.Int;
        }>]>;
        readonly campaignIds: Schema.optionalKey<Schema.Struct<{
            readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
            readonly values: Schema.$Array<Schema.Number>;
        }>>;
    }>, Schema.Struct<{
        readonly type: Schema.Literal<"event">;
        readonly eventName: Schema.String;
        readonly source: Schema.optionalKey<Schema.String>;
        readonly performed: Schema.optionalKey<Schema.Boolean>;
        readonly occurrence: Schema.optionalKey<Schema.Struct<{
            readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
            readonly count: Schema.Int;
        }>>;
        readonly timeframe: Schema.Union<readonly [Schema.Struct<{
            readonly type: Schema.Literal<"allTime">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"today">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"yesterday">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"inTheLast">;
            readonly quantity: Schema.Int;
            readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"moreThanAgo">;
            readonly quantity: Schema.Int;
            readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"onDate">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"before">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"after">;
            readonly date: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"between">;
            readonly from: Schema.String;
            readonly to: Schema.String;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"betweenDaysAgo">;
            readonly fromDaysAgo: Schema.Int;
            readonly toDaysAgo: Schema.Int;
        }>]>;
        readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly property: Schema.String;
            readonly filter: Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"text">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"number">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"boolean">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"date">;
            }>]>;
        }>>>;
    }>]>>;
}>;
export type SegmentDefinition = {
    readonly "matchAny": globalThis.ReadonlyArray<MatchAllGroup>;
};
export declare const SegmentDefinition: Schema.Struct<{
    readonly matchAny: Schema.$Array<Schema.Struct<{
        readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
            readonly type: Schema.Literal<"contactAttribute">;
            readonly attribute: Schema.String;
            readonly filter: Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"text">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"number">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"boolean">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"category">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"multipleCategory">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"date">;
            }>]>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"contactProperty">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"listMembership">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"consentGroupMembership">;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"subscriptionStatus">;
            readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
            readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"emailActivity">;
            readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
            readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
            readonly performed: Schema.optionalKey<Schema.Boolean>;
            readonly occurrence: Schema.optionalKey<Schema.Struct<{
                readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                readonly count: Schema.Int;
            }>>;
            readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"allTime">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"today">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"yesterday">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"inTheLast">;
                readonly quantity: Schema.Int;
                readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"moreThanAgo">;
                readonly quantity: Schema.Int;
                readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"onDate">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"before">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"after">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"between">;
                readonly from: Schema.String;
                readonly to: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"betweenDaysAgo">;
                readonly fromDaysAgo: Schema.Int;
                readonly toDaysAgo: Schema.Int;
            }>]>;
            readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                readonly values: Schema.$Array<Schema.Number>;
            }>>;
            readonly tags: Schema.optionalKey<Schema.Struct<{
                readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                readonly values: Schema.$Array<Schema.String>;
            }>>;
            readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"text">;
                readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
                readonly values: Schema.$Array<Schema.String>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"text">;
                readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
            }>]>>;
            readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"smsActivity">;
            readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
            readonly performed: Schema.optionalKey<Schema.Boolean>;
            readonly occurrence: Schema.optionalKey<Schema.Struct<{
                readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                readonly count: Schema.Int;
            }>>;
            readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"allTime">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"today">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"yesterday">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"inTheLast">;
                readonly quantity: Schema.Int;
                readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"moreThanAgo">;
                readonly quantity: Schema.Int;
                readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"onDate">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"before">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"after">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"between">;
                readonly from: Schema.String;
                readonly to: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"betweenDaysAgo">;
                readonly fromDaysAgo: Schema.Int;
                readonly toDaysAgo: Schema.Int;
            }>]>;
            readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                readonly values: Schema.$Array<Schema.Number>;
            }>>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"whatsappActivity">;
            readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
            readonly performed: Schema.optionalKey<Schema.Boolean>;
            readonly occurrence: Schema.optionalKey<Schema.Struct<{
                readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                readonly count: Schema.Int;
            }>>;
            readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"allTime">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"today">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"yesterday">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"inTheLast">;
                readonly quantity: Schema.Int;
                readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"moreThanAgo">;
                readonly quantity: Schema.Int;
                readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"onDate">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"before">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"after">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"between">;
                readonly from: Schema.String;
                readonly to: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"betweenDaysAgo">;
                readonly fromDaysAgo: Schema.Int;
                readonly toDaysAgo: Schema.Int;
            }>]>;
            readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                readonly values: Schema.$Array<Schema.Number>;
            }>>;
        }>, Schema.Struct<{
            readonly type: Schema.Literal<"event">;
            readonly eventName: Schema.String;
            readonly source: Schema.optionalKey<Schema.String>;
            readonly performed: Schema.optionalKey<Schema.Boolean>;
            readonly occurrence: Schema.optionalKey<Schema.Struct<{
                readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                readonly count: Schema.Int;
            }>>;
            readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"allTime">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"today">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"yesterday">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"inTheLast">;
                readonly quantity: Schema.Int;
                readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"moreThanAgo">;
                readonly quantity: Schema.Int;
                readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"onDate">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"before">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"after">;
                readonly date: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"between">;
                readonly from: Schema.String;
                readonly to: Schema.String;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"betweenDaysAgo">;
                readonly fromDaysAgo: Schema.Int;
                readonly toDaysAgo: Schema.Int;
            }>]>;
            readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                readonly property: Schema.String;
                readonly filter: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"number">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"boolean">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"date">;
                }>]>;
            }>>>;
        }>]>>;
    }>>;
}>;
export type SegmentCreate = {
    readonly "name": SegmentName;
    readonly "segmentFolderId"?: SegmentFolderId;
    readonly "definition": SegmentDefinition;
};
export declare const SegmentCreate: Schema.Struct<{
    readonly name: Schema.String;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
    readonly definition: Schema.Struct<{
        readonly matchAny: Schema.$Array<Schema.Struct<{
            readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"contactAttribute">;
                readonly attribute: Schema.String;
                readonly filter: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"number">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"boolean">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"category">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"multipleCategory">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"date">;
                }>]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"contactProperty">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"listMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"consentGroupMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"subscriptionStatus">;
                readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
                readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"emailActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>>;
                readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
                }>]>>;
                readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"smsActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"whatsappActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"event">;
                readonly eventName: Schema.String;
                readonly source: Schema.optionalKey<Schema.String>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                    readonly property: Schema.String;
                    readonly filter: Schema.Union<readonly [Schema.Struct<{
                        readonly type: Schema.Literal<"text">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"number">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"boolean">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"date">;
                    }>]>;
                }>>>;
            }>]>>;
        }>>;
    }>;
}>;
export type SegmentCreated = {
    readonly "id": number;
};
export declare const SegmentCreated: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type CountStatus = "computed" | "inProgress" | "unavailable";
export declare const CountStatus: Schema.Literals<readonly ["computed", "inProgress", "unavailable"]>;
export type SegmentDetail = {
    readonly "id": number;
    readonly "segmentName": string;
    readonly "segmentFolderId": SegmentFolderId;
    readonly "categoryName": string;
    readonly "createdAt": string;
    readonly "updatedAt": string;
    readonly "contactCount"?: number | null;
    readonly "countStatus": CountStatus;
    readonly "countUpdatedAt"?: string | null;
    readonly "definition"?: SegmentDefinition;
};
export declare const SegmentDetail: Schema.Struct<{
    readonly id: Schema.Number;
    readonly segmentName: Schema.String;
    readonly segmentFolderId: Schema.String;
    readonly categoryName: Schema.String;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
    readonly contactCount: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly countStatus: Schema.Literals<readonly ["computed", "inProgress", "unavailable"]>;
    readonly countUpdatedAt: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly definition: Schema.optionalKey<Schema.Struct<{
        readonly matchAny: Schema.$Array<Schema.Struct<{
            readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"contactAttribute">;
                readonly attribute: Schema.String;
                readonly filter: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"number">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"boolean">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"category">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"multipleCategory">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"date">;
                }>]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"contactProperty">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"listMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"consentGroupMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"subscriptionStatus">;
                readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
                readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"emailActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>>;
                readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
                }>]>>;
                readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"smsActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"whatsappActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"event">;
                readonly eventName: Schema.String;
                readonly source: Schema.optionalKey<Schema.String>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                    readonly property: Schema.String;
                    readonly filter: Schema.Union<readonly [Schema.Struct<{
                        readonly type: Schema.Literal<"text">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"number">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"boolean">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"date">;
                    }>]>;
                }>>>;
            }>]>>;
        }>>;
    }>>;
}>;
export type SegmentReplace = {
    readonly "name": SegmentName;
    readonly "segmentFolderId"?: SegmentFolderId;
    readonly "definition": SegmentDefinition;
};
export declare const SegmentReplace: Schema.Struct<{
    readonly name: Schema.String;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
    readonly definition: Schema.Struct<{
        readonly matchAny: Schema.$Array<Schema.Struct<{
            readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"contactAttribute">;
                readonly attribute: Schema.String;
                readonly filter: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"number">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"boolean">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"category">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"multipleCategory">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"date">;
                }>]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"contactProperty">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"listMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"consentGroupMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"subscriptionStatus">;
                readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
                readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"emailActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>>;
                readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
                }>]>>;
                readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"smsActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"whatsappActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"event">;
                readonly eventName: Schema.String;
                readonly source: Schema.optionalKey<Schema.String>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                    readonly property: Schema.String;
                    readonly filter: Schema.Union<readonly [Schema.Struct<{
                        readonly type: Schema.Literal<"text">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"number">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"boolean">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"date">;
                    }>]>;
                }>>>;
            }>]>>;
        }>>;
    }>;
}>;
export type SegmentPatch = {
    readonly "name"?: SegmentName;
    readonly "segmentFolderId"?: SegmentFolderId;
};
export declare const SegmentPatch: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
}>;
export type SegmentFolder = {
    readonly "id": SegmentFolderId;
    readonly "name": string;
    readonly "isDefault": boolean;
    readonly "segmentCount": number;
};
export declare const SegmentFolder: Schema.Struct<{
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly isDefault: Schema.Boolean;
    readonly segmentCount: Schema.Number;
}>;
export type SegmentFolderList = {
    readonly "count": number;
    readonly "folders": globalThis.ReadonlyArray<SegmentFolder>;
};
export declare const SegmentFolderList: Schema.Struct<{
    readonly count: Schema.Number;
    readonly folders: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly name: Schema.String;
        readonly isDefault: Schema.Boolean;
        readonly segmentCount: Schema.Number;
    }>>;
}>;
export type SegmentsListSegmentsQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: SortOrder;
    readonly "segmentFolderId"?: string;
};
export declare const SegmentsListSegmentsQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["desc", "asc"]>>;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
}>;
export type SegmentsListSegments200 = SegmentList;
export declare const SegmentsListSegments200: Schema.Struct<{
    readonly count: Schema.Number;
    readonly segments: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly segmentName: Schema.String;
        readonly segmentFolderId: Schema.String;
        readonly categoryName: Schema.String;
        readonly createdAt: Schema.String;
        readonly updatedAt: Schema.String;
    }>>;
}>;
export type SegmentsCreateSegmentRequestJson = SegmentCreate;
export declare const SegmentsCreateSegmentRequestJson: Schema.Struct<{
    readonly name: Schema.String;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
    readonly definition: Schema.Struct<{
        readonly matchAny: Schema.$Array<Schema.Struct<{
            readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"contactAttribute">;
                readonly attribute: Schema.String;
                readonly filter: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"number">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"boolean">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"category">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"multipleCategory">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"date">;
                }>]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"contactProperty">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"listMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"consentGroupMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"subscriptionStatus">;
                readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
                readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"emailActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>>;
                readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
                }>]>>;
                readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"smsActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"whatsappActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"event">;
                readonly eventName: Schema.String;
                readonly source: Schema.optionalKey<Schema.String>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                    readonly property: Schema.String;
                    readonly filter: Schema.Union<readonly [Schema.Struct<{
                        readonly type: Schema.Literal<"text">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"number">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"boolean">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"date">;
                    }>]>;
                }>>>;
            }>]>>;
        }>>;
    }>;
}>;
export type SegmentsCreateSegment201 = SegmentCreated;
export declare const SegmentsCreateSegment201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type SegmentsGetSegmentPathParams = {
    readonly "segmentId": number;
};
export declare const SegmentsGetSegmentPathParams: Schema.Struct<{
    readonly segmentId: Schema.Number;
}>;
export type SegmentsGetSegment200 = SegmentDetail;
export declare const SegmentsGetSegment200: Schema.Struct<{
    readonly id: Schema.Number;
    readonly segmentName: Schema.String;
    readonly segmentFolderId: Schema.String;
    readonly categoryName: Schema.String;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
    readonly contactCount: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly countStatus: Schema.Literals<readonly ["computed", "inProgress", "unavailable"]>;
    readonly countUpdatedAt: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly definition: Schema.optionalKey<Schema.Struct<{
        readonly matchAny: Schema.$Array<Schema.Struct<{
            readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"contactAttribute">;
                readonly attribute: Schema.String;
                readonly filter: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"number">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"boolean">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"category">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"multipleCategory">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"date">;
                }>]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"contactProperty">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"listMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"consentGroupMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"subscriptionStatus">;
                readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
                readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"emailActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>>;
                readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
                }>]>>;
                readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"smsActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"whatsappActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"event">;
                readonly eventName: Schema.String;
                readonly source: Schema.optionalKey<Schema.String>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                    readonly property: Schema.String;
                    readonly filter: Schema.Union<readonly [Schema.Struct<{
                        readonly type: Schema.Literal<"text">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"number">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"boolean">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"date">;
                    }>]>;
                }>>>;
            }>]>>;
        }>>;
    }>>;
}>;
export type SegmentsReplaceSegmentPathParams = {
    readonly "segmentId": number;
};
export declare const SegmentsReplaceSegmentPathParams: Schema.Struct<{
    readonly segmentId: Schema.Number;
}>;
export type SegmentsReplaceSegmentRequestJson = SegmentReplace;
export declare const SegmentsReplaceSegmentRequestJson: Schema.Struct<{
    readonly name: Schema.String;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
    readonly definition: Schema.Struct<{
        readonly matchAny: Schema.$Array<Schema.Struct<{
            readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"contactAttribute">;
                readonly attribute: Schema.String;
                readonly filter: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"number">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"boolean">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"category">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"multipleCategory">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"date">;
                }>]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"contactProperty">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"listMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"consentGroupMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"subscriptionStatus">;
                readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
                readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"emailActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>>;
                readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
                }>]>>;
                readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"smsActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"whatsappActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"event">;
                readonly eventName: Schema.String;
                readonly source: Schema.optionalKey<Schema.String>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                    readonly property: Schema.String;
                    readonly filter: Schema.Union<readonly [Schema.Struct<{
                        readonly type: Schema.Literal<"text">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"number">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"boolean">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"date">;
                    }>]>;
                }>>>;
            }>]>>;
        }>>;
    }>;
}>;
export type SegmentsReplaceSegment204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SegmentsReplaceSegment204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SegmentsDeleteSegmentPathParams = {
    readonly "segmentId": number;
};
export declare const SegmentsDeleteSegmentPathParams: Schema.Struct<{
    readonly segmentId: Schema.Number;
}>;
export type SegmentsDeleteSegment204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SegmentsDeleteSegment204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SegmentsUpdateSegmentMetadataPathParams = {
    readonly "segmentId": number;
};
export declare const SegmentsUpdateSegmentMetadataPathParams: Schema.Struct<{
    readonly segmentId: Schema.Number;
}>;
export type SegmentsUpdateSegmentMetadataRequestJson = SegmentPatch;
export declare const SegmentsUpdateSegmentMetadataRequestJson: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
}>;
export type SegmentsUpdateSegmentMetadata204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SegmentsUpdateSegmentMetadata204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SegmentsListSegmentFoldersQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: SortOrder;
};
export declare const SegmentsListSegmentFoldersQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["desc", "asc"]>>;
}>;
export type SegmentsListSegmentFolders200 = SegmentFolderList;
export declare const SegmentsListSegmentFolders200: Schema.Struct<{
    readonly count: Schema.Number;
    readonly folders: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly name: Schema.String;
        readonly isDefault: Schema.Boolean;
        readonly segmentCount: Schema.Number;
    }>>;
}>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const SegmentsGroup_base: HttpApiGroup.HttpApiGroup<"segments", HttpApiEndpoint.HttpApiEndpoint<"createSegment", "POST", "/segments", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
    readonly definition: Schema.Struct<{
        readonly matchAny: Schema.$Array<Schema.Struct<{
            readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"contactAttribute">;
                readonly attribute: Schema.String;
                readonly filter: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"number">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"boolean">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"category">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"multipleCategory">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"date">;
                }>]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"contactProperty">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"listMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"consentGroupMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"subscriptionStatus">;
                readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
                readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"emailActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>>;
                readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
                }>]>>;
                readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"smsActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"whatsappActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"event">;
                readonly eventName: Schema.String;
                readonly source: Schema.optionalKey<Schema.String>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                    readonly property: Schema.String;
                    readonly filter: Schema.Union<readonly [Schema.Struct<{
                        readonly type: Schema.Literal<"text">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"number">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"boolean">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"date">;
                    }>]>;
                }>>>;
            }>]>>;
        }>>;
    }>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteSegment", "DELETE", "/segments/:segmentId", Schema.toCodecStringTree<Schema.Struct<{
    readonly segmentId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSegment", "GET", "/segments/:segmentId", Schema.toCodecStringTree<Schema.Struct<{
    readonly segmentId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
    readonly segmentName: Schema.String;
    readonly segmentFolderId: Schema.String;
    readonly categoryName: Schema.String;
    readonly createdAt: Schema.String;
    readonly updatedAt: Schema.String;
    readonly contactCount: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly countStatus: Schema.Literals<readonly ["computed", "inProgress", "unavailable"]>;
    readonly countUpdatedAt: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly definition: Schema.optionalKey<Schema.Struct<{
        readonly matchAny: Schema.$Array<Schema.Struct<{
            readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"contactAttribute">;
                readonly attribute: Schema.String;
                readonly filter: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"number">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"boolean">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"category">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"multipleCategory">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"date">;
                }>]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"contactProperty">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"listMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"consentGroupMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"subscriptionStatus">;
                readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
                readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"emailActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>>;
                readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
                }>]>>;
                readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"smsActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"whatsappActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"event">;
                readonly eventName: Schema.String;
                readonly source: Schema.optionalKey<Schema.String>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                    readonly property: Schema.String;
                    readonly filter: Schema.Union<readonly [Schema.Struct<{
                        readonly type: Schema.Literal<"text">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"number">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"boolean">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"date">;
                    }>]>;
                }>>>;
            }>]>>;
        }>>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"listSegmentFolders", "GET", "/segments/folders", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["desc", "asc"]>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.Number;
    readonly folders: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly name: Schema.String;
        readonly isDefault: Schema.Boolean;
        readonly segmentCount: Schema.Number;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"listSegments", "GET", "/segments", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.Literals<readonly ["desc", "asc"]>>;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.Number;
    readonly segments: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Number;
        readonly segmentName: Schema.String;
        readonly segmentFolderId: Schema.String;
        readonly categoryName: Schema.String;
        readonly createdAt: Schema.String;
        readonly updatedAt: Schema.String;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"replaceSegment", "PUT", "/segments/:segmentId", Schema.toCodecStringTree<Schema.Struct<{
    readonly segmentId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
    readonly definition: Schema.Struct<{
        readonly matchAny: Schema.$Array<Schema.Struct<{
            readonly matchAll: Schema.$Array<Schema.Union<readonly [Schema.Struct<{
                readonly type: Schema.Literal<"contactAttribute">;
                readonly attribute: Schema.String;
                readonly filter: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"number">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"boolean">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"category">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"multipleCategory">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"date">;
                }>]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"contactProperty">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"listMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"consentGroupMembership">;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"subscriptionStatus">;
                readonly channel: Schema.Literals<readonly ["email", "sms", "whatsapp"]>;
                readonly status: Schema.Literals<readonly ["subscribed", "unsubscribed"]>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"emailActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly campaignType: Schema.optionalKey<Schema.suspend<Schema.Codec<CampaignType, CampaignType, never, never>>>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
                readonly tags: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>>;
                readonly linkUrl: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]>;
                    readonly values: Schema.$Array<Schema.String>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"text">;
                    readonly operator: Schema.Literals<readonly ["isSet", "isNotSet"]>;
                }>]>>;
                readonly includeAppleMpp: Schema.optionalKey<Schema.Boolean>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"smsActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"whatsappActivity">;
                readonly activity: Schema.Literals<readonly ["sent", "received", "opened", "unsubscribed", "replied"]>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly campaignIds: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["in", "notIn"]>;
                    readonly values: Schema.$Array<Schema.Number>;
                }>>;
            }>, Schema.Struct<{
                readonly type: Schema.Literal<"event">;
                readonly eventName: Schema.String;
                readonly source: Schema.optionalKey<Schema.String>;
                readonly performed: Schema.optionalKey<Schema.Boolean>;
                readonly occurrence: Schema.optionalKey<Schema.Struct<{
                    readonly operator: Schema.Literals<readonly ["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]>;
                    readonly count: Schema.Int;
                }>>;
                readonly timeframe: Schema.Union<readonly [Schema.Struct<{
                    readonly type: Schema.Literal<"allTime">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"today">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"yesterday">;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"inTheLast">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"moreThanAgo">;
                    readonly quantity: Schema.Int;
                    readonly unit: Schema.Literals<readonly ["day", "week", "month"]>;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"onDate">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"before">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"after">;
                    readonly date: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"between">;
                    readonly from: Schema.String;
                    readonly to: Schema.String;
                }>, Schema.Struct<{
                    readonly type: Schema.Literal<"betweenDaysAgo">;
                    readonly fromDaysAgo: Schema.Int;
                    readonly toDaysAgo: Schema.Int;
                }>]>;
                readonly propertyFilters: Schema.optionalKey<Schema.$Array<Schema.Struct<{
                    readonly property: Schema.String;
                    readonly filter: Schema.Union<readonly [Schema.Struct<{
                        readonly type: Schema.Literal<"text">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"number">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"boolean">;
                    }>, Schema.Struct<{
                        readonly type: Schema.Literal<"date">;
                    }>]>;
                }>>>;
            }>]>>;
        }>>;
    }>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateSegmentMetadata", "PATCH", "/segments/:segmentId", Schema.toCodecStringTree<Schema.Struct<{
    readonly segmentId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly segmentFolderId: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class SegmentsGroup extends SegmentsGroup_base {
}
declare const SegmentsManagement_base: HttpApi.HttpApi<"SegmentsManagement", typeof SegmentsGroup>;
export declare class SegmentsManagement extends SegmentsManagement_base {
}
export {};
