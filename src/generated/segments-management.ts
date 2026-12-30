import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type SortOrder = "desc" | "asc"

export const SortOrder = Schema.Literals(["desc", "asc"]).annotate({ "identifier": "SortOrder" })

export type SegmentFolderId = string

export const SegmentFolderId = Schema.String.check(Schema.isPattern(new globalThis.RegExp("^[0-9a-fA-F]{24}$", "u")).annotate({ "expected": "a string matching the RegExp ^[0-9a-fA-F]{24}$", "identifier": "SegmentFolderId" }))

export type Segment = { readonly "id": number, readonly "segmentName": string, readonly "segmentFolderId": SegmentFolderId, readonly "categoryName": string, readonly "createdAt": string, readonly "updatedAt": string }

export const Segment = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "segmentName": Schema.String, "segmentFolderId": SegmentFolderId, "categoryName": Schema.String, "createdAt": Schema.String.annotate({ "format": "date-time" }), "updatedAt": Schema.String.annotate({ "format": "date-time" }) }).annotate({ "identifier": "Segment" })

export type SegmentList = { readonly "count": number, readonly "segments": globalThis.ReadonlyArray<Segment> }

export const SegmentList = Schema.Struct({ "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "segments": Schema.Array(Segment) }).annotate({ "identifier": "SegmentList" })

export type SegmentName = string

export const SegmentName = Schema.String.check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" })).check(Schema.isMaxCodePoints(50).annotate({ "expected": "a string with at most 50 code points", "identifier": "SegmentName" }))

export type ContactAttributeConditionType = "contactAttribute"

export const ContactAttributeConditionType = Schema.Literal("contactAttribute").annotate({ "identifier": "ContactAttributeConditionType" })

export type Filter = { readonly "type": "text" } | { readonly "type": "number" } | { readonly "type": "boolean" } | { readonly "type": "category" } | { readonly "type": "multipleCategory" } | { readonly "type": "date" }

export const Filter = Schema.Union([Schema.Struct({ "type": Schema.Literal("text") }), Schema.Struct({ "type": Schema.Literal("number") }), Schema.Struct({ "type": Schema.Literal("boolean") }), Schema.Struct({ "type": Schema.Literal("category") }), Schema.Struct({ "type": Schema.Literal("multipleCategory") }), Schema.Struct({ "type": Schema.Literal("date") })], { mode: "oneOf" }).annotate({ "identifier": "Filter" })

export type SubscriptionStatusConditionType = "subscriptionStatus"

export const SubscriptionStatusConditionType = Schema.Literal("subscriptionStatus").annotate({ "identifier": "SubscriptionStatusConditionType" })

export type Channel = "email" | "sms" | "whatsapp"

export const Channel = Schema.Literals(["email", "sms", "whatsapp"]).annotate({ "identifier": "Channel" })

export type SubscriptionStatus = "subscribed" | "unsubscribed"

export const SubscriptionStatus = Schema.Literals(["subscribed", "unsubscribed"]).annotate({ "identifier": "SubscriptionStatus" })

export type EmailActivityConditionType = "emailActivity"

export const EmailActivityConditionType = Schema.Literal("emailActivity").annotate({ "identifier": "EmailActivityConditionType" })

export type EmailActivity = "sent" | "received" | "opened" | "clicked" | "unsubscribed" | "hardBounced" | "softBounced"

export const EmailActivity = Schema.Literals(["sent", "received", "opened", "clicked", "unsubscribed", "hardBounced", "softBounced"]).annotate({ "identifier": "EmailActivity" })

export type CampaignType = "any" | "marketing" | "transactional"

export const CampaignType = Schema.Literals(["any", "marketing", "transactional"]).annotate({ "identifier": "CampaignType" })

export type OccurrenceOperator = "atLeast" | "moreThan" | "equals" | "atMost" | "lessThan" | "notEquals"

export const OccurrenceOperator = Schema.Literals(["atLeast", "moreThan", "equals", "atMost", "lessThan", "notEquals"]).annotate({ "identifier": "OccurrenceOperator" })

export type Occurrence = { readonly "operator": OccurrenceOperator, readonly "count": number }

export const Occurrence = Schema.Struct({ "operator": OccurrenceOperator, "count": Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(9999).annotate({ "expected": "a value less than or equal to 9999" })) }).annotate({ "identifier": "Occurrence" })

export type AllTimeTimeframeType = "allTime"

export const AllTimeTimeframeType = Schema.Literal("allTime").annotate({ "identifier": "AllTimeTimeframeType" })

export type TodayTimeframeType = "today"

export const TodayTimeframeType = Schema.Literal("today").annotate({ "identifier": "TodayTimeframeType" })

export type YesterdayTimeframeType = "yesterday"

export const YesterdayTimeframeType = Schema.Literal("yesterday").annotate({ "identifier": "YesterdayTimeframeType" })

export type InTheLastTimeframeType = "inTheLast"

export const InTheLastTimeframeType = Schema.Literal("inTheLast").annotate({ "identifier": "InTheLastTimeframeType" })

export type Quantity = number

export const Quantity = Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(9999).annotate({ "expected": "a value less than or equal to 9999", "identifier": "Quantity" }))

