import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity, OpenApi } from "effect/http-api"

export type AutomationWorkflowsGetParametersStatus = "active" | "pause" | "inactive"

export const AutomationWorkflowsGetParametersStatus = Schema.Literals(["active", "pause", "inactive"]).annotate({ "identifier": "AutomationWorkflowsGetParametersStatus" })

export type AutomationWorkflowsGetResponsesContentApplicationJsonSchemaWorkflowsItems = { readonly "id"?: number, readonly "name"?: string, readonly "status"?: string }

export const AutomationWorkflowsGetResponsesContentApplicationJsonSchemaWorkflowsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String), "status": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "AutomationWorkflowsGetResponsesContentApplicationJsonSchemaWorkflowsItems" })

export type Automation_listWorkflows_Response_200 = { readonly "total_workflows_count"?: number, readonly "workflows"?: globalThis.ReadonlyArray<AutomationWorkflowsGetResponsesContentApplicationJsonSchemaWorkflowsItems> }

export const Automation_listWorkflows_Response_200 = Schema.Struct({ "total_workflows_count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "workflows": Schema.optionalKey(Schema.Array(AutomationWorkflowsGetResponsesContentApplicationJsonSchemaWorkflowsItems)) }).annotate({ "identifier": "Automation_listWorkflows_Response_200" })

export type AutomationWorkflowsWorkflowIdGetParametersFormat = "request"

export const AutomationWorkflowsWorkflowIdGetParametersFormat = Schema.Literal("request").annotate({ "identifier": "AutomationWorkflowsWorkflowIdGetParametersFormat" })

export type AutomationWorkflowDefinitionStatus = "active" | "pause" | "inactive"

export const AutomationWorkflowDefinitionStatus = Schema.Literals(["active", "pause", "inactive"]).annotate({ "identifier": "AutomationWorkflowDefinitionStatus" })

export type AutomationWorkflowDefinitionTriggersItemsReentry = { readonly "allowed"?: boolean, readonly "delay"?: string }

export const AutomationWorkflowDefinitionTriggersItemsReentry = Schema.Struct({ "allowed": Schema.optionalKey(Schema.Boolean), "delay": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "AutomationWorkflowDefinitionTriggersItemsReentry" })

export type AutomationWorkflowDefinitionTriggersItems = { readonly "id"?: number, readonly "type"?: string, readonly "source"?: string, readonly "reentry"?: AutomationWorkflowDefinitionTriggersItemsReentry, readonly "event_name"?: string, readonly "lists"?: globalThis.ReadonlyArray<{ readonly [x: string]: Schema.Json }>, readonly "segment"?: { readonly [x: string]: Schema.Json }, readonly "schedule"?: { readonly [x: string]: Schema.Json }, readonly "attribute"?: string, readonly "when"?: string, readonly "offset"?: { readonly [x: string]: Schema.Json }, readonly "incomplete"?: boolean }

export const AutomationWorkflowDefinitionTriggersItems = Schema.Struct({ "id": Schema.optionalKey(Schema.Int), "type": Schema.optionalKey(Schema.String), "source": Schema.optionalKey(Schema.String), "reentry": Schema.optionalKey(AutomationWorkflowDefinitionTriggersItemsReentry), "event_name": Schema.optionalKey(Schema.String), "lists": Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })))), "segment": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "schedule": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "attribute": Schema.optionalKey(Schema.String), "when": Schema.optionalKey(Schema.String), "offset": Schema.optionalKey(Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))), "incomplete": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "AutomationWorkflowDefinitionTriggersItems" })

export type AutomationWorkflowDefinitionStepsItems = { readonly "id": number, readonly "type": string, readonly "next": number | null }

export const AutomationWorkflowDefinitionStepsItems = Schema.Struct({ "id": Schema.Int, "type": Schema.String, "next": Schema.Union([Schema.Int, Schema.Null]) }).annotate({ "identifier": "AutomationWorkflowDefinitionStepsItems" })

export type AutomationWorkflowDefinition = { readonly "id": number, readonly "name": string, readonly "description"?: string, readonly "version": string, readonly "status": AutomationWorkflowDefinitionStatus, readonly "editor"?: string, readonly "editor_url"?: string, readonly "triggers": globalThis.ReadonlyArray<AutomationWorkflowDefinitionTriggersItems>, readonly "steps": globalThis.ReadonlyArray<AutomationWorkflowDefinitionStepsItems> }

