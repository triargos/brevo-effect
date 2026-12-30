import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type AutomationWorkflowsGetParametersStatus = "active" | "pause" | "inactive";
export declare const AutomationWorkflowsGetParametersStatus: Schema.Literals<readonly ["active", "pause", "inactive"]>;
export type AutomationWorkflowsGetResponsesContentApplicationJsonSchemaWorkflowsItems = {
    readonly "id"?: number;
    readonly "name"?: string;
    readonly "status"?: string;
};
export declare const AutomationWorkflowsGetResponsesContentApplicationJsonSchemaWorkflowsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.String>;
}>;
export type Automation_listWorkflows_Response_200 = {
    readonly "total_workflows_count"?: number;
    readonly "workflows"?: globalThis.ReadonlyArray<AutomationWorkflowsGetResponsesContentApplicationJsonSchemaWorkflowsItems>;
};
export declare const Automation_listWorkflows_Response_200: Schema.Struct<{
    readonly total_workflows_count: Schema.optionalKey<Schema.Number>;
    readonly workflows: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly status: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type AutomationWorkflowsWorkflowIdGetParametersFormat = "request";
export declare const AutomationWorkflowsWorkflowIdGetParametersFormat: Schema.Literal<"request">;
export type AutomationWorkflowDefinitionStatus = "active" | "pause" | "inactive";
export declare const AutomationWorkflowDefinitionStatus: Schema.Literals<readonly ["active", "pause", "inactive"]>;
export type AutomationWorkflowDefinitionTriggersItemsReentry = {
    readonly "allowed"?: boolean;
    readonly "delay"?: string;
};
export declare const AutomationWorkflowDefinitionTriggersItemsReentry: Schema.Struct<{
    readonly allowed: Schema.optionalKey<Schema.Boolean>;
    readonly delay: Schema.optionalKey<Schema.String>;
}>;
export type AutomationWorkflowDefinitionTriggersItems = {
    readonly "id"?: number;
    readonly "type"?: string;
    readonly "source"?: string;
    readonly "reentry"?: AutomationWorkflowDefinitionTriggersItemsReentry;
    readonly "event_name"?: string;
    readonly "lists"?: globalThis.ReadonlyArray<{
        readonly [x: string]: Schema.Json;
    }>;
    readonly "segment"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "schedule"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "attribute"?: string;
    readonly "when"?: string;
    readonly "offset"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "incomplete"?: boolean;
};
export declare const AutomationWorkflowDefinitionTriggersItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Int>;
    readonly type: Schema.optionalKey<Schema.String>;
    readonly source: Schema.optionalKey<Schema.String>;
    readonly reentry: Schema.optionalKey<Schema.Struct<{
        readonly allowed: Schema.optionalKey<Schema.Boolean>;
        readonly delay: Schema.optionalKey<Schema.String>;
    }>>;
    readonly event_name: Schema.optionalKey<Schema.String>;
    readonly lists: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
    readonly segment: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly schedule: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly attribute: Schema.optionalKey<Schema.String>;
    readonly when: Schema.optionalKey<Schema.String>;
    readonly offset: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly incomplete: Schema.optionalKey<Schema.Boolean>;
}>;
export type AutomationWorkflowDefinitionStepsItems = {
    readonly "id": number;
    readonly "type": string;
    readonly "next": number | null;
};
export declare const AutomationWorkflowDefinitionStepsItems: Schema.Struct<{
    readonly id: Schema.Int;
    readonly type: Schema.String;
    readonly next: Schema.Union<readonly [Schema.Int, Schema.Null]>;
}>;
export type AutomationWorkflowDefinition = {
    readonly "id": number;
    readonly "name": string;
    readonly "description"?: string;
    readonly "version": string;
    readonly "status": AutomationWorkflowDefinitionStatus;
    readonly "editor"?: string;
    readonly "editor_url"?: string;
    readonly "triggers": globalThis.ReadonlyArray<AutomationWorkflowDefinitionTriggersItems>;
    readonly "steps": globalThis.ReadonlyArray<AutomationWorkflowDefinitionStepsItems>;
};
export declare const AutomationWorkflowDefinition: Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly version: Schema.String;
    readonly status: Schema.Literals<readonly ["active", "pause", "inactive"]>;
    readonly editor: Schema.optionalKey<Schema.String>;
    readonly editor_url: Schema.optionalKey<Schema.String>;
    readonly triggers: Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly source: Schema.optionalKey<Schema.String>;
        readonly reentry: Schema.optionalKey<Schema.Struct<{
            readonly allowed: Schema.optionalKey<Schema.Boolean>;
            readonly delay: Schema.optionalKey<Schema.String>;
        }>>;
        readonly event_name: Schema.optionalKey<Schema.String>;
        readonly lists: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
        readonly segment: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly schedule: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly attribute: Schema.optionalKey<Schema.String>;
        readonly when: Schema.optionalKey<Schema.String>;
        readonly offset: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly incomplete: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly steps: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Int;
        readonly type: Schema.String;
        readonly next: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    }>>;
}>;
export type AutomationWorkflowEditableTemplates = {
    readonly "template_id"?: number;
    readonly "name"?: string;
    readonly "subject"?: string;
    readonly "source_template_id"?: number;
};
export declare const AutomationWorkflowEditableTemplates: Schema.Struct<{
    readonly template_id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly source_template_id: Schema.optionalKey<Schema.Int>;
}>;
export type AutomationWorkflowEditableUnsupportedItems = {
    readonly "kind"?: string;
    readonly "id"?: number;
    readonly "type"?: string;
    readonly "reason"?: string;
};
export declare const AutomationWorkflowEditableUnsupportedItems: Schema.Struct<{
    readonly kind: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Int>;
    readonly type: Schema.optionalKey<Schema.String>;
    readonly reason: Schema.optionalKey<Schema.String>;
}>;
export type AutomationWorkflowEditablePreservedConditionsItemsKind = "exit" | "reset";
export declare const AutomationWorkflowEditablePreservedConditionsItemsKind: Schema.Literals<readonly ["exit", "reset"]>;
export type AutomationWorkflowEditablePreservedConditionsItems = {
    readonly "kind"?: AutomationWorkflowEditablePreservedConditionsItemsKind;
    readonly "id"?: number;
    readonly "type"?: string;
};
export declare const AutomationWorkflowEditablePreservedConditionsItems: Schema.Struct<{
    readonly kind: Schema.optionalKey<Schema.Literals<readonly ["exit", "reset"]>>;
    readonly id: Schema.optionalKey<Schema.Int>;
    readonly type: Schema.optionalKey<Schema.String>;
}>;
export type AutomationWorkflowEditablePreservedSettingsItems = {
    readonly "path"?: string;
    readonly "id"?: number;
    readonly "fields"?: globalThis.ReadonlyArray<string>;
};
export declare const AutomationWorkflowEditablePreservedSettingsItems: Schema.Struct<{
    readonly path: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Int>;
    readonly fields: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type AutomationWorkflowEditablePreserved = {
    readonly "conditions"?: globalThis.ReadonlyArray<AutomationWorkflowEditablePreservedConditionsItems>;
    readonly "settings"?: globalThis.ReadonlyArray<AutomationWorkflowEditablePreservedSettingsItems>;
};
export declare const AutomationWorkflowEditablePreserved: Schema.Struct<{
    readonly conditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.Literals<readonly ["exit", "reset"]>>;
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly settings: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly path: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly fields: Schema.optionalKey<Schema.$Array<Schema.String>>;
    }>>>;
}>;
export type AutomationWorkflowEditable = {
    readonly "version": string;
    readonly "request": {
        readonly [x: string]: Schema.Json;
    };
    readonly "templates": {
        readonly [x: string]: AutomationWorkflowEditableTemplates;
    };
    readonly "unsupported": globalThis.ReadonlyArray<AutomationWorkflowEditableUnsupportedItems>;
    readonly "preserved": AutomationWorkflowEditablePreserved;
};
export declare const AutomationWorkflowEditable: Schema.Struct<{
    readonly version: Schema.String;
    readonly request: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly templates: Schema.$Record<Schema.String, Schema.Struct<{
        readonly template_id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly source_template_id: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly unsupported: Schema.$Array<Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly reason: Schema.optionalKey<Schema.String>;
    }>>;
    readonly preserved: Schema.Struct<{
        readonly conditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["exit", "reset"]>>;
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly type: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly settings: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly path: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly fields: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>>>;
    }>;
}>;
export type Automation_getWorkflow_Response_200 = AutomationWorkflowDefinition | AutomationWorkflowEditable;
export declare const Automation_getWorkflow_Response_200: Schema.Union<readonly [Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly version: Schema.String;
    readonly status: Schema.Literals<readonly ["active", "pause", "inactive"]>;
    readonly editor: Schema.optionalKey<Schema.String>;
    readonly editor_url: Schema.optionalKey<Schema.String>;
    readonly triggers: Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly source: Schema.optionalKey<Schema.String>;
        readonly reentry: Schema.optionalKey<Schema.Struct<{
            readonly allowed: Schema.optionalKey<Schema.Boolean>;
            readonly delay: Schema.optionalKey<Schema.String>;
        }>>;
        readonly event_name: Schema.optionalKey<Schema.String>;
        readonly lists: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
        readonly segment: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly schedule: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly attribute: Schema.optionalKey<Schema.String>;
        readonly when: Schema.optionalKey<Schema.String>;
        readonly offset: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly incomplete: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly steps: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Int;
        readonly type: Schema.String;
        readonly next: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    }>>;
}>, Schema.Struct<{
    readonly version: Schema.String;
    readonly request: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly templates: Schema.$Record<Schema.String, Schema.Struct<{
        readonly template_id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly source_template_id: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly unsupported: Schema.$Array<Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly reason: Schema.optionalKey<Schema.String>;
    }>>;
    readonly preserved: Schema.Struct<{
        readonly conditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["exit", "reset"]>>;
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly type: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly settings: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly path: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly fields: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>>>;
    }>;
}>]>;
export type AutomationWorkflowsWorkflowIdMetricsGetParametersDateRange = "last_7_days" | "last_30_days" | "last_90_days";
export declare const AutomationWorkflowsWorkflowIdMetricsGetParametersDateRange: Schema.Literals<readonly ["last_7_days", "last_30_days", "last_90_days"]>;
export type AutomationWorkflowsWorkflowIdMetricsGetParametersInclude = "steps";
export declare const AutomationWorkflowsWorkflowIdMetricsGetParametersInclude: Schema.Literal<"steps">;
export type AutomationWorkflowMetricsStatus = "active" | "pause" | "inactive";
export declare const AutomationWorkflowMetricsStatus: Schema.Literals<readonly ["active", "pause", "inactive"]>;
export type AutomationWorkflowMetricsDateRange = {
    readonly "period"?: string;
    readonly "from"?: string;
    readonly "to"?: string;
};
export declare const AutomationWorkflowMetricsDateRange: Schema.Struct<{
    readonly period: Schema.optionalKey<Schema.String>;
    readonly from: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.String>;
}>;
export type AutomationWorkflowMetricsThroughputActiveNow = {
    readonly "count"?: number;
    readonly "as_of"?: string;
};
export declare const AutomationWorkflowMetricsThroughputActiveNow: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly as_of: Schema.optionalKey<Schema.String>;
}>;
export type AutomationWorkflowMetricsThroughputEntryBreakdown = {
    readonly "through_displayed_triggers"?: number;
    readonly "through_deleted_triggers"?: number;
};
export declare const AutomationWorkflowMetricsThroughputEntryBreakdown: Schema.Struct<{
    readonly through_displayed_triggers: Schema.optionalKey<Schema.Int>;
    readonly through_deleted_triggers: Schema.optionalKey<Schema.Int>;
}>;
export type AutomationWorkflowMetricsThroughput = {
    readonly "started"?: number;
    readonly "finished"?: number;
    readonly "suspended"?: number;
    readonly "active_now"?: AutomationWorkflowMetricsThroughputActiveNow;
    readonly "entry_breakdown"?: AutomationWorkflowMetricsThroughputEntryBreakdown;
};
export declare const AutomationWorkflowMetricsThroughput: Schema.Struct<{
    readonly started: Schema.optionalKey<Schema.Int>;
    readonly finished: Schema.optionalKey<Schema.Int>;
    readonly suspended: Schema.optionalKey<Schema.Int>;
    readonly active_now: Schema.optionalKey<Schema.Struct<{
        readonly count: Schema.optionalKey<Schema.Int>;
        readonly as_of: Schema.optionalKey<Schema.String>;
    }>>;
    readonly entry_breakdown: Schema.optionalKey<Schema.Struct<{
        readonly through_displayed_triggers: Schema.optionalKey<Schema.Int>;
        readonly through_deleted_triggers: Schema.optionalKey<Schema.Int>;
    }>>;
}>;
export type AutomationWorkflowMetricsConversionsEventsItems = {
    readonly "id"?: number;
    readonly "name"?: string;
    readonly "count"?: number;
    readonly "revenue"?: number;
};
export declare const AutomationWorkflowMetricsConversionsEventsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Int>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly count: Schema.optionalKey<Schema.Int>;
    readonly revenue: Schema.optionalKey<Schema.Number>;
}>;
export type AutomationWorkflowMetricsConversions = {
    readonly "currency"?: string;
    readonly "events"?: globalThis.ReadonlyArray<AutomationWorkflowMetricsConversionsEventsItems>;
};
export declare const AutomationWorkflowMetricsConversions: Schema.Struct<{
    readonly currency: Schema.optionalKey<Schema.String>;
    readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly count: Schema.optionalKey<Schema.Int>;
        readonly revenue: Schema.optionalKey<Schema.Number>;
    }>>>;
}>;
export type AutomationChannelMetrics = {
    readonly "sent"?: number;
    readonly "delivered"?: number;
    readonly "deliverability_rate"?: number | null;
    readonly "opens"?: number | null;
    readonly "unique_opens"?: number | null;
    readonly "open_rate"?: number | null;
    readonly "clicks"?: number | null;
    readonly "unique_clicks"?: number | null;
    readonly "click_through_rate"?: number | null;
    readonly "click_to_open_rate"?: number | null;
    readonly "soft_bounces"?: number | null;
    readonly "hard_bounces"?: number | null;
    readonly "unsubscribes"?: number | null;
    readonly "unsubscribe_rate"?: number | null;
    readonly "spam_complaints"?: number | null;
    readonly "spam_complaint_rate"?: number | null;
    readonly "untrackable_contacts"?: number | null;
};
export declare const AutomationChannelMetrics: Schema.Struct<{
    readonly sent: Schema.optionalKey<Schema.Int>;
    readonly delivered: Schema.optionalKey<Schema.Int>;
    readonly deliverability_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
    readonly opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly unique_opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
    readonly clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly unique_clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly click_through_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
    readonly click_to_open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
    readonly soft_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly hard_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly unsubscribes: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly unsubscribe_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
    readonly spam_complaints: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    readonly spam_complaint_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
    readonly untrackable_contacts: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
}>;
export type AutomationWorkflowMetricsStepsItems = {
    readonly "id"?: number;
    readonly "type"?: string;
    readonly "channel"?: string | null;
    readonly "contacts"?: number;
    readonly "metrics"?: AutomationChannelMetrics | null;
};
export declare const AutomationWorkflowMetricsStepsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Int>;
    readonly type: Schema.optionalKey<Schema.String>;
    readonly channel: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
    readonly contacts: Schema.optionalKey<Schema.Int>;
    readonly metrics: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly sent: Schema.optionalKey<Schema.Int>;
        readonly delivered: Schema.optionalKey<Schema.Int>;
        readonly deliverability_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unique_opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unique_clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly click_through_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly click_to_open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly soft_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly hard_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unsubscribes: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unsubscribe_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly spam_complaints: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly spam_complaint_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly untrackable_contacts: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    }>, Schema.Null]>>;
}>;
export type AutomationWorkflowMetrics = {
    readonly "id"?: number;
    readonly "name"?: string;
    readonly "status"?: AutomationWorkflowMetricsStatus;
    readonly "date_range"?: AutomationWorkflowMetricsDateRange;
    readonly "throughput"?: AutomationWorkflowMetricsThroughput;
    readonly "conversions"?: AutomationWorkflowMetricsConversions | null;
    readonly "channels"?: {
        readonly [x: string]: AutomationChannelMetrics;
    };
    readonly "steps"?: globalThis.ReadonlyArray<AutomationWorkflowMetricsStepsItems>;
};
export declare const AutomationWorkflowMetrics: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["active", "pause", "inactive"]>>;
    readonly date_range: Schema.optionalKey<Schema.Struct<{
        readonly period: Schema.optionalKey<Schema.String>;
        readonly from: Schema.optionalKey<Schema.String>;
        readonly to: Schema.optionalKey<Schema.String>;
    }>>;
    readonly throughput: Schema.optionalKey<Schema.Struct<{
        readonly started: Schema.optionalKey<Schema.Int>;
        readonly finished: Schema.optionalKey<Schema.Int>;
        readonly suspended: Schema.optionalKey<Schema.Int>;
        readonly active_now: Schema.optionalKey<Schema.Struct<{
            readonly count: Schema.optionalKey<Schema.Int>;
            readonly as_of: Schema.optionalKey<Schema.String>;
        }>>;
        readonly entry_breakdown: Schema.optionalKey<Schema.Struct<{
            readonly through_displayed_triggers: Schema.optionalKey<Schema.Int>;
            readonly through_deleted_triggers: Schema.optionalKey<Schema.Int>;
        }>>;
    }>>;
    readonly conversions: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly currency: Schema.optionalKey<Schema.String>;
        readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly count: Schema.optionalKey<Schema.Int>;
            readonly revenue: Schema.optionalKey<Schema.Number>;
        }>>>;
    }>, Schema.Null]>>;
    readonly channels: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
        readonly sent: Schema.optionalKey<Schema.Int>;
        readonly delivered: Schema.optionalKey<Schema.Int>;
        readonly deliverability_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unique_opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unique_clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly click_through_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly click_to_open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly soft_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly hard_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unsubscribes: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unsubscribe_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly spam_complaints: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly spam_complaint_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly untrackable_contacts: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    }>>>;
    readonly steps: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly channel: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly contacts: Schema.optionalKey<Schema.Int>;
        readonly metrics: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly sent: Schema.optionalKey<Schema.Int>;
            readonly delivered: Schema.optionalKey<Schema.Int>;
            readonly deliverability_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unique_opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unique_clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly click_through_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly click_to_open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly soft_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly hard_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unsubscribes: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unsubscribe_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly spam_complaints: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly spam_complaint_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly untrackable_contacts: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        }>, Schema.Null]>>;
    }>>>;
}>;
export type AutomationListWorkflowsQuery = {
    readonly "name"?: string;
    readonly "status"?: AutomationWorkflowsGetParametersStatus;
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "triggerTypes"?: string;
};
export declare const AutomationListWorkflowsQuery: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["active", "pause", "inactive"]>>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly triggerTypes: Schema.optionalKey<Schema.String>;
}>;
export type AutomationListWorkflows200 = Automation_listWorkflows_Response_200;
export declare const AutomationListWorkflows200: Schema.Struct<{
    readonly total_workflows_count: Schema.optionalKey<Schema.Number>;
    readonly workflows: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly status: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type AutomationGetWorkflowPathParams = {
    readonly "workflowId": number;
};
export declare const AutomationGetWorkflowPathParams: Schema.Struct<{
    readonly workflowId: Schema.Number;
}>;
export type AutomationGetWorkflowQuery = {
    readonly "format"?: AutomationWorkflowsWorkflowIdGetParametersFormat;
};
export declare const AutomationGetWorkflowQuery: Schema.Struct<{
    readonly format: Schema.optionalKey<Schema.Literal<"request">>;
}>;
export type AutomationGetWorkflow200 = Automation_getWorkflow_Response_200;
export declare const AutomationGetWorkflow200: Schema.Union<readonly [Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly version: Schema.String;
    readonly status: Schema.Literals<readonly ["active", "pause", "inactive"]>;
    readonly editor: Schema.optionalKey<Schema.String>;
    readonly editor_url: Schema.optionalKey<Schema.String>;
    readonly triggers: Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly source: Schema.optionalKey<Schema.String>;
        readonly reentry: Schema.optionalKey<Schema.Struct<{
            readonly allowed: Schema.optionalKey<Schema.Boolean>;
            readonly delay: Schema.optionalKey<Schema.String>;
        }>>;
        readonly event_name: Schema.optionalKey<Schema.String>;
        readonly lists: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
        readonly segment: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly schedule: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly attribute: Schema.optionalKey<Schema.String>;
        readonly when: Schema.optionalKey<Schema.String>;
        readonly offset: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly incomplete: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly steps: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Int;
        readonly type: Schema.String;
        readonly next: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    }>>;
}>, Schema.Struct<{
    readonly version: Schema.String;
    readonly request: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly templates: Schema.$Record<Schema.String, Schema.Struct<{
        readonly template_id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly source_template_id: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly unsupported: Schema.$Array<Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly reason: Schema.optionalKey<Schema.String>;
    }>>;
    readonly preserved: Schema.Struct<{
        readonly conditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["exit", "reset"]>>;
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly type: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly settings: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly path: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly fields: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>>>;
    }>;
}>]>;
export type AutomationGetWorkflowMetricsPathParams = {
    readonly "workflowId": number;
};
export declare const AutomationGetWorkflowMetricsPathParams: Schema.Struct<{
    readonly workflowId: Schema.Number;
}>;
export type AutomationGetWorkflowMetricsQuery = {
    readonly "date_range"?: AutomationWorkflowsWorkflowIdMetricsGetParametersDateRange;
    readonly "from_date"?: string;
    readonly "to_date"?: string;
    readonly "include"?: AutomationWorkflowsWorkflowIdMetricsGetParametersInclude;
};
export declare const AutomationGetWorkflowMetricsQuery: Schema.Struct<{
    readonly date_range: Schema.optionalKey<Schema.Literals<readonly ["last_7_days", "last_30_days", "last_90_days"]>>;
    readonly from_date: Schema.optionalKey<Schema.String>;
    readonly to_date: Schema.optionalKey<Schema.String>;
    readonly include: Schema.optionalKey<Schema.Literal<"steps">>;
}>;
export type AutomationGetWorkflowMetrics200 = AutomationWorkflowMetrics;
export declare const AutomationGetWorkflowMetrics200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["active", "pause", "inactive"]>>;
    readonly date_range: Schema.optionalKey<Schema.Struct<{
        readonly period: Schema.optionalKey<Schema.String>;
        readonly from: Schema.optionalKey<Schema.String>;
        readonly to: Schema.optionalKey<Schema.String>;
    }>>;
    readonly throughput: Schema.optionalKey<Schema.Struct<{
        readonly started: Schema.optionalKey<Schema.Int>;
        readonly finished: Schema.optionalKey<Schema.Int>;
        readonly suspended: Schema.optionalKey<Schema.Int>;
        readonly active_now: Schema.optionalKey<Schema.Struct<{
            readonly count: Schema.optionalKey<Schema.Int>;
            readonly as_of: Schema.optionalKey<Schema.String>;
        }>>;
        readonly entry_breakdown: Schema.optionalKey<Schema.Struct<{
            readonly through_displayed_triggers: Schema.optionalKey<Schema.Int>;
            readonly through_deleted_triggers: Schema.optionalKey<Schema.Int>;
        }>>;
    }>>;
    readonly conversions: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly currency: Schema.optionalKey<Schema.String>;
        readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly count: Schema.optionalKey<Schema.Int>;
            readonly revenue: Schema.optionalKey<Schema.Number>;
        }>>>;
    }>, Schema.Null]>>;
    readonly channels: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
        readonly sent: Schema.optionalKey<Schema.Int>;
        readonly delivered: Schema.optionalKey<Schema.Int>;
        readonly deliverability_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unique_opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unique_clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly click_through_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly click_to_open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly soft_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly hard_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unsubscribes: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unsubscribe_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly spam_complaints: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly spam_complaint_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly untrackable_contacts: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    }>>>;
    readonly steps: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly channel: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly contacts: Schema.optionalKey<Schema.Int>;
        readonly metrics: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly sent: Schema.optionalKey<Schema.Int>;
            readonly delivered: Schema.optionalKey<Schema.Int>;
            readonly deliverability_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unique_opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unique_clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly click_through_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly click_to_open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly soft_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly hard_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unsubscribes: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unsubscribe_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly spam_complaints: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly spam_complaint_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly untrackable_contacts: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        }>, Schema.Null]>>;
    }>>>;
}>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const AutomationGroup_base: HttpApiGroup.HttpApiGroup<"automation", HttpApiEndpoint.HttpApiEndpoint<"getWorkflow", "GET", "/automation/workflows/:workflowId", Schema.toCodecStringTree<Schema.Struct<{
    readonly workflowId: Schema.Number;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly format: Schema.optionalKey<Schema.Literal<"request">>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly version: Schema.String;
    readonly status: Schema.Literals<readonly ["active", "pause", "inactive"]>;
    readonly editor: Schema.optionalKey<Schema.String>;
    readonly editor_url: Schema.optionalKey<Schema.String>;
    readonly triggers: Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly source: Schema.optionalKey<Schema.String>;
        readonly reentry: Schema.optionalKey<Schema.Struct<{
            readonly allowed: Schema.optionalKey<Schema.Boolean>;
            readonly delay: Schema.optionalKey<Schema.String>;
        }>>;
        readonly event_name: Schema.optionalKey<Schema.String>;
        readonly lists: Schema.optionalKey<Schema.$Array<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>>;
        readonly segment: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly schedule: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly attribute: Schema.optionalKey<Schema.String>;
        readonly when: Schema.optionalKey<Schema.String>;
        readonly offset: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly incomplete: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly steps: Schema.$Array<Schema.Struct<{
        readonly id: Schema.Int;
        readonly type: Schema.String;
        readonly next: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    }>>;
}>, Schema.Struct<{
    readonly version: Schema.String;
    readonly request: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly templates: Schema.$Record<Schema.String, Schema.Struct<{
        readonly template_id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly source_template_id: Schema.optionalKey<Schema.Int>;
    }>>;
    readonly unsupported: Schema.$Array<Schema.Struct<{
        readonly kind: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly reason: Schema.optionalKey<Schema.String>;
    }>>;
    readonly preserved: Schema.Struct<{
        readonly conditions: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly kind: Schema.optionalKey<Schema.Literals<readonly ["exit", "reset"]>>;
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly type: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly settings: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly path: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly fields: Schema.optionalKey<Schema.$Array<Schema.String>>;
        }>>>;
    }>;
}>]>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getWorkflowMetrics", "GET", "/automation/workflows/:workflowId/metrics", Schema.toCodecStringTree<Schema.Struct<{
    readonly workflowId: Schema.Number;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly date_range: Schema.optionalKey<Schema.Literals<readonly ["last_7_days", "last_30_days", "last_90_days"]>>;
    readonly from_date: Schema.optionalKey<Schema.String>;
    readonly to_date: Schema.optionalKey<Schema.String>;
    readonly include: Schema.optionalKey<Schema.Literal<"steps">>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["active", "pause", "inactive"]>>;
    readonly date_range: Schema.optionalKey<Schema.Struct<{
        readonly period: Schema.optionalKey<Schema.String>;
        readonly from: Schema.optionalKey<Schema.String>;
        readonly to: Schema.optionalKey<Schema.String>;
    }>>;
    readonly throughput: Schema.optionalKey<Schema.Struct<{
        readonly started: Schema.optionalKey<Schema.Int>;
        readonly finished: Schema.optionalKey<Schema.Int>;
        readonly suspended: Schema.optionalKey<Schema.Int>;
        readonly active_now: Schema.optionalKey<Schema.Struct<{
            readonly count: Schema.optionalKey<Schema.Int>;
            readonly as_of: Schema.optionalKey<Schema.String>;
        }>>;
        readonly entry_breakdown: Schema.optionalKey<Schema.Struct<{
            readonly through_displayed_triggers: Schema.optionalKey<Schema.Int>;
            readonly through_deleted_triggers: Schema.optionalKey<Schema.Int>;
        }>>;
    }>>;
    readonly conversions: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
        readonly currency: Schema.optionalKey<Schema.String>;
        readonly events: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Int>;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly count: Schema.optionalKey<Schema.Int>;
            readonly revenue: Schema.optionalKey<Schema.Number>;
        }>>>;
    }>, Schema.Null]>>;
    readonly channels: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
        readonly sent: Schema.optionalKey<Schema.Int>;
        readonly delivered: Schema.optionalKey<Schema.Int>;
        readonly deliverability_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unique_opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unique_clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly click_through_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly click_to_open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly soft_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly hard_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unsubscribes: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly unsubscribe_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly spam_complaints: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        readonly spam_complaint_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
        readonly untrackable_contacts: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
    }>>>;
    readonly steps: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Int>;
        readonly type: Schema.optionalKey<Schema.String>;
        readonly channel: Schema.optionalKey<Schema.Union<readonly [Schema.String, Schema.Null]>>;
        readonly contacts: Schema.optionalKey<Schema.Int>;
        readonly metrics: Schema.optionalKey<Schema.Union<readonly [Schema.Struct<{
            readonly sent: Schema.optionalKey<Schema.Int>;
            readonly delivered: Schema.optionalKey<Schema.Int>;
            readonly deliverability_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unique_opens: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unique_clicks: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly click_through_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly click_to_open_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly soft_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly hard_bounces: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unsubscribes: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly unsubscribe_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly spam_complaints: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
            readonly spam_complaint_rate: Schema.optionalKey<Schema.Union<readonly [Schema.Finite, Schema.Null]>>;
            readonly untrackable_contacts: Schema.optionalKey<Schema.Union<readonly [Schema.Int, Schema.Null]>>;
        }>, Schema.Null]>>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"listWorkflows", "GET", "/automation/workflows", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["active", "pause", "inactive"]>>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly triggerTypes: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly total_workflows_count: Schema.optionalKey<Schema.Number>;
    readonly workflows: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly status: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never>, false>;
declare class AutomationGroup extends AutomationGroup_base {
}
declare const Automation_base: HttpApi.HttpApi<"Automation", typeof AutomationGroup>;
export declare class Automation extends Automation_base {
}
export {};