export type TimeUnit = "day" | "week" | "month"

export const TimeUnit = Schema.Literals(["day", "week", "month"]).annotate({ "identifier": "TimeUnit" })

export type MoreThanAgoTimeframeType = "moreThanAgo"

export const MoreThanAgoTimeframeType = Schema.Literal("moreThanAgo").annotate({ "identifier": "MoreThanAgoTimeframeType" })

export type OnDateTimeframeType = "onDate"

export const OnDateTimeframeType = Schema.Literal("onDate").annotate({ "identifier": "OnDateTimeframeType" })

export type ActivityTimeframe = { readonly "type": AllTimeTimeframeType } | { readonly "type": TodayTimeframeType } | { readonly "type": YesterdayTimeframeType } | { readonly "type": InTheLastTimeframeType, readonly "quantity": Quantity, readonly "unit": TimeUnit } | { readonly "type": MoreThanAgoTimeframeType, readonly "quantity": Quantity, readonly "unit": TimeUnit } | { readonly "type": OnDateTimeframeType, readonly "date": string } | { readonly "type": "before", readonly "date": string } | { readonly "type": "after", readonly "date": string } | { readonly "type": "between", readonly "from": string, readonly "to": string } | { readonly "type": "betweenDaysAgo", readonly "fromDaysAgo": number, readonly "toDaysAgo": number }

export const ActivityTimeframe = Schema.Union([Schema.Struct({ "type": AllTimeTimeframeType }), Schema.Struct({ "type": TodayTimeframeType }), Schema.Struct({ "type": YesterdayTimeframeType }), Schema.Struct({ "type": InTheLastTimeframeType, "quantity": Quantity, "unit": TimeUnit }), Schema.Struct({ "type": MoreThanAgoTimeframeType, "quantity": Quantity, "unit": TimeUnit }), Schema.Struct({ "type": OnDateTimeframeType, "date": Schema.String.annotate({ "format": "date" }) }), Schema.Struct({ "type": Schema.Literal("before"), "date": Schema.String.annotate({ "format": "date" }) }), Schema.Struct({ "type": Schema.Literal("after"), "date": Schema.String.annotate({ "format": "date" }) }), Schema.Struct({ "type": Schema.Literal("between"), "from": Schema.String.annotate({ "format": "date" }), "to": Schema.String.annotate({ "format": "date" }) }), Schema.Struct({ "type": Schema.Literal("betweenDaysAgo"), "fromDaysAgo": Schema.Int.check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(9999).annotate({ "expected": "a value less than or equal to 9999" })), "toDaysAgo": Schema.Int.check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(9998).annotate({ "expected": "a value less than or equal to 9998" })) })], { mode: "oneOf" }).annotate({ "identifier": "ActivityTimeframe" })

export type IdFilterOperator = "in" | "notIn"

export const IdFilterOperator = Schema.Literals(["in", "notIn"]).annotate({ "identifier": "IdFilterOperator" })

export type CampaignIdFilter = { readonly "operator": IdFilterOperator, readonly "values": globalThis.ReadonlyArray<number> }