export const AutomationWorkflowDefinition = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "name": Schema.String, "description": Schema.optionalKey(Schema.String), "version": Schema.String, "status": AutomationWorkflowDefinitionStatus, "editor": Schema.optionalKey(Schema.String), "editor_url": Schema.optionalKey(Schema.String), "triggers": Schema.Array(AutomationWorkflowDefinitionTriggersItems), "steps": Schema.Array(AutomationWorkflowDefinitionStepsItems) }).annotate({ "identifier": "automationWorkflowDefinition" })

export type AutomationWorkflowEditableTemplates = { readonly "template_id"?: number, readonly "name"?: string, readonly "subject"?: string, readonly "source_template_id"?: number }

export const AutomationWorkflowEditableTemplates = Schema.Struct({ "template_id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String), "subject": Schema.optionalKey(Schema.String), "source_template_id": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "AutomationWorkflowEditableTemplates" })

export type AutomationWorkflowEditableUnsupportedItems = { readonly "kind"?: string, readonly "id"?: number, readonly "type"?: string, readonly "reason"?: string }

export const AutomationWorkflowEditableUnsupportedItems = Schema.Struct({ "kind": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.Int), "type": Schema.optionalKey(Schema.String), "reason": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "AutomationWorkflowEditableUnsupportedItems" })

export type AutomationWorkflowEditablePreservedConditionsItemsKind = "exit" | "reset"

export const AutomationWorkflowEditablePreservedConditionsItemsKind = Schema.Literals(["exit", "reset"]).annotate({ "identifier": "AutomationWorkflowEditablePreservedConditionsItemsKind" })

export type AutomationWorkflowEditablePreservedConditionsItems = { readonly "kind"?: AutomationWorkflowEditablePreservedConditionsItemsKind, readonly "id"?: number, readonly "type"?: string }

export const AutomationWorkflowEditablePreservedConditionsItems = Schema.Struct({ "kind": Schema.optionalKey(AutomationWorkflowEditablePreservedConditionsItemsKind), "id": Schema.optionalKey(Schema.Int), "type": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "AutomationWorkflowEditablePreservedConditionsItems" })

export type AutomationWorkflowEditablePreservedSettingsItems = { readonly "path"?: string, readonly "id"?: number, readonly "fields"?: globalThis.ReadonlyArray<string> }

export const AutomationWorkflowEditablePreservedSettingsItems = Schema.Struct({ "path": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.Int), "fields": Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({ "identifier": "AutomationWorkflowEditablePreservedSettingsItems" })

export type AutomationWorkflowEditablePreserved = { readonly "conditions"?: globalThis.ReadonlyArray<AutomationWorkflowEditablePreservedConditionsItems>, readonly "settings"?: globalThis.ReadonlyArray<AutomationWorkflowEditablePreservedSettingsItems> }

export const AutomationWorkflowEditablePreserved = Schema.Struct({ "conditions": Schema.optionalKey(Schema.Array(AutomationWorkflowEditablePreservedConditionsItems)), "settings": Schema.optionalKey(Schema.Array(AutomationWorkflowEditablePreservedSettingsItems)) }).annotate({ "identifier": "AutomationWorkflowEditablePreserved" })

export type AutomationWorkflowEditable = { readonly "version": string, readonly "request": { readonly [x: string]: Schema.Json }, readonly "templates": { readonly [x: string]: AutomationWorkflowEditableTemplates }, readonly "unsupported": globalThis.ReadonlyArray<AutomationWorkflowEditableUnsupportedItems>, readonly "preserved": AutomationWorkflowEditablePreserved }

export const AutomationWorkflowEditable = Schema.Struct({ "version": Schema.String, "request": Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })), "templates": Schema.Record(Schema.String, AutomationWorkflowEditableTemplates), "unsupported": Schema.Array(AutomationWorkflowEditableUnsupportedItems), "preserved": AutomationWorkflowEditablePreserved }).annotate({ "identifier": "automationWorkflowEditable" })

export type Automation_getWorkflow_Response_200 = AutomationWorkflowDefinition | AutomationWorkflowEditable

