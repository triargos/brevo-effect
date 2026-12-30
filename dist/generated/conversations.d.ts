import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type ConversationsMessageAttachmentsItemsImageInfo = {
    readonly "width"?: number;
    readonly "height"?: number;
    readonly "previewLink"?: string;
};
export declare const ConversationsMessageAttachmentsItemsImageInfo: Schema.Struct<{
    readonly width: Schema.optionalKey<Schema.Number>;
    readonly height: Schema.optionalKey<Schema.Number>;
    readonly previewLink: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsMessageAttachmentsItems = {
    readonly "name"?: string;
    readonly "link"?: string;
    readonly "mimeType"?: string;
    readonly "isImage"?: boolean;
    readonly "isSticker"?: boolean;
    readonly "isInline"?: boolean;
    readonly "inlineId"?: string;
    readonly "size"?: number;
    readonly "imageInfo"?: ConversationsMessageAttachmentsItemsImageInfo;
    readonly "isAllowedFileType"?: boolean;
};
export declare const ConversationsMessageAttachmentsItems: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly link: Schema.optionalKey<Schema.String>;
    readonly mimeType: Schema.optionalKey<Schema.String>;
    readonly isImage: Schema.optionalKey<Schema.Boolean>;
    readonly isSticker: Schema.optionalKey<Schema.Boolean>;
    readonly isInline: Schema.optionalKey<Schema.Boolean>;
    readonly inlineId: Schema.optionalKey<Schema.String>;
    readonly size: Schema.optionalKey<Schema.Number>;
    readonly imageInfo: Schema.optionalKey<Schema.Struct<{
        readonly width: Schema.optionalKey<Schema.Number>;
        readonly height: Schema.optionalKey<Schema.Number>;
        readonly previewLink: Schema.optionalKey<Schema.String>;
    }>>;
    readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
}>;
export type ConversationsMessageBccItems = {
    readonly "email"?: string;
    readonly "name"?: string;
};
export declare const ConversationsMessageBccItems: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsMessageCcItems = {
    readonly "email"?: string;
    readonly "name"?: string;
};
export declare const ConversationsMessageCcItems: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsMessageFileImageInfo = {
    readonly "width"?: number;
    readonly "height"?: number;
    readonly "previewLink"?: string;
};
export declare const ConversationsMessageFileImageInfo: Schema.Struct<{
    readonly width: Schema.optionalKey<Schema.Number>;
    readonly height: Schema.optionalKey<Schema.Number>;
    readonly previewLink: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsMessageFile = {
    readonly "name"?: string;
    readonly "link"?: string;
    readonly "mimeType"?: string;
    readonly "isImage"?: boolean;
    readonly "isSticker"?: boolean;
    readonly "isInline"?: boolean;
    readonly "inlineId"?: string;
    readonly "size"?: number;
    readonly "imageInfo"?: ConversationsMessageFileImageInfo;
    readonly "isAllowedFileType"?: boolean;
};
export declare const ConversationsMessageFile: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly link: Schema.optionalKey<Schema.String>;
    readonly mimeType: Schema.optionalKey<Schema.String>;
    readonly isImage: Schema.optionalKey<Schema.Boolean>;
    readonly isSticker: Schema.optionalKey<Schema.Boolean>;
    readonly isInline: Schema.optionalKey<Schema.Boolean>;
    readonly inlineId: Schema.optionalKey<Schema.String>;
    readonly size: Schema.optionalKey<Schema.Number>;
    readonly imageInfo: Schema.optionalKey<Schema.Struct<{
        readonly width: Schema.optionalKey<Schema.Number>;
        readonly height: Schema.optionalKey<Schema.Number>;
        readonly previewLink: Schema.optionalKey<Schema.String>;
    }>>;
    readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
}>;
export type ConversationsMessageForwardedToSourceStatus = {
    readonly "error"?: string;
    readonly "isSuccess"?: boolean;
};
export declare const ConversationsMessageForwardedToSourceStatus: Schema.Struct<{
    readonly error: Schema.optionalKey<Schema.String>;
    readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
}>;
export type ConversationsMessageFrom = {
    readonly "email"?: string;
    readonly "name"?: string;
};
export declare const ConversationsMessageFrom: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsMessageIntegrations = {
    readonly [x: string]: Schema.Json;
};
export declare const ConversationsMessageIntegrations: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ConversationsMessageReplyTo = {
    readonly "email"?: string;
    readonly "name"?: string;
};
export declare const ConversationsMessageReplyTo: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsMessageToItems = {
    readonly "email"?: string;
    readonly "name"?: string;
};
export declare const ConversationsMessageToItems: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsMessageType = "agent" | "visitor";
export declare const ConversationsMessageType: Schema.Literals<readonly ["agent", "visitor"]>;
export type ConversationsMessageSource = {
    readonly [x: string]: Schema.Json;
};
export declare const ConversationsMessageSource: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ConversationsMessage = {
    readonly "agentId"?: string;
    readonly "agentName"?: string;
    readonly "agentUserpic"?: string;
    readonly "attachments"?: globalThis.ReadonlyArray<ConversationsMessageAttachmentsItems>;
    readonly "bcc"?: globalThis.ReadonlyArray<ConversationsMessageBccItems>;
    readonly "cc"?: globalThis.ReadonlyArray<ConversationsMessageCcItems>;
    readonly "createdAt"?: number;
    readonly "file"?: ConversationsMessageFile;
    readonly "forwardedToSourceStatus"?: ConversationsMessageForwardedToSourceStatus;
    readonly "from"?: ConversationsMessageFrom;
    readonly "html"?: string;
    readonly "id"?: string;
    readonly "integrations"?: ConversationsMessageIntegrations;
    readonly "isBot"?: boolean;
    readonly "isMissed"?: boolean;
    readonly "isMissedByVisitor"?: boolean;
    readonly "isPushed"?: boolean;
    readonly "isTrigger"?: boolean;
    readonly "rawUnsafeHtml"?: string;
    readonly "receivedFrom"?: string;
    readonly "replyTo"?: ConversationsMessageReplyTo;
    readonly "sourceMessageId"?: string;
    readonly "subject"?: string;
    readonly "text"?: string;
    readonly "to"?: globalThis.ReadonlyArray<ConversationsMessageToItems>;
    readonly "type"?: ConversationsMessageType;
    readonly "isSentViaJsApi"?: boolean;
    readonly "messageType"?: string;
    readonly "isForward"?: boolean;
    readonly "source"?: ConversationsMessageSource;
    readonly "visitorId"?: string;
};
export declare const ConversationsMessage: Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>;
export type Conversations_setsAgentsStatusToOnlineFor23Minutes_Response_201 = {
    readonly [x: string]: Schema.Json;
};
export declare const Conversations_setsAgentsStatusToOnlineFor23Minutes_Response_201: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Conversations_setVisitorGroupAssignment_Response_200 = {
    readonly "groupId"?: Schema.Json;
    readonly "visitorId"?: Schema.Json;
};
export declare const Conversations_setVisitorGroupAssignment_Response_200: Schema.Struct<{
    readonly groupId: Schema.optionalKey<Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly visitorId: Schema.optionalKey<Schema.Codec<Schema.Json, Schema.Json, never, never>>;
}>;
export type ConversationsGetAMessagePathParams = {
    readonly "id": string;
};
export declare const ConversationsGetAMessagePathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type ConversationsGetAMessage200 = ConversationsMessage;
export declare const ConversationsGetAMessage200: Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsUpdateAMessageSentByAnAgentPathParams = {
    readonly "id": string;
};
export declare const ConversationsUpdateAMessageSentByAnAgentPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type ConversationsUpdateAMessageSentByAnAgentRequestJson = {
    readonly "text": string;
};
export declare const ConversationsUpdateAMessageSentByAnAgentRequestJson: Schema.Struct<{
    readonly text: Schema.String;
}>;
export type ConversationsUpdateAMessageSentByAnAgent200 = ConversationsMessage;
export declare const ConversationsUpdateAMessageSentByAnAgent200: Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsDeleteAMessageSentByAnAgentPathParams = {
    readonly "id": string;
};
export declare const ConversationsDeleteAMessageSentByAnAgentPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type ConversationsDeleteAMessageSentByAnAgent204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ConversationsDeleteAMessageSentByAnAgent204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ConversationsSendAMessageAsAnAgentRequestJson = {
    readonly "agentEmail"?: string;
    readonly "agentId"?: string;
    readonly "agentName"?: string;
    readonly "receivedFrom"?: string;
    readonly "text": string;
    readonly "visitorId": string;
};
export declare const ConversationsSendAMessageAsAnAgentRequestJson: Schema.Struct<{
    readonly agentEmail: Schema.optionalKey<Schema.String>;
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly text: Schema.String;
    readonly visitorId: Schema.String;
}>;
export type ConversationsSendAMessageAsAnAgent200 = ConversationsMessage;
export declare const ConversationsSendAMessageAsAnAgent200: Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsGetAnAutomatedMessagePathParams = {
    readonly "id": string;
};
export declare const ConversationsGetAnAutomatedMessagePathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type ConversationsGetAnAutomatedMessage200 = ConversationsMessage;
export declare const ConversationsGetAnAutomatedMessage200: Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsUpdateAnAutomatedMessagePathParams = {
    readonly "id": string;
};
export declare const ConversationsUpdateAnAutomatedMessagePathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type ConversationsUpdateAnAutomatedMessageRequestJson = {
    readonly "text": string;
};
export declare const ConversationsUpdateAnAutomatedMessageRequestJson: Schema.Struct<{
    readonly text: Schema.String;
}>;
export type ConversationsUpdateAnAutomatedMessage200 = ConversationsMessage;
export declare const ConversationsUpdateAnAutomatedMessage200: Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsDeleteAnAutomatedMessagePathParams = {
    readonly "id": string;
};
export declare const ConversationsDeleteAnAutomatedMessagePathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type ConversationsDeleteAnAutomatedMessage204 = {
    readonly [x: string]: Schema.Json;
};
export declare const ConversationsDeleteAnAutomatedMessage204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ConversationsSendAnAutomatedMessageToAVisitorRequestJson = {
    readonly "agentId"?: string;
    readonly "groupId"?: string;
    readonly "text": string;
    readonly "visitorId": string;
};
export declare const ConversationsSendAnAutomatedMessageToAVisitorRequestJson: Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly text: Schema.String;
    readonly visitorId: Schema.String;
}>;
export type ConversationsSendAnAutomatedMessageToAVisitor200 = ConversationsMessage;
export declare const ConversationsSendAnAutomatedMessageToAVisitor200: Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsSetsAgentsStatusToOnlineFor23MinutesRequestJson = {
    readonly "agentEmail"?: string;
    readonly "agentId"?: string;
    readonly "agentName"?: string;
    readonly "receivedFrom"?: string;
};
export declare const ConversationsSetsAgentsStatusToOnlineFor23MinutesRequestJson: Schema.Struct<{
    readonly agentEmail: Schema.optionalKey<Schema.String>;
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
}>;
export type ConversationsSetsAgentsStatusToOnlineFor23Minutes201 = Conversations_setsAgentsStatusToOnlineFor23Minutes_Response_201;
export declare const ConversationsSetsAgentsStatusToOnlineFor23Minutes201: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ConversationsSetVisitorGroupAssignmentRequestJson = {
    readonly "groupId": Schema.Json;
};
export declare const ConversationsSetVisitorGroupAssignmentRequestJson: Schema.Struct<{
    readonly groupId: Schema.Codec<Schema.Json, Schema.Json, never, never>;
}>;
export type ConversationsSetVisitorGroupAssignment200 = Conversations_setVisitorGroupAssignment_Response_200;
export declare const ConversationsSetVisitorGroupAssignment200: Schema.Struct<{
    readonly groupId: Schema.optionalKey<Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly visitorId: Schema.optionalKey<Schema.Codec<Schema.Json, Schema.Json, never, never>>;
}>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const ConversationsGroup_base: HttpApiGroup.HttpApiGroup<"conversations", HttpApiEndpoint.HttpApiEndpoint<"deleteAMessageSentByAnAgent", "DELETE", "/conversations/messages/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteAnAutomatedMessage", "DELETE", "/conversations/pushedMessages/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAMessage", "GET", "/conversations/messages/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAnAutomatedMessage", "GET", "/conversations/pushedMessages/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendAMessageAsAnAgent", "POST", "/conversations/messages", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly agentEmail: Schema.optionalKey<Schema.String>;
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly text: Schema.String;
    readonly visitorId: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendAnAutomatedMessageToAVisitor", "POST", "/conversations/pushedMessages", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly groupId: Schema.optionalKey<Schema.String>;
    readonly text: Schema.String;
    readonly visitorId: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setVisitorGroupAssignment", "PUT", "/conversations/visitorGroup", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly groupId: Schema.Codec<Schema.Json, Schema.Json, never, never>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly groupId: Schema.optionalKey<Schema.Codec<Schema.Json, Schema.Json, never, never>>;
    readonly visitorId: Schema.optionalKey<Schema.Codec<Schema.Json, Schema.Json, never, never>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setsAgentsStatusToOnlineFor23Minutes", "POST", "/conversations/agentOnlinePing", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly agentEmail: Schema.optionalKey<Schema.String>;
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateAMessageSentByAnAgent", "PUT", "/conversations/messages/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly text: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateAnAutomatedMessage", "PUT", "/conversations/pushedMessages/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly text: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly agentId: Schema.optionalKey<Schema.String>;
    readonly agentName: Schema.optionalKey<Schema.String>;
    readonly agentUserpic: Schema.optionalKey<Schema.String>;
    readonly attachments: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>>;
    readonly bcc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly cc: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly createdAt: Schema.optionalKey<Schema.Number>;
    readonly file: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly link: Schema.optionalKey<Schema.String>;
        readonly mimeType: Schema.optionalKey<Schema.String>;
        readonly isImage: Schema.optionalKey<Schema.Boolean>;
        readonly isSticker: Schema.optionalKey<Schema.Boolean>;
        readonly isInline: Schema.optionalKey<Schema.Boolean>;
        readonly inlineId: Schema.optionalKey<Schema.String>;
        readonly size: Schema.optionalKey<Schema.Number>;
        readonly imageInfo: Schema.optionalKey<Schema.Struct<{
            readonly width: Schema.optionalKey<Schema.Number>;
            readonly height: Schema.optionalKey<Schema.Number>;
            readonly previewLink: Schema.optionalKey<Schema.String>;
        }>>;
        readonly isAllowedFileType: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly forwardedToSourceStatus: Schema.optionalKey<Schema.Struct<{
        readonly error: Schema.optionalKey<Schema.String>;
        readonly isSuccess: Schema.optionalKey<Schema.Boolean>;
    }>>;
    readonly from: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly html: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
    readonly integrations: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly isBot: Schema.optionalKey<Schema.Boolean>;
    readonly isMissed: Schema.optionalKey<Schema.Boolean>;
    readonly isMissedByVisitor: Schema.optionalKey<Schema.Boolean>;
    readonly isPushed: Schema.optionalKey<Schema.Boolean>;
    readonly isTrigger: Schema.optionalKey<Schema.Boolean>;
    readonly rawUnsafeHtml: Schema.optionalKey<Schema.String>;
    readonly receivedFrom: Schema.optionalKey<Schema.String>;
    readonly replyTo: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly sourceMessageId: Schema.optionalKey<Schema.String>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly text: Schema.optionalKey<Schema.String>;
    readonly to: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["agent", "visitor"]>>;
    readonly isSentViaJsApi: Schema.optionalKey<Schema.Boolean>;
    readonly messageType: Schema.optionalKey<Schema.String>;
    readonly isForward: Schema.optionalKey<Schema.Boolean>;
    readonly source: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly visitorId: Schema.optionalKey<Schema.String>;
}>>, never, never, never>, false>;
declare class ConversationsGroup extends ConversationsGroup_base {
}
declare const Conversations_base: HttpApi.HttpApi<"Conversations", typeof ConversationsGroup>;
export declare class Conversations extends Conversations_base {
}
export {};