export const CampaignIdFilter = Schema.Struct({ "operator": IdFilterOperator, "values": Schema.Array(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))) }).annotate({ "identifier": "CampaignIdFilter" })

export type TagFilter = { readonly "operator": IdFilterOperator, readonly "values": globalThis.ReadonlyArray<string> }

export const TagFilter = Schema.Struct({ "operator": IdFilterOperator, "values": Schema.Array(Schema.String.check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" }))) }).annotate({ "identifier": "TagFilter" })

export type TextValueFilterType = "text"

export const TextValueFilterType = Schema.Literal("text").annotate({ "identifier": "TextValueFilterType" })

export type TextValueOperator = "equals" | "notEquals" | "contains" | "notContains" | "startsWith" | "notStartsWith" | "endsWith" | "notEndsWith"

export const TextValueOperator = Schema.Literals(["equals", "notEquals", "contains", "notContains", "startsWith", "notStartsWith", "endsWith", "notEndsWith"]).annotate({ "identifier": "TextValueOperator" })

export type TextValueFilter = { readonly "type": TextValueFilterType, readonly "operator": TextValueOperator, readonly "values": globalThis.ReadonlyArray<string> }

export const TextValueFilter = Schema.Struct({ "type": TextValueFilterType, "operator": TextValueOperator, "values": Schema.Array(Schema.String.check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" }))) }).annotate({ "identifier": "TextValueFilter" })

export type TextPresenceFilterType = "text"

export const TextPresenceFilterType = Schema.Literal("text").annotate({ "identifier": "TextPresenceFilterType" })

export type PresenceOperator = "isSet" | "isNotSet"

export const PresenceOperator = Schema.Literals(["isSet", "isNotSet"]).annotate({ "identifier": "PresenceOperator" })

export type TextPresenceFilter = { readonly "type": TextPresenceFilterType, readonly "operator": PresenceOperator }

export const TextPresenceFilter = Schema.Struct({ "type": TextPresenceFilterType, "operator": PresenceOperator }).annotate({ "identifier": "TextPresenceFilter" })

export type TextFilter = TextValueFilter | TextPresenceFilter

export const TextFilter = Schema.Union([TextValueFilter, TextPresenceFilter], { mode: "oneOf" }).annotate({ "identifier": "TextFilter" })

export type SmsActivityConditionType = "smsActivity"

export const SmsActivityConditionType = Schema.Literal("smsActivity").annotate({ "identifier": "SmsActivityConditionType" })

export type SmsActivity = "sent" | "received" | "clicked" | "unsubscribed" | "hardBounced" | "softBounced"

export const SmsActivity = Schema.Literals(["sent", "received", "clicked", "unsubscribed", "hardBounced", "softBounced"]).annotate({ "identifier": "SmsActivity" })

export type WhatsappActivityConditionType = "whatsappActivity"

export const WhatsappActivityConditionType = Schema.Literal("whatsappActivity").annotate({ "identifier": "WhatsappActivityConditionType" })

export type WhatsappActivity = "sent" | "received" | "opened" | "unsubscribed" | "replied"

export const WhatsappActivity = Schema.Literals(["sent", "received", "opened", "unsubscribed", "replied"]).annotate({ "identifier": "WhatsappActivity" })

export type EventConditionType = "event"

export const EventConditionType = Schema.Literal("event").annotate({ "identifier": "EventConditionType" })

export type EventPropertyFilter = { readonly "type": "text" } | { readonly "type": "number" } | { readonly "type": "boolean" } | { readonly "type": "date" }

export const EventPropertyFilter = Schema.Union([Schema.Struct({ "type": Schema.Literal("text") }), Schema.Struct({ "type": Schema.Literal("number") }), Schema.Struct({ "type": Schema.Literal("boolean") }), Schema.Struct({ "type": Schema.Literal("date") })], { mode: "oneOf" }).annotate({ "identifier": "EventPropertyFilter" })

export type PropertyFilter = { readonly "property": string, readonly "filter": EventPropertyFilter }

export const PropertyFilter = Schema.Struct({ "property": Schema.String.check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" })), "filter": EventPropertyFilter }).annotate({ "identifier": "PropertyFilter" })

export type Condition = { readonly "type": ContactAttributeConditionType, readonly "attribute": string, readonly "filter": Filter } | { readonly "type": "contactProperty" } | { readonly "type": "listMembership" } | { readonly "type": "consentGroupMembership" } | { readonly "type": SubscriptionStatusConditionType, readonly "channel": Channel, readonly "status": SubscriptionStatus } | { readonly "type": EmailActivityConditionType, readonly "activity": EmailActivity, readonly "campaignType"?: CampaignType, readonly "performed"?: boolean, readonly "occurrence"?: Occurrence, readonly "timeframe": ActivityTimeframe, readonly "campaignIds"?: CampaignIdFilter, readonly "tags"?: TagFilter, readonly "linkUrl"?: TextFilter, readonly "includeAppleMpp"?: boolean } | { readonly "type": SmsActivityConditionType, readonly "activity": SmsActivity, readonly "performed"?: boolean, readonly "occurrence"?: Occurrence, readonly "timeframe": ActivityTimeframe, readonly "campaignIds"?: CampaignIdFilter } | { readonly "type": WhatsappActivityConditionType, readonly "activity": WhatsappActivity, readonly "performed"?: boolean, readonly "occurrence"?: Occurrence, readonly "timeframe": ActivityTimeframe, readonly "campaignIds"?: CampaignIdFilter } | { readonly "type": EventConditionType, readonly "eventName": string, readonly "source"?: string, readonly "performed"?: boolean, readonly "occurrence"?: Occurrence, readonly "timeframe": ActivityTimeframe, readonly "propertyFilters"?: globalThis.ReadonlyArray<PropertyFilter> }

export const Condition = Schema.Union([Schema.Struct({ "type": ContactAttributeConditionType, "attribute": Schema.String.check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" })), "filter": Filter }), Schema.Struct({ "type": Schema.Literal("contactProperty") }), Schema.Struct({ "type": Schema.Literal("listMembership") }), Schema.Struct({ "type": Schema.Literal("consentGroupMembership") }), Schema.Struct({ "type": SubscriptionStatusConditionType, "channel": Channel, "status": SubscriptionStatus }), Schema.Struct({ "type": EmailActivityConditionType, "activity": EmailActivity, "campaignType": Schema.optionalKey(Schema.suspend((): Schema.Codec<CampaignType> => CampaignType).annotate({ "default": "any" })), "performed": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })), "occurrence": Schema.optionalKey(Occurrence), "timeframe": ActivityTimeframe, "campaignIds": Schema.optionalKey(CampaignIdFilter), "tags": Schema.optionalKey(TagFilter), "linkUrl": Schema.optionalKey(TextFilter), "includeAppleMpp": Schema.optionalKey(Schema.Boolean) }), Schema.Struct({ "type": SmsActivityConditionType, "activity": SmsActivity, "performed": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })), "occurrence": Schema.optionalKey(Occurrence), "timeframe": ActivityTimeframe, "campaignIds": Schema.optionalKey(CampaignIdFilter) }), Schema.Struct({ "type": WhatsappActivityConditionType, "activity": WhatsappActivity, "performed": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })), "occurrence": Schema.optionalKey(Occurrence), "timeframe": ActivityTimeframe, "campaignIds": Schema.optionalKey(CampaignIdFilter) }), Schema.Struct({ "type": EventConditionType, "eventName": Schema.String.check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" })), "source": Schema.optionalKey(Schema.String), "performed": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })), "occurrence": Schema.optionalKey(Occurrence), "timeframe": ActivityTimeframe, "propertyFilters": Schema.optionalKey(Schema.Array(PropertyFilter)) })], { mode: "oneOf" }).annotate({ "identifier": "Condition" })

export type MatchAllGroup = { readonly "matchAll": globalThis.ReadonlyArray<Condition> }

export const MatchAllGroup = Schema.Struct({ "matchAll": Schema.Array(Condition) }).annotate({ "identifier": "MatchAllGroup" })

export type SegmentDefinition = { readonly "matchAny": globalThis.ReadonlyArray<MatchAllGroup> }

export const SegmentDefinition = Schema.Struct({ "matchAny": Schema.Array(MatchAllGroup) }).annotate({ "identifier": "SegmentDefinition" })

export type SegmentCreate = { readonly "name": SegmentName, readonly "segmentFolderId"?: SegmentFolderId, readonly "definition": SegmentDefinition }

export const SegmentCreate = Schema.Struct({ "name": SegmentName, "segmentFolderId": Schema.optionalKey(SegmentFolderId), "definition": SegmentDefinition }).annotate({ "identifier": "SegmentCreate" })

export type SegmentCreated = { readonly "id": number }

export const SegmentCreated = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "SegmentCreated" })