export const Automation_getWorkflow_Response_200 = Schema.Union([AutomationWorkflowDefinition, AutomationWorkflowEditable], { mode: "oneOf" }).annotate({ "identifier": "Automation_getWorkflow_Response_200" })

export type AutomationWorkflowsWorkflowIdMetricsGetParametersDateRange = "last_7_days" | "last_30_days" | "last_90_days"

export const AutomationWorkflowsWorkflowIdMetricsGetParametersDateRange = Schema.Literals(["last_7_days", "last_30_days", "last_90_days"]).annotate({ "identifier": "AutomationWorkflowsWorkflowIdMetricsGetParametersDateRange" })

export type AutomationWorkflowsWorkflowIdMetricsGetParametersInclude = "steps"

export const AutomationWorkflowsWorkflowIdMetricsGetParametersInclude = Schema.Literal("steps").annotate({ "identifier": "AutomationWorkflowsWorkflowIdMetricsGetParametersInclude" })

export type AutomationWorkflowMetricsStatus = "active" | "pause" | "inactive"

export const AutomationWorkflowMetricsStatus = Schema.Literals(["active", "pause", "inactive"]).annotate({ "identifier": "AutomationWorkflowMetricsStatus" })

export type AutomationWorkflowMetricsDateRange = { readonly "period"?: string, readonly "from"?: string, readonly "to"?: string }

export const AutomationWorkflowMetricsDateRange = Schema.Struct({ "period": Schema.optionalKey(Schema.String), "from": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "to": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "AutomationWorkflowMetricsDateRange" })

export type AutomationWorkflowMetricsThroughputActiveNow = { readonly "count"?: number, readonly "as_of"?: string }

export const AutomationWorkflowMetricsThroughputActiveNow = Schema.Struct({ "count": Schema.optionalKey(Schema.Int), "as_of": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "AutomationWorkflowMetricsThroughputActiveNow" })

export type AutomationWorkflowMetricsThroughputEntryBreakdown = { readonly "through_displayed_triggers"?: number, readonly "through_deleted_triggers"?: number }

export const AutomationWorkflowMetricsThroughputEntryBreakdown = Schema.Struct({ "through_displayed_triggers": Schema.optionalKey(Schema.Int), "through_deleted_triggers": Schema.optionalKey(Schema.Int) }).annotate({ "identifier": "AutomationWorkflowMetricsThroughputEntryBreakdown" })

export type AutomationWorkflowMetricsThroughput = { readonly "started"?: number, readonly "finished"?: number, readonly "suspended"?: number, readonly "active_now"?: AutomationWorkflowMetricsThroughputActiveNow, readonly "entry_breakdown"?: AutomationWorkflowMetricsThroughputEntryBreakdown }

export const AutomationWorkflowMetricsThroughput = Schema.Struct({ "started": Schema.optionalKey(Schema.Int), "finished": Schema.optionalKey(Schema.Int), "suspended": Schema.optionalKey(Schema.Int), "active_now": Schema.optionalKey(AutomationWorkflowMetricsThroughputActiveNow), "entry_breakdown": Schema.optionalKey(AutomationWorkflowMetricsThroughputEntryBreakdown) }).annotate({ "identifier": "AutomationWorkflowMetricsThroughput" })

export type AutomationWorkflowMetricsConversionsEventsItems = { readonly "id"?: number, readonly "name"?: string, readonly "count"?: number, readonly "revenue"?: number }

export const AutomationWorkflowMetricsConversionsEventsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.Int), "name": Schema.optionalKey(Schema.String), "count": Schema.optionalKey(Schema.Int), "revenue": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))) }).annotate({ "identifier": "AutomationWorkflowMetricsConversionsEventsItems" })

export type AutomationWorkflowMetricsConversions = { readonly "currency"?: string, readonly "events"?: globalThis.ReadonlyArray<AutomationWorkflowMetricsConversionsEventsItems> }

export const AutomationWorkflowMetricsConversions = Schema.Struct({ "currency": Schema.optionalKey(Schema.String), "events": Schema.optionalKey(Schema.Array(AutomationWorkflowMetricsConversionsEventsItems)) }).annotate({ "identifier": "AutomationWorkflowMetricsConversions" })

