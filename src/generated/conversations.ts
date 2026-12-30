import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type ConversationsMessageAttachmentsItemsImageInfo = { readonly "width"?: number, readonly "height"?: number, readonly "previewLink"?: string }

export const ConversationsMessageAttachmentsItemsImageInfo = Schema.Struct({ "width": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "height": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "previewLink": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ConversationsMessageAttachmentsItemsImageInfo" })

export type ConversationsMessageAttachmentsItems = { readonly "name"?: string, readonly "link"?: string, readonly "mimeType"?: string, readonly "isImage"?: boolean, readonly "isSticker"?: boolean, readonly "isInline"?: boolean, readonly "inlineId"?: string, readonly "size"?: number, readonly "imageInfo"?: ConversationsMessageAttachmentsItemsImageInfo, readonly "isAllowedFileType"?: boolean }

export const ConversationsMessageAttachmentsItems = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "link": Schema.optionalKey(Schema.String), "mimeType": Schema.optionalKey(Schema.String), "isImage": Schema.optionalKey(Schema.Boolean), "isSticker": Schema.optionalKey(Schema.Boolean), "isInline": Schema.optionalKey(Schema.Boolean), "inlineId": Schema.optionalKey(Schema.String), "size": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "imageInfo": Schema.optionalKey(ConversationsMessageAttachmentsItemsImageInfo), "isAllowedFileType": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "ConversationsMessageAttachmentsItems" })

export type ConversationsMessageBccItems = { readonly "email"?: string, readonly "name"?: string }