export type CountStatus = "computed" | "inProgress" | "unavailable"

export const CountStatus = Schema.Literals(["computed", "inProgress", "unavailable"]).annotate({ "identifier": "CountStatus" })

export type SegmentDetail = { readonly "id": number, readonly "segmentName": string, readonly "segmentFolderId": SegmentFolderId, readonly "categoryName": string, readonly "createdAt": string, readonly "updatedAt": string, readonly "contactCount"?: number | null, readonly "countStatus": CountStatus, readonly "countUpdatedAt"?: string | null, readonly "definition"?: SegmentDefinition }

export const SegmentDetail = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "segmentName": Schema.String, "segmentFolderId": SegmentFolderId, "categoryName": Schema.String, "createdAt": Schema.String.annotate({ "format": "date-time" }), "updatedAt": Schema.String.annotate({ "format": "date-time" }), "contactCount": Schema.optionalKey(Schema.Union([Schema.Int, Schema.Null]).annotate({ "format": "int64" })), "countStatus": CountStatus, "countUpdatedAt": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null]).annotate({ "format": "date-time" })), "definition": Schema.optionalKey(SegmentDefinition) }).annotate({ "identifier": "SegmentDetail" })

export type SegmentReplace = { readonly "name": SegmentName, readonly "segmentFolderId"?: SegmentFolderId, readonly "definition": SegmentDefinition }