export type AutomationChannelMetrics = { readonly "sent"?: number, readonly "delivered"?: number, readonly "deliverability_rate"?: number | null, readonly "opens"?: number | null, readonly "unique_opens"?: number | null, readonly "open_rate"?: number | null, readonly "clicks"?: number | null, readonly "unique_clicks"?: number | null, readonly "click_through_rate"?: number | null, readonly "click_to_open_rate"?: number | null, readonly "soft_bounces"?: number | null, readonly "hard_bounces"?: number | null, readonly "unsubscribes"?: number | null, readonly "unsubscribe_rate"?: number | null, readonly "spam_complaints"?: number | null, readonly "spam_complaint_rate"?: number | null, readonly "untrackable_contacts"?: number | null }

export const AutomationChannelMetrics = Schema.Struct({ "sent": Schema.optionalKey(Schema.Int), "delivered": Schema.optionalKey(Schema.Int), "deliverability_rate": Schema.optionalKey(Schema.Union([Schema.Finite, Schema.Null]).annotate({ "format": "double" })), "opens": Schema.optionalKey(Schema.Union([Schema.Int, Schema.Null])), "unique_opens": Schema.optionalKey(Schema.Union([Schema.Int, Schema.Null])), "open_rate": Schema.optionalKey(Schema.Union([Schema.Finite, Schema.Null]).annotate({ "format": "double" })), "clicks": Schema.optionalKey(Schema.Union([Schema.Int, Schema.Null])), "unique_clicks": Schema.optionalKey(Schema.Union([Schema.Int, Schema.Null])), "click_through_rate": Schema.optionalKey(Schema.Union([Schema.Finite, Schema.Null]).annotate({ "format": "double" })), "click_to_open_rate": Schema.optionalKey(Schema.Union([Schema.Finite, Schema.Null]).annotate({ "format": "double" })), "soft_bounces": Schema.optionalKey(Schema.Union([Schema.Int, Schema.Null])), "hard_bounces": Schema.optionalKey(Schema.Union([Schema.Int, Schema.Null])), "unsubscribes": Schema.optionalKey(Schema.Union([Schema.Int, Schema.Null])), "unsubscribe_rate": Schema.optionalKey(Schema.Union([Schema.Finite, Schema.Null]).annotate({ "format": "double" })), "spam_complaints": Schema.optionalKey(Schema.Union([Schema.Int, Schema.Null])), "spam_complaint_rate": Schema.optionalKey(Schema.Union([Schema.Finite, Schema.Null]).annotate({ "format": "double" })), "untrackable_contacts": Schema.optionalKey(Schema.Union([Schema.Int, Schema.Null])) }).annotate({ "identifier": "automationChannelMetrics" })

export type AutomationWorkflowMetricsStepsItems = { readonly "id"?: number, readonly "type"?: string, readonly "channel"?: string | null, readonly "contacts"?: number, readonly "metrics"?: AutomationChannelMetrics | null }

export const AutomationWorkflowMetricsStepsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.Int), "type": Schema.optionalKey(Schema.String), "channel": Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])), "contacts": Schema.optionalKey(Schema.Int), "metrics": Schema.optionalKey(Schema.Union([AutomationChannelMetrics, Schema.Null], { mode: "oneOf" })) }).annotate({ "identifier": "AutomationWorkflowMetricsStepsItems" })

export type AutomationWorkflowMetrics = { readonly "id"?: number, readonly "name"?: string, readonly "status"?: AutomationWorkflowMetricsStatus, readonly "date_range"?: AutomationWorkflowMetricsDateRange, readonly "throughput"?: AutomationWorkflowMetricsThroughput, readonly "conversions"?: AutomationWorkflowMetricsConversions | null, readonly "channels"?: { readonly [x: string]: AutomationChannelMetrics }, readonly "steps"?: globalThis.ReadonlyArray<AutomationWorkflowMetricsStepsItems> }

export const AutomationWorkflowMetrics = Schema.Struct({ "id": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "name": Schema.optionalKey(Schema.String), "status": Schema.optionalKey(AutomationWorkflowMetricsStatus), "date_range": Schema.optionalKey(AutomationWorkflowMetricsDateRange), "throughput": Schema.optionalKey(AutomationWorkflowMetricsThroughput), "conversions": Schema.optionalKey(Schema.Union([AutomationWorkflowMetricsConversions, Schema.Null], { mode: "oneOf" })), "channels": Schema.optionalKey(Schema.Record(Schema.String, AutomationChannelMetrics)), "steps": Schema.optionalKey(Schema.Array(AutomationWorkflowMetricsStepsItems)) }).annotate({ "identifier": "automationWorkflowMetrics" })