export const ConversationsMessageBccItems = Schema.Struct({ "email": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ConversationsMessageBccItems" })

export type ConversationsMessageCcItems = { readonly "email"?: string, readonly "name"?: string }

export const ConversationsMessageCcItems = Schema.Struct({ "email": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ConversationsMessageCcItems" })

export type ConversationsMessageFileImageInfo = { readonly "width"?: number, readonly "height"?: number, readonly "previewLink"?: string }

export const ConversationsMessageFileImageInfo = Schema.Struct({ "width": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "height": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "previewLink": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ConversationsMessageFileImageInfo" })

export type ConversationsMessageFile = { readonly "name"?: string, readonly "link"?: string, readonly "mimeType"?: string, readonly "isImage"?: boolean, readonly "isSticker"?: boolean, readonly "isInline"?: boolean, readonly "inlineId"?: string, readonly "size"?: number, readonly "imageInfo"?: ConversationsMessageFileImageInfo, readonly "isAllowedFileType"?: boolean }

export const ConversationsMessageFile = Schema.Struct({ "name": Schema.optionalKey(Schema.String), "link": Schema.optionalKey(Schema.String), "mimeType": Schema.optionalKey(Schema.String), "isImage": Schema.optionalKey(Schema.Boolean), "isSticker": Schema.optionalKey(Schema.Boolean), "isInline": Schema.optionalKey(Schema.Boolean), "inlineId": Schema.optionalKey(Schema.String), "size": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "imageInfo": Schema.optionalKey(ConversationsMessageFileImageInfo), "isAllowedFileType": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "ConversationsMessageFile" })

export type ConversationsMessageForwardedToSourceStatus = { readonly "error"?: string, readonly "isSuccess"?: boolean }

export const ConversationsMessageForwardedToSourceStatus = Schema.Struct({ "error": Schema.optionalKey(Schema.String), "isSuccess": Schema.optionalKey(Schema.Boolean) }).annotate({ "identifier": "ConversationsMessageForwardedToSourceStatus" })

export type ConversationsMessageFrom = { readonly "email"?: string, readonly "name"?: string }

export const ConversationsMessageFrom = Schema.Struct({ "email": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ConversationsMessageFrom" })

export type ConversationsMessageIntegrations = { readonly [x: string]: Schema.Json }

export const ConversationsMessageIntegrations = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "ConversationsMessageIntegrations" })

export type ConversationsMessageReplyTo = { readonly "email"?: string, readonly "name"?: string }

export const ConversationsMessageReplyTo = Schema.Struct({ "email": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ConversationsMessageReplyTo" })

export type ConversationsMessageToItems = { readonly "email"?: string, readonly "name"?: string }

export const ConversationsMessageToItems = Schema.Struct({ "email": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ConversationsMessageToItems" })

export type ConversationsMessageType = "agent" | "visitor"

export const ConversationsMessageType = Schema.Literals(["agent", "visitor"]).annotate({ "identifier": "ConversationsMessageType" })

export type ConversationsMessageSource = { readonly [x: string]: Schema.Json }

export const ConversationsMessageSource = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "ConversationsMessageSource" })

export type ConversationsMessage = { readonly "agentId"?: string, readonly "agentName"?: string, readonly "agentUserpic"?: string, readonly "attachments"?: globalThis.ReadonlyArray<ConversationsMessageAttachmentsItems>, readonly "bcc"?: globalThis.ReadonlyArray<ConversationsMessageBccItems>, readonly "cc"?: globalThis.ReadonlyArray<ConversationsMessageCcItems>, readonly "createdAt"?: number, readonly "file"?: ConversationsMessageFile, readonly "forwardedToSourceStatus"?: ConversationsMessageForwardedToSourceStatus, readonly "from"?: ConversationsMessageFrom, readonly "html"?: string, readonly "id"?: string, readonly "integrations"?: ConversationsMessageIntegrations, readonly "isBot"?: boolean, readonly "isMissed"?: boolean, readonly "isMissedByVisitor"?: boolean, readonly "isPushed"?: boolean, readonly "isTrigger"?: boolean, readonly "rawUnsafeHtml"?: string, readonly "receivedFrom"?: string, readonly "replyTo"?: ConversationsMessageReplyTo, readonly "sourceMessageId"?: string, readonly "subject"?: string, readonly "text"?: string, readonly "to"?: globalThis.ReadonlyArray<ConversationsMessageToItems>, readonly "type"?: ConversationsMessageType, readonly "isSentViaJsApi"?: boolean, readonly "messageType"?: string, readonly "isForward"?: boolean, readonly "source"?: ConversationsMessageSource, readonly "visitorId"?: string }

export const ConversationsMessage = Schema.Struct({ "agentId": Schema.optionalKey(Schema.String), "agentName": Schema.optionalKey(Schema.String), "agentUserpic": Schema.optionalKey(Schema.String), "attachments": Schema.optionalKey(Schema.Array(ConversationsMessageAttachmentsItems)), "bcc": Schema.optionalKey(Schema.Array(ConversationsMessageBccItems)), "cc": Schema.optionalKey(Schema.Array(ConversationsMessageCcItems)), "createdAt": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "file": Schema.optionalKey(ConversationsMessageFile), "forwardedToSourceStatus": Schema.optionalKey(ConversationsMessageForwardedToSourceStatus), "from": Schema.optionalKey(ConversationsMessageFrom), "html": Schema.optionalKey(Schema.String), "id": Schema.optionalKey(Schema.String), "integrations": Schema.optionalKey(ConversationsMessageIntegrations), "isBot": Schema.optionalKey(Schema.Boolean), "isMissed": Schema.optionalKey(Schema.Boolean), "isMissedByVisitor": Schema.optionalKey(Schema.Boolean), "isPushed": Schema.optionalKey(Schema.Boolean), "isTrigger": Schema.optionalKey(Schema.Boolean), "rawUnsafeHtml": Schema.optionalKey(Schema.String), "receivedFrom": Schema.optionalKey(Schema.String), "replyTo": Schema.optionalKey(ConversationsMessageReplyTo), "sourceMessageId": Schema.optionalKey(Schema.String), "subject": Schema.optionalKey(Schema.String), "text": Schema.optionalKey(Schema.String), "to": Schema.optionalKey(Schema.Array(ConversationsMessageToItems)), "type": Schema.optionalKey(ConversationsMessageType), "isSentViaJsApi": Schema.optionalKey(Schema.Boolean), "messageType": Schema.optionalKey(Schema.String), "isForward": Schema.optionalKey(Schema.Boolean), "source": Schema.optionalKey(ConversationsMessageSource), "visitorId": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ConversationsMessage" })

export type Conversations_setsAgentsStatusToOnlineFor23Minutes_Response_201 = { readonly [x: string]: Schema.Json }

export const Conversations_setsAgentsStatusToOnlineFor23Minutes_Response_201 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Conversations_setsAgentsStatusToOnlineFor23Minutes_Response_201" })

export type Conversations_setVisitorGroupAssignment_Response_200 = { readonly "groupId"?: Schema.Json, readonly "visitorId"?: Schema.Json }

export const Conversations_setVisitorGroupAssignment_Response_200 = Schema.Struct({ "groupId": Schema.optionalKey(Schema.Json.annotate({ "expected": "JSON value" })), "visitorId": Schema.optionalKey(Schema.Json.annotate({ "expected": "JSON value" })) }).annotate({ "identifier": "Conversations_setVisitorGroupAssignment_Response_200" })

export type ConversationsGetAMessagePathParams = { readonly "id": string }

export const ConversationsGetAMessagePathParams = Schema.Struct({ "id": Schema.String })

export type ConversationsGetAMessage200 = ConversationsMessage

export const ConversationsGetAMessage200 = ConversationsMessage

export type ConversationsUpdateAMessageSentByAnAgentPathParams = { readonly "id": string }

export const ConversationsUpdateAMessageSentByAnAgentPathParams = Schema.Struct({ "id": Schema.String })

export type ConversationsUpdateAMessageSentByAnAgentRequestJson = { readonly "text": string }

export const ConversationsUpdateAMessageSentByAnAgentRequestJson = Schema.Struct({ "text": Schema.String })

export type ConversationsUpdateAMessageSentByAnAgent200 = ConversationsMessage

export const ConversationsUpdateAMessageSentByAnAgent200 = ConversationsMessage

export type ConversationsDeleteAMessageSentByAnAgentPathParams = { readonly "id": string }

export const ConversationsDeleteAMessageSentByAnAgentPathParams = Schema.Struct({ "id": Schema.String })

export type ConversationsDeleteAMessageSentByAnAgent204 = { readonly [x: string]: Schema.Json }

export const ConversationsDeleteAMessageSentByAnAgent204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ConversationsSendAMessageAsAnAgentRequestJson = { readonly "agentEmail"?: string, readonly "agentId"?: string, readonly "agentName"?: string, readonly "receivedFrom"?: string, readonly "text": string, readonly "visitorId": string }

export const ConversationsSendAMessageAsAnAgentRequestJson = Schema.Struct({ "agentEmail": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "agentId": Schema.optionalKey(Schema.String), "agentName": Schema.optionalKey(Schema.String), "receivedFrom": Schema.optionalKey(Schema.String), "text": Schema.String, "visitorId": Schema.String })

export type ConversationsSendAMessageAsAnAgent200 = ConversationsMessage

export const ConversationsSendAMessageAsAnAgent200 = ConversationsMessage

export type ConversationsGetAnAutomatedMessagePathParams = { readonly "id": string }

export const ConversationsGetAnAutomatedMessagePathParams = Schema.Struct({ "id": Schema.String })

export type ConversationsGetAnAutomatedMessage200 = ConversationsMessage

export const ConversationsGetAnAutomatedMessage200 = ConversationsMessage

export type ConversationsUpdateAnAutomatedMessagePathParams = { readonly "id": string }

export const ConversationsUpdateAnAutomatedMessagePathParams = Schema.Struct({ "id": Schema.String })

export type ConversationsUpdateAnAutomatedMessageRequestJson = { readonly "text": string }

export const ConversationsUpdateAnAutomatedMessageRequestJson = Schema.Struct({ "text": Schema.String })

export type ConversationsUpdateAnAutomatedMessage200 = ConversationsMessage

export const ConversationsUpdateAnAutomatedMessage200 = ConversationsMessage

export type ConversationsDeleteAnAutomatedMessagePathParams = { readonly "id": string }

export const ConversationsDeleteAnAutomatedMessagePathParams = Schema.Struct({ "id": Schema.String })

export type ConversationsDeleteAnAutomatedMessage204 = { readonly [x: string]: Schema.Json }

export const ConversationsDeleteAnAutomatedMessage204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type ConversationsSendAnAutomatedMessageToAVisitorRequestJson = { readonly "agentId"?: string, readonly "groupId"?: string, readonly "text": string, readonly "visitorId": string }

export const ConversationsSendAnAutomatedMessageToAVisitorRequestJson = Schema.Struct({ "agentId": Schema.optionalKey(Schema.String), "groupId": Schema.optionalKey(Schema.String), "text": Schema.String, "visitorId": Schema.String })

export type ConversationsSendAnAutomatedMessageToAVisitor200 = ConversationsMessage

export const ConversationsSendAnAutomatedMessageToAVisitor200 = ConversationsMessage

export type ConversationsSetsAgentsStatusToOnlineFor23MinutesRequestJson = { readonly "agentEmail"?: string, readonly "agentId"?: string, readonly "agentName"?: string, readonly "receivedFrom"?: string }

export const ConversationsSetsAgentsStatusToOnlineFor23MinutesRequestJson = Schema.Struct({ "agentEmail": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "agentId": Schema.optionalKey(Schema.String), "agentName": Schema.optionalKey(Schema.String), "receivedFrom": Schema.optionalKey(Schema.String) })

export type ConversationsSetsAgentsStatusToOnlineFor23Minutes201 = Conversations_setsAgentsStatusToOnlineFor23Minutes_Response_201

export const ConversationsSetsAgentsStatusToOnlineFor23Minutes201 = Conversations_setsAgentsStatusToOnlineFor23Minutes_Response_201

export type ConversationsSetVisitorGroupAssignmentRequestJson = { readonly "groupId": Schema.Json }

export const ConversationsSetVisitorGroupAssignmentRequestJson = Schema.Struct({ "groupId": Schema.Json.annotate({ "expected": "JSON value" }) })

export type ConversationsSetVisitorGroupAssignment200 = Conversations_setVisitorGroupAssignment_Response_200

export const ConversationsSetVisitorGroupAssignment200 = Conversations_setVisitorGroupAssignment_Response_200

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class ConversationsGroup extends HttpApiGroup.make("conversations")
  .add(HttpApiEndpoint.get("getAMessage", "/conversations/messages/:id", { params: ConversationsGetAMessagePathParams, success: ConversationsGetAMessage200 })
      .annotate(OpenApi.Identifier, "conversations.getAMessage")
      .annotate(OpenApi.Summary, "Get a message"), 
    HttpApiEndpoint.put("updateAMessageSentByAnAgent", "/conversations/messages/:id", { params: ConversationsUpdateAMessageSentByAnAgentPathParams, payload: ConversationsUpdateAMessageSentByAnAgentRequestJson, success: ConversationsUpdateAMessageSentByAnAgent200 })
      .annotate(OpenApi.Identifier, "conversations.updateAMessageSentByAnAgent")
      .annotate(OpenApi.Summary, "Update a message sent by an agent"), 
    HttpApiEndpoint.delete("deleteAMessageSentByAnAgent", "/conversations/messages/:id", { params: ConversationsDeleteAMessageSentByAnAgentPathParams, success: ConversationsDeleteAMessageSentByAnAgent204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "conversations.deleteAMessageSentByAnAgent")
      .annotate(OpenApi.Summary, "Delete a message sent by an agent"), 
    HttpApiEndpoint.post("sendAMessageAsAnAgent", "/conversations/messages", { payload: ConversationsSendAMessageAsAnAgentRequestJson, success: ConversationsSendAMessageAsAnAgent200 })
      .annotate(OpenApi.Identifier, "conversations.sendAMessageAsAnAgent")
      .annotate(OpenApi.Summary, "Send a message as an agent"), 
    HttpApiEndpoint.get("getAnAutomatedMessage", "/conversations/pushedMessages/:id", { params: ConversationsGetAnAutomatedMessagePathParams, success: ConversationsGetAnAutomatedMessage200 })
      .annotate(OpenApi.Identifier, "conversations.getAnAutomatedMessage")
      .annotate(OpenApi.Summary, "Get an automated message"), 
    HttpApiEndpoint.put("updateAnAutomatedMessage", "/conversations/pushedMessages/:id", { params: ConversationsUpdateAnAutomatedMessagePathParams, payload: ConversationsUpdateAnAutomatedMessageRequestJson, success: ConversationsUpdateAnAutomatedMessage200 })
      .annotate(OpenApi.Identifier, "conversations.updateAnAutomatedMessage")
      .annotate(OpenApi.Summary, "Update an automated message"), 
    HttpApiEndpoint.delete("deleteAnAutomatedMessage", "/conversations/pushedMessages/:id", { params: ConversationsDeleteAnAutomatedMessagePathParams, success: ConversationsDeleteAnAutomatedMessage204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "conversations.deleteAnAutomatedMessage")
      .annotate(OpenApi.Summary, "Delete an automated message"), 
    HttpApiEndpoint.post("sendAnAutomatedMessageToAVisitor", "/conversations/pushedMessages", { payload: ConversationsSendAnAutomatedMessageToAVisitorRequestJson, success: ConversationsSendAnAutomatedMessageToAVisitor200 })
      .annotate(OpenApi.Identifier, "conversations.sendAnAutomatedMessageToAVisitor")
      .annotate(OpenApi.Summary, "Send an automated message to a visitor"), 
    HttpApiEndpoint.post("setsAgentsStatusToOnlineFor23Minutes", "/conversations/agentOnlinePing", { payload: ConversationsSetsAgentsStatusToOnlineFor23MinutesRequestJson, success: ConversationsSetsAgentsStatusToOnlineFor23Minutes201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "conversations.setsAgentsStatusToOnlineFor23Minutes")
      .annotate(OpenApi.Summary, "Sets agent's status to online for 2-3 minutes"), 
    HttpApiEndpoint.put("setVisitorGroupAssignment", "/conversations/visitorGroup", { payload: ConversationsSetVisitorGroupAssignmentRequestJson, success: ConversationsSetVisitorGroupAssignment200 })
      .annotate(OpenApi.Identifier, "conversations.setVisitorGroupAssignment")
      .annotate(OpenApi.Summary, "Set visitor group assignment")) {}

export class Conversations extends HttpApi.make("Conversations")
  .annotate(OpenApi.Title, "Conversations")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(ConversationsGroup) {}