export const SegmentReplace = Schema.Struct({ "name": SegmentName, "segmentFolderId": Schema.optionalKey(SegmentFolderId), "definition": SegmentDefinition }).annotate({ "identifier": "SegmentReplace" })

export type SegmentPatch = { readonly "name"?: SegmentName, readonly "segmentFolderId"?: SegmentFolderId }

export const SegmentPatch = Schema.Struct({ "name": Schema.optionalKey(SegmentName), "segmentFolderId": Schema.optionalKey(SegmentFolderId) }).annotate({ "identifier": "SegmentPatch" })

export type SegmentFolder = { readonly "id": SegmentFolderId, readonly "name": string, readonly "isDefault": boolean, readonly "segmentCount": number }

export const SegmentFolder = Schema.Struct({ "id": SegmentFolderId, "name": Schema.String, "isDefault": Schema.Boolean, "segmentCount": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })) }).annotate({ "identifier": "SegmentFolder" })

export type SegmentFolderList = { readonly "count": number, readonly "folders": globalThis.ReadonlyArray<SegmentFolder> }

export const SegmentFolderList = Schema.Struct({ "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "folders": Schema.Array(SegmentFolder) }).annotate({ "identifier": "SegmentFolderList" })

export type SegmentsListSegmentsQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: SortOrder, readonly "segmentFolderId"?: string }

export const SegmentsListSegmentsQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(50).annotate({ "expected": "a value less than or equal to 50" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "sort": Schema.optionalKey(SortOrder), "segmentFolderId": Schema.optionalKey(Schema.String.check(Schema.isPattern(new globalThis.RegExp("^[0-9a-fA-F]{24}$", "u")).annotate({ "expected": "a string matching the RegExp ^[0-9a-fA-F]{24}$" }))) })

export type SegmentsListSegments200 = SegmentList

export const SegmentsListSegments200 = SegmentList

export type SegmentsCreateSegmentRequestJson = SegmentCreate

export const SegmentsCreateSegmentRequestJson = SegmentCreate

export type SegmentsCreateSegment201 = SegmentCreated

export const SegmentsCreateSegment201 = SegmentCreated

export type SegmentsGetSegmentPathParams = { readonly "segmentId": number }

export const SegmentsGetSegmentPathParams = Schema.Struct({ "segmentId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })) })

export type SegmentsGetSegment200 = SegmentDetail

export const SegmentsGetSegment200 = SegmentDetail

export type SegmentsReplaceSegmentPathParams = { readonly "segmentId": number }

export const SegmentsReplaceSegmentPathParams = Schema.Struct({ "segmentId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })) })

export type SegmentsReplaceSegmentRequestJson = SegmentReplace

export const SegmentsReplaceSegmentRequestJson = SegmentReplace

export type SegmentsReplaceSegment204 = { readonly [x: string]: Schema.Json }

export const SegmentsReplaceSegment204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SegmentsDeleteSegmentPathParams = { readonly "segmentId": number }

export const SegmentsDeleteSegmentPathParams = Schema.Struct({ "segmentId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })) })

export type SegmentsDeleteSegment204 = { readonly [x: string]: Schema.Json }

export const SegmentsDeleteSegment204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SegmentsUpdateSegmentMetadataPathParams = { readonly "segmentId": number }

export const SegmentsUpdateSegmentMetadataPathParams = Schema.Struct({ "segmentId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })) })

export type SegmentsUpdateSegmentMetadataRequestJson = SegmentPatch

export const SegmentsUpdateSegmentMetadataRequestJson = SegmentPatch

export type SegmentsUpdateSegmentMetadata204 = { readonly [x: string]: Schema.Json }

export const SegmentsUpdateSegmentMetadata204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type SegmentsListSegmentFoldersQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: SortOrder }

export const SegmentsListSegmentFoldersQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 10 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(50).annotate({ "expected": "a value less than or equal to 50" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0 }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "sort": Schema.optionalKey(SortOrder) })

export type SegmentsListSegmentFolders200 = SegmentFolderList

export const SegmentsListSegmentFolders200 = SegmentFolderList

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class SegmentsGroup extends HttpApiGroup.make("segments")
  .add(HttpApiEndpoint.get("listSegments", "/segments", { query: SegmentsListSegmentsQuery, success: SegmentsListSegments200 })
      .annotate(OpenApi.Identifier, "segments.listSegments")
      .annotate(OpenApi.Summary, "Get all segments"), 
    HttpApiEndpoint.post("createSegment", "/segments", { payload: SegmentsCreateSegmentRequestJson, success: SegmentsCreateSegment201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "segments.createSegment")
      .annotate(OpenApi.Summary, "Create a segment"), 
    HttpApiEndpoint.get("getSegment", "/segments/:segmentId", { params: SegmentsGetSegmentPathParams, success: SegmentsGetSegment200 })
      .annotate(OpenApi.Identifier, "segments.getSegment")
      .annotate(OpenApi.Summary, "Get segment details"), 
    HttpApiEndpoint.put("replaceSegment", "/segments/:segmentId", { params: SegmentsReplaceSegmentPathParams, payload: SegmentsReplaceSegmentRequestJson, success: SegmentsReplaceSegment204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "segments.replaceSegment")
      .annotate(OpenApi.Summary, "Replace a segment"), 
    HttpApiEndpoint.delete("deleteSegment", "/segments/:segmentId", { params: SegmentsDeleteSegmentPathParams, success: SegmentsDeleteSegment204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "segments.deleteSegment")
      .annotate(OpenApi.Summary, "Delete a segment"), 
    HttpApiEndpoint.patch("updateSegmentMetadata", "/segments/:segmentId", { params: SegmentsUpdateSegmentMetadataPathParams, payload: SegmentsUpdateSegmentMetadataRequestJson, success: SegmentsUpdateSegmentMetadata204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "segments.updateSegmentMetadata")
      .annotate(OpenApi.Summary, "Update segment name or folder"), 
    HttpApiEndpoint.get("listSegmentFolders", "/segments/folders", { query: SegmentsListSegmentFoldersQuery, success: SegmentsListSegmentFolders200 })
      .annotate(OpenApi.Identifier, "segments.listSegmentFolders")
      .annotate(OpenApi.Summary, "Get all segment folders")) {}

export class SegmentsManagement extends HttpApi.make("SegmentsManagement")
  .annotate(OpenApi.Title, "Segments Management")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(SegmentsGroup) {}