export type AutomationListWorkflowsQuery = { readonly "name"?: string, readonly "status"?: AutomationWorkflowsGetParametersStatus, readonly "limit"?: number, readonly "offset"?: number, readonly "triggerTypes"?: string }

export const AutomationListWorkflowsQuery = Schema.Struct({ "name": Schema.optionalKey(Schema.String.check(Schema.isMinLength(1).annotate({ "expected": "a value with a length of at least 1" })).check(Schema.isMaxCodePoints(255).annotate({ "expected": "a string with at most 255 code points" }))), "status": Schema.optionalKey(AutomationWorkflowsGetParametersStatus), "limit": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "triggerTypes": Schema.optionalKey(Schema.String) })

export type AutomationListWorkflows200 = Automation_listWorkflows_Response_200

export const AutomationListWorkflows200 = Automation_listWorkflows_Response_200

export type AutomationGetWorkflowPathParams = { readonly "workflowId": number }

export const AutomationGetWorkflowPathParams = Schema.Struct({ "workflowId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })) })

export type AutomationGetWorkflowQuery = { readonly "format"?: AutomationWorkflowsWorkflowIdGetParametersFormat }

export const AutomationGetWorkflowQuery = Schema.Struct({ "format": Schema.optionalKey(AutomationWorkflowsWorkflowIdGetParametersFormat) })

export type AutomationGetWorkflow200 = Automation_getWorkflow_Response_200

export const AutomationGetWorkflow200 = Automation_getWorkflow_Response_200

export type AutomationGetWorkflowMetricsPathParams = { readonly "workflowId": number }

export const AutomationGetWorkflowMetricsPathParams = Schema.Struct({ "workflowId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" })) })

export type AutomationGetWorkflowMetricsQuery = { readonly "date_range"?: AutomationWorkflowsWorkflowIdMetricsGetParametersDateRange, readonly "from_date"?: string, readonly "to_date"?: string, readonly "include"?: AutomationWorkflowsWorkflowIdMetricsGetParametersInclude }

export const AutomationGetWorkflowMetricsQuery = Schema.Struct({ "date_range": Schema.optionalKey(AutomationWorkflowsWorkflowIdMetricsGetParametersDateRange), "from_date": Schema.optionalKey(Schema.String), "to_date": Schema.optionalKey(Schema.String), "include": Schema.optionalKey(AutomationWorkflowsWorkflowIdMetricsGetParametersInclude) })

export type AutomationGetWorkflowMetrics200 = AutomationWorkflowMetrics

export const AutomationGetWorkflowMetrics200 = AutomationWorkflowMetrics

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class AutomationGroup extends HttpApiGroup.make("automation")
  .add(HttpApiEndpoint.get("listWorkflows", "/automation/workflows", { query: AutomationListWorkflowsQuery, success: AutomationListWorkflows200 })
      .annotate(OpenApi.Identifier, "automation.listWorkflows")
      .annotate(OpenApi.Summary, "List automation workflows"), 
    HttpApiEndpoint.get("getWorkflow", "/automation/workflows/:workflowId", { params: AutomationGetWorkflowPathParams, query: AutomationGetWorkflowQuery, success: AutomationGetWorkflow200 })
      .annotate(OpenApi.Identifier, "automation.getWorkflow")
      .annotate(OpenApi.Summary, "Get an automation workflow"), 
    HttpApiEndpoint.get("getWorkflowMetrics", "/automation/workflows/:workflowId/metrics", { params: AutomationGetWorkflowMetricsPathParams, query: AutomationGetWorkflowMetricsQuery, success: AutomationGetWorkflowMetrics200 })
      .annotate(OpenApi.Identifier, "automation.getWorkflowMetrics")
      .annotate(OpenApi.Summary, "Get the metrics of an automation workflow")) {}

export class Automation extends HttpApi.make("Automation")
  .annotate(OpenApi.Title, "Automation")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(AutomationGroup) {}
