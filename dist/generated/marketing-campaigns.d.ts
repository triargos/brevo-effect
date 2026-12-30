import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type EmailCampaignsGetParametersType = "classic" | "trigger";
export declare const EmailCampaignsGetParametersType: Schema.Literals<readonly ["classic", "trigger"]>;
export type EmailCampaignsGetParametersStatus = "suspended" | "archive" | "sent" | "queued" | "draft" | "inProcess" | "inReview" | "cancelling" | "cancelled";
export declare const EmailCampaignsGetParametersStatus: Schema.Literals<readonly ["suspended", "archive", "sent", "queued", "draft", "inProcess", "inReview", "cancelling", "cancelled"]>;
export type EmailCampaignsGetParametersStatistics = "globalStats" | "linksStats" | "statsByDomain";
export declare const EmailCampaignsGetParametersStatistics: Schema.Literals<readonly ["globalStats", "linksStats", "statsByDomain"]>;
export type EmailCampaignsGetParametersSort = "asc" | "desc";
export declare const EmailCampaignsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus = "draft" | "sent" | "archive" | "queued" | "suspended" | "in_process" | "in_review" | "cancelling" | "cancelled";
export declare const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]>;
export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsType = "classic" | "trigger";
export declare const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsType: Schema.Literals<readonly ["classic", "trigger"]>;
export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDateUnit = "days" | "weeks" | "months";
export declare const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDateUnit: Schema.Literals<readonly ["days", "weeks", "months"]>;
export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDate = {
    readonly "duration"?: number;
    readonly "unit"?: EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDateUnit;
};
export declare const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDate: Schema.Struct<{
    readonly duration: Schema.optionalKey<Schema.Number>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
}>;
export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsSender = {
    readonly "email"?: string;
    readonly "id"?: number;
    readonly "name"?: string;
};
export declare const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsSender: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type GetCampaignRecipients = {
    readonly "excludedSegments"?: globalThis.ReadonlyArray<number>;
    readonly "exclusionLists": globalThis.ReadonlyArray<number>;
    readonly "lists": globalThis.ReadonlyArray<number>;
    readonly "segments"?: globalThis.ReadonlyArray<number>;
};
export declare const GetCampaignRecipients: Schema.Struct<{
    readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly exclusionLists: Schema.$Array<Schema.Number>;
    readonly lists: Schema.$Array<Schema.Number>;
    readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type GetCampaignStats = {
    readonly "appleMppOpens": number | null;
    readonly "clickers": number | null;
    readonly "complaints": number | null;
    readonly "deferred"?: number;
    readonly "delivered": number | null;
    readonly "estimatedViews"?: number;
    readonly "hardBounces": number | null;
    readonly "listId"?: number;
    readonly "opensRate": string | null;
    readonly "returnBounce"?: number;
    readonly "sent": number | null;
    readonly "softBounces": number | null;
    readonly "trackableViews": number | null;
    readonly "trackableViewsRate"?: string;
    readonly "uniqueClicks": number | null;
    readonly "uniqueViews": number | null;
    readonly "unsubscriptions": number | null;
    readonly "viewed": number | null;
};
export declare const GetCampaignStats: Schema.Struct<{
    readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly deferred: Schema.optionalKey<Schema.Number>;
    readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly estimatedViews: Schema.optionalKey<Schema.Number>;
    readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly listId: Schema.optionalKey<Schema.Number>;
    readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
    readonly returnBounce: Schema.optionalKey<Schema.Number>;
    readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
    readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
}>;
export type GetDeviceBrowserStats = {
    readonly "clickers": number;
    readonly "uniqueClicks": number;
    readonly "uniqueViews": number;
    readonly "viewed": number;
};
export declare const GetDeviceBrowserStats: Schema.Struct<{
    readonly clickers: Schema.Number;
    readonly uniqueClicks: Schema.Number;
    readonly uniqueViews: Schema.Number;
    readonly viewed: Schema.Number;
}>;
export type GetExtendedCampaignStatsStatsByDevice = {
    readonly "desktop"?: {
        readonly [x: string]: GetDeviceBrowserStats;
    };
    readonly "mobile"?: {
        readonly [x: string]: GetDeviceBrowserStats;
    };
    readonly "tablet"?: {
        readonly [x: string]: GetDeviceBrowserStats;
    };
    readonly "unknown"?: {
        readonly [x: string]: GetDeviceBrowserStats;
    };
};
export declare const GetExtendedCampaignStatsStatsByDevice: Schema.Struct<{
    readonly desktop: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
        readonly clickers: Schema.Number;
        readonly uniqueClicks: Schema.Number;
        readonly uniqueViews: Schema.Number;
        readonly viewed: Schema.Number;
    }>>>;
    readonly mobile: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
        readonly clickers: Schema.Number;
        readonly uniqueClicks: Schema.Number;
        readonly uniqueViews: Schema.Number;
        readonly viewed: Schema.Number;
    }>>>;
    readonly tablet: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
        readonly clickers: Schema.Number;
        readonly uniqueClicks: Schema.Number;
        readonly uniqueViews: Schema.Number;
        readonly viewed: Schema.Number;
    }>>>;
    readonly unknown: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
        readonly clickers: Schema.Number;
        readonly uniqueClicks: Schema.Number;
        readonly uniqueViews: Schema.Number;
        readonly viewed: Schema.Number;
    }>>>;
}>;
export type GetExtendedCampaignStats = {
    readonly "campaignStats": globalThis.ReadonlyArray<GetCampaignStats>;
    readonly "globalStats": GetCampaignStats;
    readonly "linksStats": {
        readonly [x: string]: number;
    };
    readonly "mirrorClick": number;
    readonly "remaining": number;
    readonly "statsByBrowser"?: {
        readonly [x: string]: GetDeviceBrowserStats;
    };
    readonly "statsByDevice"?: GetExtendedCampaignStatsStatsByDevice;
    readonly "statsByDomain"?: {
        readonly [x: string]: GetCampaignStats;
    };
};
export declare const GetExtendedCampaignStats: Schema.Struct<{
    readonly campaignStats: Schema.$Array<Schema.Struct<{
        readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly deferred: Schema.optionalKey<Schema.Number>;
        readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly estimatedViews: Schema.optionalKey<Schema.Number>;
        readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly listId: Schema.optionalKey<Schema.Number>;
        readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
        readonly returnBounce: Schema.optionalKey<Schema.Number>;
        readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
        readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    }>>;
    readonly globalStats: Schema.Struct<{
        readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly deferred: Schema.optionalKey<Schema.Number>;
        readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly estimatedViews: Schema.optionalKey<Schema.Number>;
        readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly listId: Schema.optionalKey<Schema.Number>;
        readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
        readonly returnBounce: Schema.optionalKey<Schema.Number>;
        readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
        readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    }>;
    readonly linksStats: Schema.$Record<Schema.String, Schema.Number>;
    readonly mirrorClick: Schema.Number;
    readonly remaining: Schema.Number;
    readonly statsByBrowser: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
        readonly clickers: Schema.Number;
        readonly uniqueClicks: Schema.Number;
        readonly uniqueViews: Schema.Number;
        readonly viewed: Schema.Number;
    }>>>;
    readonly statsByDevice: Schema.optionalKey<Schema.Struct<{
        readonly desktop: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly clickers: Schema.Number;
            readonly uniqueClicks: Schema.Number;
            readonly uniqueViews: Schema.Number;
            readonly viewed: Schema.Number;
        }>>>;
        readonly mobile: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly clickers: Schema.Number;
            readonly uniqueClicks: Schema.Number;
            readonly uniqueViews: Schema.Number;
            readonly viewed: Schema.Number;
        }>>>;
        readonly tablet: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly clickers: Schema.Number;
            readonly uniqueClicks: Schema.Number;
            readonly uniqueViews: Schema.Number;
            readonly viewed: Schema.Number;
        }>>>;
        readonly unknown: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly clickers: Schema.Number;
            readonly uniqueClicks: Schema.Number;
            readonly uniqueViews: Schema.Number;
            readonly viewed: Schema.Number;
        }>>>;
    }>>;
    readonly statsByDomain: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
        readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly deferred: Schema.optionalKey<Schema.Number>;
        readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly estimatedViews: Schema.optionalKey<Schema.Number>;
        readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly listId: Schema.optionalKey<Schema.Number>;
        readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
        readonly returnBounce: Schema.optionalKey<Schema.Number>;
        readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
        readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
    }>>>;
}>;
export type EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems = {
    readonly "attachmentFile"?: string;
    readonly "abTesting"?: boolean;
    readonly "id": number;
    readonly "name": string;
    readonly "previewText"?: string;
    readonly "scheduledAt"?: string;
    readonly "sendAtBestTime"?: boolean;
    readonly "splitRule"?: number;
    readonly "status": EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus;
    readonly "subject"?: string;
    readonly "subjectA"?: string;
    readonly "subjectB"?: string;
    readonly "type": EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsType;
    readonly "winnerCriteria"?: string;
    readonly "winnerDelay"?: number;
    readonly "attachmentUrl"?: string;
    readonly "createdAt": string;
    readonly "emailExpirationDate"?: EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsEmailExpirationDate;
    readonly "footer": string;
    readonly "header": string;
    readonly "htmlContent": string;
    readonly "inlineImageActivation"?: boolean;
    readonly "mirrorActive"?: boolean;
    readonly "modifiedAt": string;
    readonly "recurring"?: boolean;
    readonly "replyTo": string;
    readonly "returnBounce"?: number;
    readonly "sender": EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsSender;
    readonly "sentDate"?: string;
    readonly "shareLink"?: string;
    readonly "tag"?: string;
    readonly "tags"?: globalThis.ReadonlyArray<string>;
    readonly "testSent": boolean;
    readonly "toField"?: string;
    readonly "utmCampaignValue"?: string;
    readonly "utmContent"?: string;
    readonly "utmID"?: number;
    readonly "utmId"?: string;
    readonly "utmMedium"?: string;
    readonly "utmSource"?: string;
    readonly "utmTerm"?: string;
    readonly "recipients": GetCampaignRecipients;
    readonly "statistics": GetExtendedCampaignStats;
};
export declare const EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems: Schema.Struct<{
    readonly attachmentFile: Schema.optionalKey<Schema.String>;
    readonly abTesting: Schema.optionalKey<Schema.Boolean>;
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
    readonly splitRule: Schema.optionalKey<Schema.Int>;
    readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly subjectA: Schema.optionalKey<Schema.String>;
    readonly subjectB: Schema.optionalKey<Schema.String>;
    readonly type: Schema.Literals<readonly ["classic", "trigger"]>;
    readonly winnerCriteria: Schema.optionalKey<Schema.String>;
    readonly winnerDelay: Schema.optionalKey<Schema.Int>;
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.String;
    readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
        readonly duration: Schema.optionalKey<Schema.Number>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
    }>>;
    readonly footer: Schema.String;
    readonly header: Schema.String;
    readonly htmlContent: Schema.String;
    readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
    readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
    readonly modifiedAt: Schema.String;
    readonly recurring: Schema.optionalKey<Schema.Boolean>;
    readonly replyTo: Schema.String;
    readonly returnBounce: Schema.optionalKey<Schema.Number>;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly sentDate: Schema.optionalKey<Schema.String>;
    readonly shareLink: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly testSent: Schema.Boolean;
    readonly toField: Schema.optionalKey<Schema.String>;
    readonly utmCampaignValue: Schema.optionalKey<Schema.String>;
    readonly utmContent: Schema.optionalKey<Schema.String>;
    readonly utmID: Schema.optionalKey<Schema.Number>;
    readonly utmId: Schema.optionalKey<Schema.String>;
    readonly utmMedium: Schema.optionalKey<Schema.String>;
    readonly utmSource: Schema.optionalKey<Schema.String>;
    readonly utmTerm: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly exclusionLists: Schema.$Array<Schema.Number>;
        readonly lists: Schema.$Array<Schema.Number>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>;
    readonly statistics: Schema.Struct<{
        readonly campaignStats: Schema.$Array<Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>>;
        readonly globalStats: Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>;
        readonly linksStats: Schema.$Record<Schema.String, Schema.Number>;
        readonly mirrorClick: Schema.Number;
        readonly remaining: Schema.Number;
        readonly statsByBrowser: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly clickers: Schema.Number;
            readonly uniqueClicks: Schema.Number;
            readonly uniqueViews: Schema.Number;
            readonly viewed: Schema.Number;
        }>>>;
        readonly statsByDevice: Schema.optionalKey<Schema.Struct<{
            readonly desktop: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly mobile: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly tablet: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly unknown: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
        }>>;
        readonly statsByDomain: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>>>;
    }>;
}>;
export type Email_Campaigns_getEmailCampaigns_Response_200 = {
    readonly "campaigns"?: globalThis.ReadonlyArray<EmailCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems>;
    readonly "count"?: number;
};
export declare const Email_Campaigns_getEmailCampaigns_Response_200: Schema.Struct<{
    readonly campaigns: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly attachmentFile: Schema.optionalKey<Schema.String>;
        readonly abTesting: Schema.optionalKey<Schema.Boolean>;
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly previewText: Schema.optionalKey<Schema.String>;
        readonly scheduledAt: Schema.optionalKey<Schema.String>;
        readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
        readonly splitRule: Schema.optionalKey<Schema.Int>;
        readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly subjectA: Schema.optionalKey<Schema.String>;
        readonly subjectB: Schema.optionalKey<Schema.String>;
        readonly type: Schema.Literals<readonly ["classic", "trigger"]>;
        readonly winnerCriteria: Schema.optionalKey<Schema.String>;
        readonly winnerDelay: Schema.optionalKey<Schema.Int>;
        readonly attachmentUrl: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.String;
        readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
            readonly duration: Schema.optionalKey<Schema.Number>;
            readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
        }>>;
        readonly footer: Schema.String;
        readonly header: Schema.String;
        readonly htmlContent: Schema.String;
        readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
        readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
        readonly modifiedAt: Schema.String;
        readonly recurring: Schema.optionalKey<Schema.Boolean>;
        readonly replyTo: Schema.String;
        readonly returnBounce: Schema.optionalKey<Schema.Number>;
        readonly sender: Schema.Struct<{
            readonly email: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>;
        readonly sentDate: Schema.optionalKey<Schema.String>;
        readonly shareLink: Schema.optionalKey<Schema.String>;
        readonly tag: Schema.optionalKey<Schema.String>;
        readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly testSent: Schema.Boolean;
        readonly toField: Schema.optionalKey<Schema.String>;
        readonly utmCampaignValue: Schema.optionalKey<Schema.String>;
        readonly utmContent: Schema.optionalKey<Schema.String>;
        readonly utmID: Schema.optionalKey<Schema.Number>;
        readonly utmId: Schema.optionalKey<Schema.String>;
        readonly utmMedium: Schema.optionalKey<Schema.String>;
        readonly utmSource: Schema.optionalKey<Schema.String>;
        readonly utmTerm: Schema.optionalKey<Schema.String>;
        readonly recipients: Schema.Struct<{
            readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
            readonly exclusionLists: Schema.$Array<Schema.Number>;
            readonly lists: Schema.$Array<Schema.Number>;
            readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        }>;
        readonly statistics: Schema.Struct<{
            readonly campaignStats: Schema.$Array<Schema.Struct<{
                readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly deferred: Schema.optionalKey<Schema.Number>;
                readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly estimatedViews: Schema.optionalKey<Schema.Number>;
                readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly listId: Schema.optionalKey<Schema.Number>;
                readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
                readonly returnBounce: Schema.optionalKey<Schema.Number>;
                readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
                readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            }>>;
            readonly globalStats: Schema.Struct<{
                readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly deferred: Schema.optionalKey<Schema.Number>;
                readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly estimatedViews: Schema.optionalKey<Schema.Number>;
                readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly listId: Schema.optionalKey<Schema.Number>;
                readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
                readonly returnBounce: Schema.optionalKey<Schema.Number>;
                readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
                readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            }>;
            readonly linksStats: Schema.$Record<Schema.String, Schema.Number>;
            readonly mirrorClick: Schema.Number;
            readonly remaining: Schema.Number;
            readonly statsByBrowser: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly statsByDevice: Schema.optionalKey<Schema.Struct<{
                readonly desktop: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
                readonly mobile: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
                readonly tablet: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
                readonly unknown: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
            }>>;
            readonly statsByDomain: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly deferred: Schema.optionalKey<Schema.Number>;
                readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly estimatedViews: Schema.optionalKey<Schema.Number>;
                readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly listId: Schema.optionalKey<Schema.Number>;
                readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
                readonly returnBounce: Schema.optionalKey<Schema.Number>;
                readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
                readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            }>>>;
        }>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>;
export type EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit = "days" | "weeks" | "months";
export declare const EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit: Schema.Literals<readonly ["days", "weeks", "months"]>;
export type EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDate = {
    readonly "duration"?: number;
    readonly "unit"?: EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit;
};
export declare const EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDate: Schema.Struct<{
    readonly duration: Schema.optionalKey<Schema.Number>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
}>;
export type EmailCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients = {
    readonly "exclusionListIds"?: globalThis.ReadonlyArray<number>;
    readonly "exclusionSegmentIds"?: globalThis.ReadonlyArray<number>;
    readonly "listIds"?: globalThis.ReadonlyArray<number>;
    readonly "segmentIds"?: globalThis.ReadonlyArray<number>;
};
export declare const EmailCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients: Schema.Struct<{
    readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly exclusionSegmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly segmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type EmailCampaignsPostRequestBodyContentApplicationJsonSchemaSender = {
    readonly "email"?: string;
    readonly "id"?: number;
    readonly "name"?: string;
};
export declare const EmailCampaignsPostRequestBodyContentApplicationJsonSchemaSender: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type EmailCampaignsPostRequestBodyContentApplicationJsonSchemaWinnerCriteria = "open" | "click";
export declare const EmailCampaignsPostRequestBodyContentApplicationJsonSchemaWinnerCriteria: Schema.Literals<readonly ["open", "click"]>;
export type Email_Campaigns_createEmailCampaign_Response_201 = {
    readonly "id": number;
};
export declare const Email_Campaigns_createEmailCampaign_Response_201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type EmailCampaignsCampaignIdGetParametersStatistics = "globalStats" | "linksStats" | "statsByDomain" | "statsByDevice" | "statsByBrowser";
export declare const EmailCampaignsCampaignIdGetParametersStatistics: Schema.Literals<readonly ["globalStats", "linksStats", "statsByDomain", "statsByDevice", "statsByBrowser"]>;
export type EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus = "draft" | "sent" | "archive" | "queued" | "suspended" | "in_process" | "in_review" | "cancelling" | "cancelled";
export declare const EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]>;
export type EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaType = "classic" | "trigger";
export declare const EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaType: Schema.Literals<readonly ["classic", "trigger"]>;
export type EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDateUnit = "days" | "weeks" | "months";
export declare const EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDateUnit: Schema.Literals<readonly ["days", "weeks", "months"]>;
export type EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDate = {
    readonly "duration"?: number;
    readonly "unit"?: EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDateUnit;
};
export declare const EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDate: Schema.Struct<{
    readonly duration: Schema.optionalKey<Schema.Number>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
}>;
export type EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaSender = {
    readonly "email"?: string;
    readonly "id"?: number;
    readonly "name"?: string;
};
export declare const EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaSender: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type Email_Campaigns_getEmailCampaign_Response_200 = {
    readonly "attachmentFile"?: string;
    readonly "abTesting"?: boolean;
    readonly "id": number;
    readonly "name": string;
    readonly "previewText"?: string;
    readonly "scheduledAt"?: string;
    readonly "sendAtBestTime"?: boolean;
    readonly "splitRule"?: number;
    readonly "status": EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus;
    readonly "subject"?: string;
    readonly "subjectA"?: string;
    readonly "subjectB"?: string;
    readonly "type": EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaType;
    readonly "winnerCriteria"?: string;
    readonly "winnerDelay"?: number;
    readonly "attachmentUrl"?: string;
    readonly "createdAt": string;
    readonly "emailExpirationDate"?: EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaEmailExpirationDate;
    readonly "footer": string;
    readonly "header": string;
    readonly "htmlContent": string;
    readonly "inlineImageActivation"?: boolean;
    readonly "mirrorActive"?: boolean;
    readonly "modifiedAt": string;
    readonly "recurring"?: boolean;
    readonly "replyTo": string;
    readonly "returnBounce"?: number;
    readonly "sender": EmailCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaSender;
    readonly "sentDate"?: string;
    readonly "shareLink"?: string;
    readonly "tag"?: string;
    readonly "tags"?: globalThis.ReadonlyArray<string>;
    readonly "testSent": boolean;
    readonly "toField"?: string;
    readonly "utmCampaignValue"?: string;
    readonly "utmContent"?: string;
    readonly "utmID"?: number;
    readonly "utmId"?: string;
    readonly "utmMedium"?: string;
    readonly "utmSource"?: string;
    readonly "utmTerm"?: string;
    readonly "recipients": GetCampaignRecipients;
    readonly "statistics": GetExtendedCampaignStats;
};
export declare const Email_Campaigns_getEmailCampaign_Response_200: Schema.Struct<{
    readonly attachmentFile: Schema.optionalKey<Schema.String>;
    readonly abTesting: Schema.optionalKey<Schema.Boolean>;
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
    readonly splitRule: Schema.optionalKey<Schema.Int>;
    readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly subjectA: Schema.optionalKey<Schema.String>;
    readonly subjectB: Schema.optionalKey<Schema.String>;
    readonly type: Schema.Literals<readonly ["classic", "trigger"]>;
    readonly winnerCriteria: Schema.optionalKey<Schema.String>;
    readonly winnerDelay: Schema.optionalKey<Schema.Int>;
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.String;
    readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
        readonly duration: Schema.optionalKey<Schema.Number>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
    }>>;
    readonly footer: Schema.String;
    readonly header: Schema.String;
    readonly htmlContent: Schema.String;
    readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
    readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
    readonly modifiedAt: Schema.String;
    readonly recurring: Schema.optionalKey<Schema.Boolean>;
    readonly replyTo: Schema.String;
    readonly returnBounce: Schema.optionalKey<Schema.Number>;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly sentDate: Schema.optionalKey<Schema.String>;
    readonly shareLink: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly testSent: Schema.Boolean;
    readonly toField: Schema.optionalKey<Schema.String>;
    readonly utmCampaignValue: Schema.optionalKey<Schema.String>;
    readonly utmContent: Schema.optionalKey<Schema.String>;
    readonly utmID: Schema.optionalKey<Schema.Number>;
    readonly utmId: Schema.optionalKey<Schema.String>;
    readonly utmMedium: Schema.optionalKey<Schema.String>;
    readonly utmSource: Schema.optionalKey<Schema.String>;
    readonly utmTerm: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly exclusionLists: Schema.$Array<Schema.Number>;
        readonly lists: Schema.$Array<Schema.Number>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>;
    readonly statistics: Schema.Struct<{
        readonly campaignStats: Schema.$Array<Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>>;
        readonly globalStats: Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>;
        readonly linksStats: Schema.$Record<Schema.String, Schema.Number>;
        readonly mirrorClick: Schema.Number;
        readonly remaining: Schema.Number;
        readonly statsByBrowser: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly clickers: Schema.Number;
            readonly uniqueClicks: Schema.Number;
            readonly uniqueViews: Schema.Number;
            readonly viewed: Schema.Number;
        }>>>;
        readonly statsByDevice: Schema.optionalKey<Schema.Struct<{
            readonly desktop: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly mobile: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly tablet: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly unknown: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
        }>>;
        readonly statsByDomain: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>>>;
    }>;
}>;
export type EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit = "days" | "weeks" | "months";
export declare const EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit: Schema.Literals<readonly ["days", "weeks", "months"]>;
export type EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDate = {
    readonly "duration"?: number;
    readonly "unit"?: EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDateUnit;
};
export declare const EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDate: Schema.Struct<{
    readonly duration: Schema.optionalKey<Schema.Number>;
    readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
}>;
export type EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients = {
    readonly "exclusionListIds"?: globalThis.ReadonlyArray<number>;
    readonly "exclusionSegmentIds"?: globalThis.ReadonlyArray<number>;
    readonly "listIds"?: globalThis.ReadonlyArray<number>;
    readonly "segmentIds"?: globalThis.ReadonlyArray<number>;
};
export declare const EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients: Schema.Struct<{
    readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly exclusionSegmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly segmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaSender = {
    readonly "email"?: string;
    readonly "id"?: number;
    readonly "name"?: string;
};
export declare const EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaSender: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaWinnerCriteria = "open" | "click";
export declare const EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaWinnerCriteria: Schema.Literals<readonly ["open", "click"]>;
export type SendTestEmail = {
    readonly "emailTo"?: globalThis.ReadonlyArray<string>;
};
export declare const SendTestEmail: Schema.Struct<{
    readonly emailTo: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type UpdateCampaignStatusStatus = "suspended" | "archive" | "darchive" | "sent" | "queued" | "replicate" | "replicateTemplate" | "cancel" | "draft";
export declare const UpdateCampaignStatusStatus: Schema.Literals<readonly ["suspended", "archive", "darchive", "sent", "queued", "replicate", "replicateTemplate", "cancel", "draft"]>;
export type UpdateCampaignStatus = {
    readonly "status"?: UpdateCampaignStatusStatus;
};
export declare const UpdateCampaignStatus: Schema.Struct<{
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["suspended", "archive", "darchive", "sent", "queued", "replicate", "replicateTemplate", "cancel", "draft"]>>;
}>;
export type Email_Campaigns_getSharedTemplateUrl_Response_200 = {
    readonly "sharedUrl": string;
};
export declare const Email_Campaigns_getSharedTemplateUrl_Response_200: Schema.Struct<{
    readonly sharedUrl: Schema.String;
}>;
export type EmailCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType = "all" | "nonClickers" | "nonOpeners" | "clickers" | "openers" | "softBounces" | "hardBounces" | "unsubscribed";
export declare const EmailCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType: Schema.Literals<readonly ["all", "nonClickers", "nonOpeners", "clickers", "openers", "softBounces", "hardBounces", "unsubscribed"]>;
export type Email_Campaigns_emailExportRecipients_Response_202 = {
    readonly "processId": number;
};
export declare const Email_Campaigns_emailExportRecipients_Response_202: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type SendReportEmail = {
    readonly "body": string;
    readonly "to": globalThis.ReadonlyArray<string>;
};
export declare const SendReportEmail: Schema.Struct<{
    readonly body: Schema.String;
    readonly to: Schema.$Array<Schema.String>;
}>;
export type SendReportLanguage = "fr" | "es" | "pt" | "it" | "de" | "en";
export declare const SendReportLanguage: Schema.Literals<readonly ["fr", "es", "pt", "it", "de", "en"]>;
export type SendReport = {
    readonly "email": SendReportEmail;
    readonly "language"?: SendReportLanguage;
};
export declare const SendReport: Schema.Struct<{
    readonly email: Schema.Struct<{
        readonly body: Schema.String;
        readonly to: Schema.$Array<Schema.String>;
    }>;
    readonly language: Schema.optionalKey<Schema.suspend<Schema.Codec<SendReportLanguage, SendReportLanguage, never, never>>>;
}>;
export type AbTestVersionClicksItems = {
    readonly "clickRate": string;
    readonly "clicksCount": number;
    readonly "link": string;
};
export declare const AbTestVersionClicksItems: Schema.Struct<{
    readonly clickRate: Schema.String;
    readonly clicksCount: Schema.Number;
    readonly link: Schema.String;
}>;
export type AbTestVersionClicks = globalThis.ReadonlyArray<AbTestVersionClicksItems>;
export declare const AbTestVersionClicks: Schema.$Array<Schema.Struct<{
    readonly clickRate: Schema.String;
    readonly clicksCount: Schema.Number;
    readonly link: Schema.String;
}>>;
export type EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaClickedLinks = {
    readonly "Version A": AbTestVersionClicks;
    readonly "Version B": AbTestVersionClicks;
};
export declare const EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaClickedLinks: Schema.Struct<{
    readonly "Version A": Schema.$Array<Schema.Struct<{
        readonly clickRate: Schema.String;
        readonly clicksCount: Schema.Number;
        readonly link: Schema.String;
    }>>;
    readonly "Version B": Schema.$Array<Schema.Struct<{
        readonly clickRate: Schema.String;
        readonly clicksCount: Schema.Number;
        readonly link: Schema.String;
    }>>;
}>;
export type AbTestVersionStats = {
    readonly "Version A": string;
    readonly "Version B": string;
};
export declare const AbTestVersionStats: Schema.Struct<{
    readonly "Version A": Schema.String;
    readonly "Version B": Schema.String;
}>;
export type EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaStatistics = {
    readonly "clicks": AbTestVersionStats;
    readonly "complaints": AbTestVersionStats;
    readonly "hardBounces": AbTestVersionStats;
    readonly "openers": AbTestVersionStats;
    readonly "softBounces": AbTestVersionStats;
    readonly "unsubscribed": AbTestVersionStats;
};
export declare const EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaStatistics: Schema.Struct<{
    readonly clicks: Schema.Struct<{
        readonly "Version A": Schema.String;
        readonly "Version B": Schema.String;
    }>;
    readonly complaints: Schema.Struct<{
        readonly "Version A": Schema.String;
        readonly "Version B": Schema.String;
    }>;
    readonly hardBounces: Schema.Struct<{
        readonly "Version A": Schema.String;
        readonly "Version B": Schema.String;
    }>;
    readonly openers: Schema.Struct<{
        readonly "Version A": Schema.String;
        readonly "Version B": Schema.String;
    }>;
    readonly softBounces: Schema.Struct<{
        readonly "Version A": Schema.String;
        readonly "Version B": Schema.String;
    }>;
    readonly unsubscribed: Schema.Struct<{
        readonly "Version A": Schema.String;
        readonly "Version B": Schema.String;
    }>;
}>;
export type EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningCriteria = "Open" | "Click";
export declare const EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningCriteria: Schema.Literals<readonly ["Open", "Click"]>;
export type EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningVersion = "notAvailable" | "pending" | "tie" | "A" | "B";
export declare const EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningVersion: Schema.Literals<readonly ["notAvailable", "pending", "tie", "A", "B"]>;
export type Email_Campaigns_getAbTestCampaignResult_Response_200 = {
    readonly "clickRate"?: string;
    readonly "clickedLinks"?: EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaClickedLinks;
    readonly "openRate"?: string;
    readonly "statistics"?: EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaStatistics;
    readonly "winningCriteria"?: EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningCriteria;
    readonly "winningSubjectLine"?: string;
    readonly "winningVersion"?: EmailCampaignsCampaignIdAbTestCampaignResultGetResponsesContentApplicationJsonSchemaWinningVersion;
    readonly "winningVersionRate"?: string;
};
export declare const Email_Campaigns_getAbTestCampaignResult_Response_200: Schema.Struct<{
    readonly clickRate: Schema.optionalKey<Schema.String>;
    readonly clickedLinks: Schema.optionalKey<Schema.Struct<{
        readonly "Version A": Schema.$Array<Schema.Struct<{
            readonly clickRate: Schema.String;
            readonly clicksCount: Schema.Number;
            readonly link: Schema.String;
        }>>;
        readonly "Version B": Schema.$Array<Schema.Struct<{
            readonly clickRate: Schema.String;
            readonly clicksCount: Schema.Number;
            readonly link: Schema.String;
        }>>;
    }>>;
    readonly openRate: Schema.optionalKey<Schema.String>;
    readonly statistics: Schema.optionalKey<Schema.Struct<{
        readonly clicks: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly complaints: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly hardBounces: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly openers: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly softBounces: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly unsubscribed: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
    }>>;
    readonly winningCriteria: Schema.optionalKey<Schema.Literals<readonly ["Open", "Click"]>>;
    readonly winningSubjectLine: Schema.optionalKey<Schema.String>;
    readonly winningVersion: Schema.optionalKey<Schema.Literals<readonly ["notAvailable", "pending", "tie", "A", "B"]>>;
    readonly winningVersionRate: Schema.optionalKey<Schema.String>;
}>;
export type Email_Campaigns_uploadImageToGallery_Response_201 = {
    readonly "url"?: string;
};
export declare const Email_Campaigns_uploadImageToGallery_Response_201: Schema.Struct<{
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsRole = "paragraph" | "headings";
export declare const BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsRole: Schema.Literals<readonly ["paragraph", "headings"]>;
export type BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsType = "standard" | "webfont" | "custom";
export declare const BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsType: Schema.Literals<readonly ["standard", "webfont", "custom"]>;
export type BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItems = {
    readonly "name"?: string;
    readonly "role"?: BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsRole;
    readonly "type"?: BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItemsType;
    readonly "fallback"?: string;
    readonly "id"?: string;
};
export declare const BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItems: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly role: Schema.optionalKey<Schema.Literals<readonly ["paragraph", "headings"]>>;
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["standard", "webfont", "custom"]>>;
    readonly fallback: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaLinksItems = {
    readonly "id"?: string;
    readonly "name"?: string;
    readonly "url"?: string;
    readonly "title"?: string;
    readonly "thumbnailUrl"?: string;
};
export declare const BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaLinksItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly url: Schema.optionalKey<Schema.String>;
    readonly title: Schema.optionalKey<Schema.String>;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
}>;
export type BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaIconsItems = {
    readonly "id"?: string;
    readonly "title"?: string;
    readonly "thumbnailUrl"?: string;
};
export declare const BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaIconsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly title: Schema.optionalKey<Schema.String>;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
}>;
export type BrandingBrandGetResponsesContentApplicationJsonSchemaBranding = {
    readonly "name"?: string;
    readonly "domain"?: string;
    readonly "description"?: string;
    readonly "logo"?: string;
    readonly "colors"?: globalThis.ReadonlyArray<string>;
    readonly "fonts"?: globalThis.ReadonlyArray<BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingFontsItems>;
    readonly "socialMediaLinks"?: globalThis.ReadonlyArray<BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaLinksItems>;
    readonly "socialMediaIcons"?: globalThis.ReadonlyArray<BrandingBrandGetResponsesContentApplicationJsonSchemaBrandingSocialMediaIconsItems>;
    readonly "fetched"?: boolean;
    readonly "updatedAt"?: string;
};
export declare const BrandingBrandGetResponsesContentApplicationJsonSchemaBranding: Schema.Struct<{
    readonly name: Schema.optionalKey<Schema.String>;
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly logo: Schema.optionalKey<Schema.String>;
    readonly colors: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly fonts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly role: Schema.optionalKey<Schema.Literals<readonly ["paragraph", "headings"]>>;
        readonly type: Schema.optionalKey<Schema.Literals<readonly ["standard", "webfont", "custom"]>>;
        readonly fallback: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly socialMediaLinks: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly url: Schema.optionalKey<Schema.String>;
        readonly title: Schema.optionalKey<Schema.String>;
        readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly socialMediaIcons: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly title: Schema.optionalKey<Schema.String>;
        readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly fetched: Schema.optionalKey<Schema.Boolean>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Branding_getBrand_Response_200 = {
    readonly "website"?: string;
    readonly "branding"?: BrandingBrandGetResponsesContentApplicationJsonSchemaBranding;
};
export declare const Branding_getBrand_Response_200: Schema.Struct<{
    readonly website: Schema.optionalKey<Schema.String>;
    readonly branding: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly domain: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly logo: Schema.optionalKey<Schema.String>;
        readonly colors: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly fonts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly name: Schema.optionalKey<Schema.String>;
            readonly role: Schema.optionalKey<Schema.Literals<readonly ["paragraph", "headings"]>>;
            readonly type: Schema.optionalKey<Schema.Literals<readonly ["standard", "webfont", "custom"]>>;
            readonly fallback: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly socialMediaLinks: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly url: Schema.optionalKey<Schema.String>;
            readonly title: Schema.optionalKey<Schema.String>;
            readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly socialMediaIcons: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly title: Schema.optionalKey<Schema.String>;
            readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly fetched: Schema.optionalKey<Schema.Boolean>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type BrandingBrandPostRequestBodyContentApplicationJsonSchemaPartialUpdateField = "logo" | "colors" | "socialMediaLinks" | "fonts";
export declare const BrandingBrandPostRequestBodyContentApplicationJsonSchemaPartialUpdateField: Schema.Literals<readonly ["logo", "colors", "socialMediaLinks", "fonts"]>;
export type BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsRole = "paragraph" | "headings";
export declare const BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsRole: Schema.Literals<readonly ["paragraph", "headings"]>;
export type BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsType = "standard" | "webfont" | "custom";
export declare const BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsType: Schema.Literals<readonly ["standard", "webfont", "custom"]>;
export type BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItems = {
    readonly "name": string;
    readonly "role": BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsRole;
    readonly "type": BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItemsType;
    readonly "fallback"?: string;
    readonly "id"?: string;
};
export declare const BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItems: Schema.Struct<{
    readonly name: Schema.String;
    readonly role: Schema.Literals<readonly ["paragraph", "headings"]>;
    readonly type: Schema.Literals<readonly ["standard", "webfont", "custom"]>;
    readonly fallback: Schema.optionalKey<Schema.String>;
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type BrandingBrandPostRequestBodyContentApplicationJsonSchemaSocialMediaLinksItems = {
    readonly "id"?: string;
    readonly "name": string;
    readonly "url": string;
};
export declare const BrandingBrandPostRequestBodyContentApplicationJsonSchemaSocialMediaLinksItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly name: Schema.String;
    readonly url: Schema.String;
}>;
export type Branding_updateBrand_Response_200 = {
    readonly "message"?: string;
};
export declare const Branding_updateBrand_Response_200: Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
}>;
export type BrandingBrandFetchPostResponsesContentApplicationJsonSchemaBranding = {
    readonly [x: string]: Schema.Json;
};
export declare const BrandingBrandFetchPostResponsesContentApplicationJsonSchemaBranding: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Branding_fetchBrandFromWebsite_Response_200 = {
    readonly "domain"?: string;
    readonly "branding"?: BrandingBrandFetchPostResponsesContentApplicationJsonSchemaBranding;
};
export declare const Branding_fetchBrandFromWebsite_Response_200: Schema.Struct<{
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly branding: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
}>;
export type Branding_updateBrandWebsite_Response_200 = {
    readonly "message"?: string;
};
export declare const Branding_updateBrandWebsite_Response_200: Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
}>;
export type BrandingSocialIconsGetResponsesContentApplicationJsonSchemaSocialMediaIconsItems = {
    readonly "id"?: string;
    readonly "title"?: string;
    readonly "thumbnailUrl"?: string;
};
export declare const BrandingSocialIconsGetResponsesContentApplicationJsonSchemaSocialMediaIconsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly title: Schema.optionalKey<Schema.String>;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
}>;
export type Branding_getSocialIcons_Response_200 = {
    readonly "socialMediaIcons"?: globalThis.ReadonlyArray<BrandingSocialIconsGetResponsesContentApplicationJsonSchemaSocialMediaIconsItems>;
};
export declare const Branding_getSocialIcons_Response_200: Schema.Struct<{
    readonly socialMediaIcons: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly title: Schema.optionalKey<Schema.String>;
        readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type Branding_upsertSocialIcon_Response_200 = {
    readonly "id"?: string;
    readonly "title"?: string;
    readonly "thumbnailUrl"?: string;
};
export declare const Branding_upsertSocialIcon_Response_200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly title: Schema.optionalKey<Schema.String>;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
}>;
export type SmsCampaignsGetParametersStatus = "suspended" | "archive" | "sent" | "queued" | "draft" | "inProcess";
export declare const SmsCampaignsGetParametersStatus: Schema.Literals<readonly ["suspended", "archive", "sent", "queued", "draft", "inProcess"]>;
export type SmsCampaignsGetParametersSort = "asc" | "desc";
export declare const SmsCampaignsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus = "draft" | "sent" | "archive" | "queued" | "suspended" | "inProcess";
export declare const SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "inProcess"]>;
export type GetSmsCampaignStats = {
    readonly "answered": number;
    readonly "delivered": number;
    readonly "hardBounces": number;
    readonly "processing": number;
    readonly "sent": number;
    readonly "softBounces": number;
    readonly "unsubscriptions": number;
};
export declare const GetSmsCampaignStats: Schema.Struct<{
    readonly answered: Schema.Number;
    readonly delivered: Schema.Number;
    readonly hardBounces: Schema.Number;
    readonly processing: Schema.Number;
    readonly sent: Schema.Number;
    readonly softBounces: Schema.Number;
    readonly unsubscriptions: Schema.Number;
}>;
export type SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems = {
    readonly "content": string;
    readonly "createdAt": string;
    readonly "id": number;
    readonly "modifiedAt": string;
    readonly "name": string;
    readonly "organisationPrefix"?: string;
    readonly "scheduledAt"?: string;
    readonly "sender": string;
    readonly "sentDate"?: string;
    readonly "status": SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsStatus;
    readonly "unsubscribeInstruction"?: string;
    readonly "recipients": GetCampaignRecipients;
    readonly "statistics": GetSmsCampaignStats;
};
export declare const SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems: Schema.Struct<{
    readonly content: Schema.String;
    readonly createdAt: Schema.String;
    readonly id: Schema.Number;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.String;
    readonly sentDate: Schema.optionalKey<Schema.String>;
    readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "inProcess"]>;
    readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly exclusionLists: Schema.$Array<Schema.Number>;
        readonly lists: Schema.$Array<Schema.Number>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>;
    readonly statistics: Schema.Struct<{
        readonly answered: Schema.Number;
        readonly delivered: Schema.Number;
        readonly hardBounces: Schema.Number;
        readonly processing: Schema.Number;
        readonly sent: Schema.Number;
        readonly softBounces: Schema.Number;
        readonly unsubscriptions: Schema.Number;
    }>;
}>;
export type SMS_Campaigns_getSmsCampaigns_Response_200 = {
    readonly "campaigns"?: globalThis.ReadonlyArray<SmsCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems>;
    readonly "count"?: number;
};
export declare const SMS_Campaigns_getSmsCampaigns_Response_200: Schema.Struct<{
    readonly campaigns: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly content: Schema.String;
        readonly createdAt: Schema.String;
        readonly id: Schema.Number;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly organisationPrefix: Schema.optionalKey<Schema.String>;
        readonly scheduledAt: Schema.optionalKey<Schema.String>;
        readonly sender: Schema.String;
        readonly sentDate: Schema.optionalKey<Schema.String>;
        readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "inProcess"]>;
        readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
        readonly recipients: Schema.Struct<{
            readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
            readonly exclusionLists: Schema.$Array<Schema.Number>;
            readonly lists: Schema.$Array<Schema.Number>;
            readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        }>;
        readonly statistics: Schema.Struct<{
            readonly answered: Schema.Number;
            readonly delivered: Schema.Number;
            readonly hardBounces: Schema.Number;
            readonly processing: Schema.Number;
            readonly sent: Schema.Number;
            readonly softBounces: Schema.Number;
            readonly unsubscriptions: Schema.Number;
        }>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>;
export type SmsCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients = {
    readonly "exclusionListIds"?: globalThis.ReadonlyArray<number>;
    readonly "listIds": globalThis.ReadonlyArray<number>;
};
export declare const SmsCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients: Schema.Struct<{
    readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly listIds: Schema.$Array<Schema.Number>;
}>;
export type SMS_Campaigns_createSmsCampaign_Response_201 = {
    readonly "id": number;
};
export declare const SMS_Campaigns_createSmsCampaign_Response_201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus = "draft" | "sent" | "archive" | "queued" | "suspended" | "inProcess";
export declare const SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "inProcess"]>;
export type SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsExclusionListsItems = {
    readonly "id"?: number;
    readonly "name"?: string;
};
export declare const SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsExclusionListsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsListsItems = {
    readonly "id"?: number;
    readonly "name"?: string;
};
export declare const SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsListsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.Number>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients = {
    readonly "exclusionLists"?: globalThis.ReadonlyArray<SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsExclusionListsItems>;
    readonly "lists"?: globalThis.ReadonlyArray<SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipientsListsItems>;
};
export declare const SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients: Schema.Struct<{
    readonly exclusionLists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly lists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type SMS_Campaigns_getSmsCampaign_Response_200 = {
    readonly "content": string;
    readonly "createdAt": string;
    readonly "id": number;
    readonly "modifiedAt": string;
    readonly "name": string;
    readonly "organisationPrefix"?: string;
    readonly "scheduledAt"?: string;
    readonly "sender": string;
    readonly "sentDate"?: string;
    readonly "status": SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaStatus;
    readonly "unsubscribeInstruction"?: string;
    readonly "recipients": SmsCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients;
    readonly "statistics": GetSmsCampaignStats;
    readonly "tags"?: globalThis.ReadonlyArray<string>;
};
export declare const SMS_Campaigns_getSmsCampaign_Response_200: Schema.Struct<{
    readonly content: Schema.String;
    readonly createdAt: Schema.String;
    readonly id: Schema.Number;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.String;
    readonly sentDate: Schema.optionalKey<Schema.String>;
    readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "inProcess"]>;
    readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly exclusionLists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly lists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
    }>;
    readonly statistics: Schema.Struct<{
        readonly answered: Schema.Number;
        readonly delivered: Schema.Number;
        readonly hardBounces: Schema.Number;
        readonly processing: Schema.Number;
        readonly sent: Schema.Number;
        readonly softBounces: Schema.Number;
        readonly unsubscriptions: Schema.Number;
    }>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type SmsCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients = {
    readonly "exclusionListIds"?: globalThis.ReadonlyArray<number>;
    readonly "listIds": globalThis.ReadonlyArray<number>;
};
export declare const SmsCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients: Schema.Struct<{
    readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly listIds: Schema.$Array<Schema.Number>;
}>;
export type SmsCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType = "all" | "delivered" | "answered" | "softBounces" | "hardBounces" | "unsubscribed";
export declare const SmsCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType: Schema.Literals<readonly ["all", "delivered", "answered", "softBounces", "hardBounces", "unsubscribed"]>;
export type SMS_Campaigns_requestSmsRecipientExport_Response_202 = {
    readonly "processId": number;
};
export declare const SMS_Campaigns_requestSmsRecipientExport_Response_202: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaCampaignStatus = "draft" | "scheduled" | "pending" | "approved" | "running" | "suspended" | "rejected" | "sent";
export declare const WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaCampaignStatus: Schema.Literals<readonly ["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]>;
export type WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients = {
    readonly "excludedLists"?: globalThis.ReadonlyArray<number>;
    readonly "includedLists"?: globalThis.ReadonlyArray<number>;
    readonly "segments"?: globalThis.ReadonlyArray<number>;
    readonly "type"?: string;
};
export declare const WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients: Schema.Struct<{
    readonly excludedLists: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly includedLists: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly type: Schema.optionalKey<Schema.String>;
}>;
export type WhatsappCampStats = {
    readonly "delivered": number;
    readonly "notSent": number;
    readonly "read": number;
    readonly "sent": number;
    readonly "unsubscribe": number;
};
export declare const WhatsappCampStats: Schema.Struct<{
    readonly delivered: Schema.Int;
    readonly notSent: Schema.Int;
    readonly read: Schema.Int;
    readonly sent: Schema.Int;
    readonly unsubscribe: Schema.Int;
}>;
export type VariablesItems = {
    readonly "datatype"?: string;
    readonly "default"?: string;
    readonly "name"?: string;
};
export declare const VariablesItems: Schema.Struct<{
    readonly datatype: Schema.optionalKey<Schema.String>;
    readonly default: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplateComponentsItems = {
    readonly "text"?: string;
    readonly "type"?: string;
};
export declare const WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplateComponentsItems: Schema.Struct<{
    readonly text: Schema.optionalKey<Schema.String>;
    readonly type: Schema.optionalKey<Schema.String>;
}>;
export type WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplate = {
    readonly "body_variables"?: globalThis.ReadonlyArray<VariablesItems>;
    readonly "button_type"?: string;
    readonly "category"?: string;
    readonly "components"?: globalThis.ReadonlyArray<WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplateComponentsItems>;
    readonly "contains_button"?: boolean;
    readonly "display_header"?: boolean;
    readonly "header_type"?: string;
    readonly "header_variables"?: globalThis.ReadonlyArray<VariablesItems>;
    readonly "hide_footer"?: boolean;
    readonly "language"?: string;
    readonly "name"?: string;
};
export declare const WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplate: Schema.Struct<{
    readonly body_variables: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly datatype: Schema.optionalKey<Schema.String>;
        readonly default: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly button_type: Schema.optionalKey<Schema.String>;
    readonly category: Schema.optionalKey<Schema.String>;
    readonly components: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly text: Schema.optionalKey<Schema.String>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly contains_button: Schema.optionalKey<Schema.Boolean>;
    readonly display_header: Schema.optionalKey<Schema.Boolean>;
    readonly header_type: Schema.optionalKey<Schema.String>;
    readonly header_variables: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly datatype: Schema.optionalKey<Schema.String>;
        readonly default: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly hide_footer: Schema.optionalKey<Schema.Boolean>;
    readonly language: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type WhatsApp_Campaigns_getWhatsAppCampaign_Response_200 = {
    readonly "campaignName": string;
    readonly "campaignStatus": WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaCampaignStatus;
    readonly "createdAt": string;
    readonly "id": number;
    readonly "modifiedAt": string;
    readonly "scheduledAt"?: string;
    readonly "recipients": WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaRecipients;
    readonly "senderNumber": string;
    readonly "stats"?: WhatsappCampStats;
    readonly "template": WhatsappCampaignsCampaignIdGetResponsesContentApplicationJsonSchemaTemplate;
};
export declare const WhatsApp_Campaigns_getWhatsAppCampaign_Response_200: Schema.Struct<{
    readonly campaignName: Schema.String;
    readonly campaignStatus: Schema.Literals<readonly ["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]>;
    readonly createdAt: Schema.String;
    readonly id: Schema.Number;
    readonly modifiedAt: Schema.String;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly excludedLists: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly includedLists: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>;
    readonly senderNumber: Schema.String;
    readonly stats: Schema.optionalKey<Schema.Struct<{
        readonly delivered: Schema.Int;
        readonly notSent: Schema.Int;
        readonly read: Schema.Int;
        readonly sent: Schema.Int;
        readonly unsubscribe: Schema.Int;
    }>>;
    readonly template: Schema.Struct<{
        readonly body_variables: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly datatype: Schema.optionalKey<Schema.String>;
            readonly default: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly button_type: Schema.optionalKey<Schema.String>;
        readonly category: Schema.optionalKey<Schema.String>;
        readonly components: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly text: Schema.optionalKey<Schema.String>;
            readonly type: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly contains_button: Schema.optionalKey<Schema.Boolean>;
        readonly display_header: Schema.optionalKey<Schema.Boolean>;
        readonly header_type: Schema.optionalKey<Schema.String>;
        readonly header_variables: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly datatype: Schema.optionalKey<Schema.String>;
            readonly default: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly hide_footer: Schema.optionalKey<Schema.Boolean>;
        readonly language: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
}>;
export type WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus = "scheduled" | "suspended";
export declare const WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus: Schema.Literals<readonly ["scheduled", "suspended"]>;
export type WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients = {
    readonly "excludedListIds"?: globalThis.ReadonlyArray<number>;
    readonly "listIds"?: globalThis.ReadonlyArray<number>;
    readonly "segments"?: globalThis.ReadonlyArray<number>;
};
export declare const WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients: Schema.Struct<{
    readonly excludedListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type WhatsappCampaignsTemplateListGetParametersSort = "asc" | "desc";
export declare const WhatsappCampaignsTemplateListGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type WhatsappCampaignsTemplateListGetParametersSource = "Automation" | "Conversations";
export declare const WhatsappCampaignsTemplateListGetParametersSource: Schema.Literals<readonly ["Automation", "Conversations"]>;
export type WhatsappCampaignsTemplateListGetResponsesContentApplicationJsonSchemaTemplatesItems = {
    readonly "category": string;
    readonly "createdAt": string;
    readonly "errorReason"?: string;
    readonly "id": number;
    readonly "language": string;
    readonly "modifiedAt": string;
    readonly "name": string;
    readonly "status": string;
    readonly "type": string;
};
export declare const WhatsappCampaignsTemplateListGetResponsesContentApplicationJsonSchemaTemplatesItems: Schema.Struct<{
    readonly category: Schema.String;
    readonly createdAt: Schema.String;
    readonly errorReason: Schema.optionalKey<Schema.String>;
    readonly id: Schema.Number;
    readonly language: Schema.String;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly status: Schema.String;
    readonly type: Schema.String;
}>;
export type WhatsApp_Campaigns_getWhatsAppTemplates_Response_200 = {
    readonly "count"?: number;
    readonly "templates"?: globalThis.ReadonlyArray<WhatsappCampaignsTemplateListGetResponsesContentApplicationJsonSchemaTemplatesItems>;
};
export declare const WhatsApp_Campaigns_getWhatsAppTemplates_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly templates: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly category: Schema.String;
        readonly createdAt: Schema.String;
        readonly errorReason: Schema.optionalKey<Schema.String>;
        readonly id: Schema.Number;
        readonly language: Schema.String;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly status: Schema.String;
        readonly type: Schema.String;
    }>>>;
}>;
export type WhatsappCampaignsGetParametersSort = "asc" | "desc";
export declare const WhatsappCampaignsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsCampaignStatus = "draft" | "scheduled" | "pending" | "approved" | "running" | "suspended" | "rejected" | "sent";
export declare const WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsCampaignStatus: Schema.Literals<readonly ["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]>;
export type WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems = {
    readonly "campaignName": string;
    readonly "campaignStatus": WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItemsCampaignStatus;
    readonly "createdAt": string;
    readonly "errorReason"?: string;
    readonly "id": number;
    readonly "invalidatedContacts"?: number;
    readonly "modifiedAt": string;
    readonly "readPercentage"?: string;
    readonly "scheduledAt": string;
    readonly "stats"?: WhatsappCampStats;
    readonly "templateId": string;
};
export declare const WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems: Schema.Struct<{
    readonly campaignName: Schema.String;
    readonly campaignStatus: Schema.Literals<readonly ["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]>;
    readonly createdAt: Schema.String;
    readonly errorReason: Schema.optionalKey<Schema.String>;
    readonly id: Schema.Number;
    readonly invalidatedContacts: Schema.optionalKey<Schema.Number>;
    readonly modifiedAt: Schema.String;
    readonly readPercentage: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.String;
    readonly stats: Schema.optionalKey<Schema.Struct<{
        readonly delivered: Schema.Int;
        readonly notSent: Schema.Int;
        readonly read: Schema.Int;
        readonly sent: Schema.Int;
        readonly unsubscribe: Schema.Int;
    }>>;
    readonly templateId: Schema.String;
}>;
export type WhatsApp_Campaigns_getWhatsAppCampaigns_Response_200 = {
    readonly "campaigns"?: globalThis.ReadonlyArray<WhatsappCampaignsGetResponsesContentApplicationJsonSchemaCampaignsItems>;
    readonly "count"?: number;
};
export declare const WhatsApp_Campaigns_getWhatsAppCampaigns_Response_200: Schema.Struct<{
    readonly campaigns: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignName: Schema.String;
        readonly campaignStatus: Schema.Literals<readonly ["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]>;
        readonly createdAt: Schema.String;
        readonly errorReason: Schema.optionalKey<Schema.String>;
        readonly id: Schema.Number;
        readonly invalidatedContacts: Schema.optionalKey<Schema.Number>;
        readonly modifiedAt: Schema.String;
        readonly readPercentage: Schema.optionalKey<Schema.String>;
        readonly scheduledAt: Schema.String;
        readonly stats: Schema.optionalKey<Schema.Struct<{
            readonly delivered: Schema.Int;
            readonly notSent: Schema.Int;
            readonly read: Schema.Int;
            readonly sent: Schema.Int;
            readonly unsubscribe: Schema.Int;
        }>>;
        readonly templateId: Schema.String;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>;
export type WhatsappCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients = {
    readonly "excludedListIds"?: globalThis.ReadonlyArray<number>;
    readonly "listIds"?: globalThis.ReadonlyArray<number>;
    readonly "segments"?: globalThis.ReadonlyArray<number>;
};
export declare const WhatsappCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients: Schema.Struct<{
    readonly excludedListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
}>;
export type WhatsApp_Campaigns_createWhatsAppCampaign_Response_201 = {
    readonly "id": number;
};
export declare const WhatsApp_Campaigns_createWhatsAppCampaign_Response_201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberNameStatus = "APPROVED" | "PENDING" | "REJECTED";
export declare const WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberNameStatus: Schema.Literals<readonly ["APPROVED", "PENDING", "REJECTED"]>;
export type WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberQuality = "GREEN" | "YELLOW" | "RED";
export declare const WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberQuality: Schema.Literals<readonly ["GREEN", "YELLOW", "RED"]>;
export type WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaWhatsappBusinessAccountStatus = "APPROVED" | "PENDING" | "REJECTED";
export declare const WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaWhatsappBusinessAccountStatus: Schema.Literals<readonly ["APPROVED", "PENDING", "REJECTED"]>;
export type WhatsApp_Campaigns_getWhatsAppConfig_Response_200 = {
    readonly "businessStatus"?: string;
    readonly "phoneNumberNameStatus"?: WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberNameStatus;
    readonly "phoneNumberQuality"?: WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaPhoneNumberQuality;
    readonly "sendingLimit"?: string;
    readonly "whatsappBusinessAccountId"?: string;
    readonly "whatsappBusinessAccountStatus"?: WhatsappCampaignsConfigGetResponsesContentApplicationJsonSchemaWhatsappBusinessAccountStatus;
};
export declare const WhatsApp_Campaigns_getWhatsAppConfig_Response_200: Schema.Struct<{
    readonly businessStatus: Schema.optionalKey<Schema.String>;
    readonly phoneNumberNameStatus: Schema.optionalKey<Schema.Literals<readonly ["APPROVED", "PENDING", "REJECTED"]>>;
    readonly phoneNumberQuality: Schema.optionalKey<Schema.Literals<readonly ["GREEN", "YELLOW", "RED"]>>;
    readonly sendingLimit: Schema.optionalKey<Schema.String>;
    readonly whatsappBusinessAccountId: Schema.optionalKey<Schema.String>;
    readonly whatsappBusinessAccountStatus: Schema.optionalKey<Schema.Literals<readonly ["APPROVED", "PENDING", "REJECTED"]>>;
}>;
export type WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaCategory = "MARKETING" | "UTILITY";
export declare const WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaCategory: Schema.Literals<readonly ["MARKETING", "UTILITY"]>;
export type WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaSource = "Automation" | "Conversations";
export declare const WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaSource: Schema.Literals<readonly ["Automation", "Conversations"]>;
export type WhatsApp_Campaigns_createWhatsAppTemplate_Response_201 = {
    readonly "id": number;
};
export declare const WhatsApp_Campaigns_createWhatsAppTemplate_Response_201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type WhatsApp_Campaigns_sendWhatsAppTemplateApproval_Response_200 = {
    readonly [x: string]: Schema.Json;
};
export declare const WhatsApp_Campaigns_sendWhatsAppTemplateApproval_Response_200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EmailCampaignsGetEmailCampaignsQuery = {
    readonly "type"?: EmailCampaignsGetParametersType;
    readonly "status"?: EmailCampaignsGetParametersStatus;
    readonly "statistics"?: EmailCampaignsGetParametersStatistics;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: EmailCampaignsGetParametersSort;
    readonly "excludeHtmlContent"?: boolean;
    readonly "excludePdfAttachment"?: boolean;
};
export declare const EmailCampaignsGetEmailCampaignsQuery: Schema.Struct<{
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["classic", "trigger"]>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["suspended", "archive", "sent", "queued", "draft", "inProcess", "inReview", "cancelling", "cancelled"]>>;
    readonly statistics: Schema.optionalKey<Schema.Literals<readonly ["globalStats", "linksStats", "statsByDomain"]>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<EmailCampaignsGetParametersSort, EmailCampaignsGetParametersSort, never, never>>>;
    readonly excludeHtmlContent: Schema.optionalKey<Schema.Boolean>;
    readonly excludePdfAttachment: Schema.optionalKey<Schema.Boolean>;
}>;
export type EmailCampaignsGetEmailCampaigns200 = Email_Campaigns_getEmailCampaigns_Response_200;
export declare const EmailCampaignsGetEmailCampaigns200: Schema.Struct<{
    readonly campaigns: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly attachmentFile: Schema.optionalKey<Schema.String>;
        readonly abTesting: Schema.optionalKey<Schema.Boolean>;
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly previewText: Schema.optionalKey<Schema.String>;
        readonly scheduledAt: Schema.optionalKey<Schema.String>;
        readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
        readonly splitRule: Schema.optionalKey<Schema.Int>;
        readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly subjectA: Schema.optionalKey<Schema.String>;
        readonly subjectB: Schema.optionalKey<Schema.String>;
        readonly type: Schema.Literals<readonly ["classic", "trigger"]>;
        readonly winnerCriteria: Schema.optionalKey<Schema.String>;
        readonly winnerDelay: Schema.optionalKey<Schema.Int>;
        readonly attachmentUrl: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.String;
        readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
            readonly duration: Schema.optionalKey<Schema.Number>;
            readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
        }>>;
        readonly footer: Schema.String;
        readonly header: Schema.String;
        readonly htmlContent: Schema.String;
        readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
        readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
        readonly modifiedAt: Schema.String;
        readonly recurring: Schema.optionalKey<Schema.Boolean>;
        readonly replyTo: Schema.String;
        readonly returnBounce: Schema.optionalKey<Schema.Number>;
        readonly sender: Schema.Struct<{
            readonly email: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>;
        readonly sentDate: Schema.optionalKey<Schema.String>;
        readonly shareLink: Schema.optionalKey<Schema.String>;
        readonly tag: Schema.optionalKey<Schema.String>;
        readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly testSent: Schema.Boolean;
        readonly toField: Schema.optionalKey<Schema.String>;
        readonly utmCampaignValue: Schema.optionalKey<Schema.String>;
        readonly utmContent: Schema.optionalKey<Schema.String>;
        readonly utmID: Schema.optionalKey<Schema.Number>;
        readonly utmId: Schema.optionalKey<Schema.String>;
        readonly utmMedium: Schema.optionalKey<Schema.String>;
        readonly utmSource: Schema.optionalKey<Schema.String>;
        readonly utmTerm: Schema.optionalKey<Schema.String>;
        readonly recipients: Schema.Struct<{
            readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
            readonly exclusionLists: Schema.$Array<Schema.Number>;
            readonly lists: Schema.$Array<Schema.Number>;
            readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        }>;
        readonly statistics: Schema.Struct<{
            readonly campaignStats: Schema.$Array<Schema.Struct<{
                readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly deferred: Schema.optionalKey<Schema.Number>;
                readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly estimatedViews: Schema.optionalKey<Schema.Number>;
                readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly listId: Schema.optionalKey<Schema.Number>;
                readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
                readonly returnBounce: Schema.optionalKey<Schema.Number>;
                readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
                readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            }>>;
            readonly globalStats: Schema.Struct<{
                readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly deferred: Schema.optionalKey<Schema.Number>;
                readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly estimatedViews: Schema.optionalKey<Schema.Number>;
                readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly listId: Schema.optionalKey<Schema.Number>;
                readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
                readonly returnBounce: Schema.optionalKey<Schema.Number>;
                readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
                readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            }>;
            readonly linksStats: Schema.$Record<Schema.String, Schema.Number>;
            readonly mirrorClick: Schema.Number;
            readonly remaining: Schema.Number;
            readonly statsByBrowser: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly statsByDevice: Schema.optionalKey<Schema.Struct<{
                readonly desktop: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
                readonly mobile: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
                readonly tablet: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
                readonly unknown: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
            }>>;
            readonly statsByDomain: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly deferred: Schema.optionalKey<Schema.Number>;
                readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly estimatedViews: Schema.optionalKey<Schema.Number>;
                readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly listId: Schema.optionalKey<Schema.Number>;
                readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
                readonly returnBounce: Schema.optionalKey<Schema.Number>;
                readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
                readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            }>>>;
        }>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>;
export type EmailCampaignsCreateEmailCampaignRequestJson = {
    readonly "abTesting"?: boolean;
    readonly "attachmentUrl"?: string;
    readonly "emailExpirationDate"?: EmailCampaignsPostRequestBodyContentApplicationJsonSchemaEmailExpirationDate;
    readonly "footer"?: string;
    readonly "header"?: string;
    readonly "htmlContent"?: string;
    readonly "htmlUrl"?: string;
    readonly "increaseRate"?: number;
    readonly "initialQuota"?: number;
    readonly "inlineImageActivation"?: boolean;
    readonly "ipWarmupEnable"?: boolean;
    readonly "mirrorActive"?: boolean;
    readonly "name": string;
    readonly "params"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "previewText"?: string;
    readonly "recipients"?: EmailCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients;
    readonly "replyTo"?: string;
    readonly "scheduledAt"?: string;
    readonly "sendAtBestTime"?: boolean;
    readonly "sender": EmailCampaignsPostRequestBodyContentApplicationJsonSchemaSender;
    readonly "splitRule"?: number;
    readonly "subject"?: string;
    readonly "subjectA"?: string;
    readonly "subjectB"?: string;
    readonly "tag"?: string;
    readonly "templateId"?: number;
    readonly "toField"?: string;
    readonly "unsubscriptionPageId"?: string;
    readonly "updateFormId"?: string;
    readonly "utmCampaign"?: string;
    readonly "utmContent"?: string;
    readonly "utmId"?: string;
    readonly "utmMedium"?: string;
    readonly "utmSource"?: string;
    readonly "utmTerm"?: string;
    readonly "winnerCriteria"?: EmailCampaignsPostRequestBodyContentApplicationJsonSchemaWinnerCriteria;
    readonly "winnerDelay"?: number;
};
export declare const EmailCampaignsCreateEmailCampaignRequestJson: Schema.Struct<{
    readonly abTesting: Schema.optionalKey<Schema.Boolean>;
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
        readonly duration: Schema.optionalKey<Schema.Number>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
    }>>;
    readonly footer: Schema.optionalKey<Schema.String>;
    readonly header: Schema.optionalKey<Schema.String>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly htmlUrl: Schema.optionalKey<Schema.String>;
    readonly increaseRate: Schema.optionalKey<Schema.Number>;
    readonly initialQuota: Schema.optionalKey<Schema.Number>;
    readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
    readonly ipWarmupEnable: Schema.optionalKey<Schema.Boolean>;
    readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
    readonly name: Schema.String;
    readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.optionalKey<Schema.Struct<{
        readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly exclusionSegmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>>;
    readonly replyTo: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly splitRule: Schema.optionalKey<Schema.Number>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly subjectA: Schema.optionalKey<Schema.String>;
    readonly subjectB: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly templateId: Schema.optionalKey<Schema.Number>;
    readonly toField: Schema.optionalKey<Schema.String>;
    readonly unsubscriptionPageId: Schema.optionalKey<Schema.String>;
    readonly updateFormId: Schema.optionalKey<Schema.String>;
    readonly utmCampaign: Schema.optionalKey<Schema.String>;
    readonly utmContent: Schema.optionalKey<Schema.String>;
    readonly utmId: Schema.optionalKey<Schema.String>;
    readonly utmMedium: Schema.optionalKey<Schema.String>;
    readonly utmSource: Schema.optionalKey<Schema.String>;
    readonly utmTerm: Schema.optionalKey<Schema.String>;
    readonly winnerCriteria: Schema.optionalKey<Schema.Literals<readonly ["open", "click"]>>;
    readonly winnerDelay: Schema.optionalKey<Schema.Number>;
}>;
export type EmailCampaignsCreateEmailCampaign201 = Email_Campaigns_createEmailCampaign_Response_201;
export declare const EmailCampaignsCreateEmailCampaign201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type EmailCampaignsGetEmailCampaignPathParams = {
    readonly "campaignId": number;
};
export declare const EmailCampaignsGetEmailCampaignPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type EmailCampaignsGetEmailCampaignQuery = {
    readonly "statistics"?: EmailCampaignsCampaignIdGetParametersStatistics;
    readonly "excludeHtmlContent"?: boolean;
};
export declare const EmailCampaignsGetEmailCampaignQuery: Schema.Struct<{
    readonly statistics: Schema.optionalKey<Schema.Literals<readonly ["globalStats", "linksStats", "statsByDomain", "statsByDevice", "statsByBrowser"]>>;
    readonly excludeHtmlContent: Schema.optionalKey<Schema.Boolean>;
}>;
export type EmailCampaignsGetEmailCampaign200 = Email_Campaigns_getEmailCampaign_Response_200;
export declare const EmailCampaignsGetEmailCampaign200: Schema.Struct<{
    readonly attachmentFile: Schema.optionalKey<Schema.String>;
    readonly abTesting: Schema.optionalKey<Schema.Boolean>;
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
    readonly splitRule: Schema.optionalKey<Schema.Int>;
    readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly subjectA: Schema.optionalKey<Schema.String>;
    readonly subjectB: Schema.optionalKey<Schema.String>;
    readonly type: Schema.Literals<readonly ["classic", "trigger"]>;
    readonly winnerCriteria: Schema.optionalKey<Schema.String>;
    readonly winnerDelay: Schema.optionalKey<Schema.Int>;
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.String;
    readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
        readonly duration: Schema.optionalKey<Schema.Number>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
    }>>;
    readonly footer: Schema.String;
    readonly header: Schema.String;
    readonly htmlContent: Schema.String;
    readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
    readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
    readonly modifiedAt: Schema.String;
    readonly recurring: Schema.optionalKey<Schema.Boolean>;
    readonly replyTo: Schema.String;
    readonly returnBounce: Schema.optionalKey<Schema.Number>;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly sentDate: Schema.optionalKey<Schema.String>;
    readonly shareLink: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly testSent: Schema.Boolean;
    readonly toField: Schema.optionalKey<Schema.String>;
    readonly utmCampaignValue: Schema.optionalKey<Schema.String>;
    readonly utmContent: Schema.optionalKey<Schema.String>;
    readonly utmID: Schema.optionalKey<Schema.Number>;
    readonly utmId: Schema.optionalKey<Schema.String>;
    readonly utmMedium: Schema.optionalKey<Schema.String>;
    readonly utmSource: Schema.optionalKey<Schema.String>;
    readonly utmTerm: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly exclusionLists: Schema.$Array<Schema.Number>;
        readonly lists: Schema.$Array<Schema.Number>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>;
    readonly statistics: Schema.Struct<{
        readonly campaignStats: Schema.$Array<Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>>;
        readonly globalStats: Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>;
        readonly linksStats: Schema.$Record<Schema.String, Schema.Number>;
        readonly mirrorClick: Schema.Number;
        readonly remaining: Schema.Number;
        readonly statsByBrowser: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly clickers: Schema.Number;
            readonly uniqueClicks: Schema.Number;
            readonly uniqueViews: Schema.Number;
            readonly viewed: Schema.Number;
        }>>>;
        readonly statsByDevice: Schema.optionalKey<Schema.Struct<{
            readonly desktop: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly mobile: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly tablet: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly unknown: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
        }>>;
        readonly statsByDomain: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>>>;
    }>;
}>;
export type EmailCampaignsUpdateEmailCampaignPathParams = {
    readonly "campaignId": number;
};
export declare const EmailCampaignsUpdateEmailCampaignPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type EmailCampaignsUpdateEmailCampaignRequestJson = {
    readonly "abTesting"?: boolean;
    readonly "attachmentUrl"?: string;
    readonly "emailExpirationDate"?: EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaEmailExpirationDate;
    readonly "footer"?: string;
    readonly "header"?: string;
    readonly "htmlContent"?: string;
    readonly "htmlUrl"?: string;
    readonly "increaseRate"?: number;
    readonly "initialQuota"?: number;
    readonly "inlineImageActivation"?: boolean;
    readonly "ipWarmupEnable"?: boolean;
    readonly "mirrorActive"?: boolean;
    readonly "name"?: string;
    readonly "params"?: {
        readonly [x: string]: Schema.Json;
    };
    readonly "previewText"?: string;
    readonly "recipients"?: EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients;
    readonly "recurring"?: boolean;
    readonly "replyTo"?: string;
    readonly "scheduledAt"?: string;
    readonly "sendAtBestTime"?: boolean;
    readonly "sender"?: EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaSender;
    readonly "splitRule"?: number;
    readonly "subject"?: string;
    readonly "subjectA"?: string;
    readonly "subjectB"?: string;
    readonly "tag"?: string;
    readonly "toField"?: string;
    readonly "unsubscriptionPageId"?: string;
    readonly "updateFormId"?: string;
    readonly "utmCampaign"?: string;
    readonly "utmContent"?: string;
    readonly "utmId"?: string;
    readonly "utmMedium"?: string;
    readonly "utmSource"?: string;
    readonly "utmTerm"?: string;
    readonly "winnerCriteria"?: EmailCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaWinnerCriteria;
    readonly "winnerDelay"?: number;
};
export declare const EmailCampaignsUpdateEmailCampaignRequestJson: Schema.Struct<{
    readonly abTesting: Schema.optionalKey<Schema.Boolean>;
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
        readonly duration: Schema.optionalKey<Schema.Number>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
    }>>;
    readonly footer: Schema.optionalKey<Schema.String>;
    readonly header: Schema.optionalKey<Schema.String>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly htmlUrl: Schema.optionalKey<Schema.String>;
    readonly increaseRate: Schema.optionalKey<Schema.Number>;
    readonly initialQuota: Schema.optionalKey<Schema.Number>;
    readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
    readonly ipWarmupEnable: Schema.optionalKey<Schema.Boolean>;
    readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.optionalKey<Schema.Struct<{
        readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly exclusionSegmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>>;
    readonly recurring: Schema.optionalKey<Schema.Boolean>;
    readonly replyTo: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly splitRule: Schema.optionalKey<Schema.Number>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly subjectA: Schema.optionalKey<Schema.String>;
    readonly subjectB: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly toField: Schema.optionalKey<Schema.String>;
    readonly unsubscriptionPageId: Schema.optionalKey<Schema.String>;
    readonly updateFormId: Schema.optionalKey<Schema.String>;
    readonly utmCampaign: Schema.optionalKey<Schema.String>;
    readonly utmContent: Schema.optionalKey<Schema.String>;
    readonly utmId: Schema.optionalKey<Schema.String>;
    readonly utmMedium: Schema.optionalKey<Schema.String>;
    readonly utmSource: Schema.optionalKey<Schema.String>;
    readonly utmTerm: Schema.optionalKey<Schema.String>;
    readonly winnerCriteria: Schema.optionalKey<Schema.Literals<readonly ["open", "click"]>>;
    readonly winnerDelay: Schema.optionalKey<Schema.Number>;
}>;
export type EmailCampaignsUpdateEmailCampaign204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EmailCampaignsUpdateEmailCampaign204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EmailCampaignsDeleteEmailCampaignPathParams = {
    readonly "campaignId": number;
};
export declare const EmailCampaignsDeleteEmailCampaignPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type EmailCampaignsDeleteEmailCampaign204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EmailCampaignsDeleteEmailCampaign204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EmailCampaignsSendEmailCampaignNowPathParams = {
    readonly "campaignId": number;
};
export declare const EmailCampaignsSendEmailCampaignNowPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type EmailCampaignsSendEmailCampaignNow204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EmailCampaignsSendEmailCampaignNow204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EmailCampaignsSendTestEmailPathParams = {
    readonly "campaignId": number;
};
export declare const EmailCampaignsSendTestEmailPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type EmailCampaignsSendTestEmailRequestJson = SendTestEmail;
export declare const EmailCampaignsSendTestEmailRequestJson: Schema.Struct<{
    readonly emailTo: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type EmailCampaignsSendTestEmail204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EmailCampaignsSendTestEmail204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EmailCampaignsUpdateCampaignStatusPathParams = {
    readonly "campaignId": number;
};
export declare const EmailCampaignsUpdateCampaignStatusPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type EmailCampaignsUpdateCampaignStatusRequestJson = UpdateCampaignStatus;
export declare const EmailCampaignsUpdateCampaignStatusRequestJson: Schema.Struct<{
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["suspended", "archive", "darchive", "sent", "queued", "replicate", "replicateTemplate", "cancel", "draft"]>>;
}>;
export type EmailCampaignsUpdateCampaignStatus204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EmailCampaignsUpdateCampaignStatus204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EmailCampaignsGetSharedTemplateUrlPathParams = {
    readonly "campaignId": number;
};
export declare const EmailCampaignsGetSharedTemplateUrlPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type EmailCampaignsGetSharedTemplateUrl200 = Email_Campaigns_getSharedTemplateUrl_Response_200;
export declare const EmailCampaignsGetSharedTemplateUrl200: Schema.Struct<{
    readonly sharedUrl: Schema.String;
}>;
export type EmailCampaignsEmailExportRecipientsPathParams = {
    readonly "campaignId": number;
};
export declare const EmailCampaignsEmailExportRecipientsPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type EmailCampaignsEmailExportRecipientsRequestJson = {
    readonly "notifyURL"?: string;
    readonly "recipientsType": EmailCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType;
};
export declare const EmailCampaignsEmailExportRecipientsRequestJson: Schema.Struct<{
    readonly notifyURL: Schema.optionalKey<Schema.String>;
    readonly recipientsType: Schema.Literals<readonly ["all", "nonClickers", "nonOpeners", "clickers", "openers", "softBounces", "hardBounces", "unsubscribed"]>;
}>;
export type EmailCampaignsEmailExportRecipients202 = Email_Campaigns_emailExportRecipients_Response_202;
export declare const EmailCampaignsEmailExportRecipients202: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type EmailCampaignsSendReportPathParams = {
    readonly "campaignId": number;
};
export declare const EmailCampaignsSendReportPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type EmailCampaignsSendReportRequestJson = SendReport;
export declare const EmailCampaignsSendReportRequestJson: Schema.Struct<{
    readonly email: Schema.Struct<{
        readonly body: Schema.String;
        readonly to: Schema.$Array<Schema.String>;
    }>;
    readonly language: Schema.optionalKey<Schema.suspend<Schema.Codec<SendReportLanguage, SendReportLanguage, never, never>>>;
}>;
export type EmailCampaignsSendReport204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EmailCampaignsSendReport204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EmailCampaignsGetAbTestCampaignResultPathParams = {
    readonly "campaignId": number;
};
export declare const EmailCampaignsGetAbTestCampaignResultPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type EmailCampaignsGetAbTestCampaignResult200 = Email_Campaigns_getAbTestCampaignResult_Response_200;
export declare const EmailCampaignsGetAbTestCampaignResult200: Schema.Struct<{
    readonly clickRate: Schema.optionalKey<Schema.String>;
    readonly clickedLinks: Schema.optionalKey<Schema.Struct<{
        readonly "Version A": Schema.$Array<Schema.Struct<{
            readonly clickRate: Schema.String;
            readonly clicksCount: Schema.Number;
            readonly link: Schema.String;
        }>>;
        readonly "Version B": Schema.$Array<Schema.Struct<{
            readonly clickRate: Schema.String;
            readonly clicksCount: Schema.Number;
            readonly link: Schema.String;
        }>>;
    }>>;
    readonly openRate: Schema.optionalKey<Schema.String>;
    readonly statistics: Schema.optionalKey<Schema.Struct<{
        readonly clicks: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly complaints: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly hardBounces: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly openers: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly softBounces: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly unsubscribed: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
    }>>;
    readonly winningCriteria: Schema.optionalKey<Schema.Literals<readonly ["Open", "Click"]>>;
    readonly winningSubjectLine: Schema.optionalKey<Schema.String>;
    readonly winningVersion: Schema.optionalKey<Schema.Literals<readonly ["notAvailable", "pending", "tie", "A", "B"]>>;
    readonly winningVersionRate: Schema.optionalKey<Schema.String>;
}>;
export type EmailCampaignsUploadImageToGalleryRequestJson = {
    readonly "imageUrl": string;
    readonly "name"?: string;
};
export declare const EmailCampaignsUploadImageToGalleryRequestJson: Schema.Struct<{
    readonly imageUrl: Schema.String;
    readonly name: Schema.optionalKey<Schema.String>;
}>;
export type EmailCampaignsUploadImageToGallery201 = Email_Campaigns_uploadImageToGallery_Response_201;
export declare const EmailCampaignsUploadImageToGallery201: Schema.Struct<{
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type BrandingGetBrand200 = Branding_getBrand_Response_200;
export declare const BrandingGetBrand200: Schema.Struct<{
    readonly website: Schema.optionalKey<Schema.String>;
    readonly branding: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly domain: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly logo: Schema.optionalKey<Schema.String>;
        readonly colors: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly fonts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly name: Schema.optionalKey<Schema.String>;
            readonly role: Schema.optionalKey<Schema.Literals<readonly ["paragraph", "headings"]>>;
            readonly type: Schema.optionalKey<Schema.Literals<readonly ["standard", "webfont", "custom"]>>;
            readonly fallback: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly socialMediaLinks: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly url: Schema.optionalKey<Schema.String>;
            readonly title: Schema.optionalKey<Schema.String>;
            readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly socialMediaIcons: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly title: Schema.optionalKey<Schema.String>;
            readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly fetched: Schema.optionalKey<Schema.Boolean>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type BrandingUpdateBrandRequestJson = {
    readonly "partialUpdateField"?: BrandingBrandPostRequestBodyContentApplicationJsonSchemaPartialUpdateField;
    readonly "logo"?: string;
    readonly "colors"?: globalThis.ReadonlyArray<string>;
    readonly "fonts"?: globalThis.ReadonlyArray<BrandingBrandPostRequestBodyContentApplicationJsonSchemaFontsItems>;
    readonly "socialMediaLinks"?: globalThis.ReadonlyArray<BrandingBrandPostRequestBodyContentApplicationJsonSchemaSocialMediaLinksItems>;
};
export declare const BrandingUpdateBrandRequestJson: Schema.Struct<{
    readonly partialUpdateField: Schema.optionalKey<Schema.Literals<readonly ["logo", "colors", "socialMediaLinks", "fonts"]>>;
    readonly logo: Schema.optionalKey<Schema.String>;
    readonly colors: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly fonts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly role: Schema.Literals<readonly ["paragraph", "headings"]>;
        readonly type: Schema.Literals<readonly ["standard", "webfont", "custom"]>;
        readonly fallback: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly socialMediaLinks: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.String;
        readonly url: Schema.String;
    }>>>;
}>;
export type BrandingUpdateBrand200 = Branding_updateBrand_Response_200;
export declare const BrandingUpdateBrand200: Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
}>;
export type BrandingFetchBrandFromWebsiteRequestJson = {
    readonly "website": string;
};
export declare const BrandingFetchBrandFromWebsiteRequestJson: Schema.Struct<{
    readonly website: Schema.String;
}>;
export type BrandingFetchBrandFromWebsite200 = Branding_fetchBrandFromWebsite_Response_200;
export declare const BrandingFetchBrandFromWebsite200: Schema.Struct<{
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly branding: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
}>;
export type BrandingUpdateBrandWebsiteRequestJson = {
    readonly "website": string;
};
export declare const BrandingUpdateBrandWebsiteRequestJson: Schema.Struct<{
    readonly website: Schema.String;
}>;
export type BrandingUpdateBrandWebsite200 = Branding_updateBrandWebsite_Response_200;
export declare const BrandingUpdateBrandWebsite200: Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
}>;
export type BrandingGetSocialIcons200 = Branding_getSocialIcons_Response_200;
export declare const BrandingGetSocialIcons200: Schema.Struct<{
    readonly socialMediaIcons: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly title: Schema.optionalKey<Schema.String>;
        readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type BrandingUpsertSocialIconRequestJson = {
    readonly "id"?: string;
    readonly "title": string;
    readonly "thumbnailUrl": string;
};
export declare const BrandingUpsertSocialIconRequestJson: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly title: Schema.String;
    readonly thumbnailUrl: Schema.String;
}>;
export type BrandingUpsertSocialIcon200 = Branding_upsertSocialIcon_Response_200;
export declare const BrandingUpsertSocialIcon200: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly title: Schema.optionalKey<Schema.String>;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
}>;
export type SmsCampaignsGetSmsCampaignsQuery = {
    readonly "status"?: SmsCampaignsGetParametersStatus;
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: SmsCampaignsGetParametersSort;
};
export declare const SmsCampaignsGetSmsCampaignsQuery: Schema.Struct<{
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["suspended", "archive", "sent", "queued", "draft", "inProcess"]>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmsCampaignsGetParametersSort, SmsCampaignsGetParametersSort, never, never>>>;
}>;
export type SmsCampaignsGetSmsCampaigns200 = SMS_Campaigns_getSmsCampaigns_Response_200;
export declare const SmsCampaignsGetSmsCampaigns200: Schema.Struct<{
    readonly campaigns: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly content: Schema.String;
        readonly createdAt: Schema.String;
        readonly id: Schema.Number;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly organisationPrefix: Schema.optionalKey<Schema.String>;
        readonly scheduledAt: Schema.optionalKey<Schema.String>;
        readonly sender: Schema.String;
        readonly sentDate: Schema.optionalKey<Schema.String>;
        readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "inProcess"]>;
        readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
        readonly recipients: Schema.Struct<{
            readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
            readonly exclusionLists: Schema.$Array<Schema.Number>;
            readonly lists: Schema.$Array<Schema.Number>;
            readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        }>;
        readonly statistics: Schema.Struct<{
            readonly answered: Schema.Number;
            readonly delivered: Schema.Number;
            readonly hardBounces: Schema.Number;
            readonly processing: Schema.Number;
            readonly sent: Schema.Number;
            readonly softBounces: Schema.Number;
            readonly unsubscriptions: Schema.Number;
        }>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>;
export type SmsCampaignsCreateSmsCampaignRequestJson = {
    readonly "content": string;
    readonly "name": string;
    readonly "organisationPrefix"?: string;
    readonly "recipients"?: SmsCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients;
    readonly "scheduledAt"?: string;
    readonly "sender": string;
    readonly "unicodeEnabled"?: boolean;
    readonly "unsubscribeInstruction"?: string;
};
export declare const SmsCampaignsCreateSmsCampaignRequestJson: Schema.Struct<{
    readonly content: Schema.String;
    readonly name: Schema.String;
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.optionalKey<Schema.Struct<{
        readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.$Array<Schema.Number>;
    }>>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.String;
    readonly unicodeEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
}>;
export type SmsCampaignsCreateSmsCampaign201 = SMS_Campaigns_createSmsCampaign_Response_201;
export declare const SmsCampaignsCreateSmsCampaign201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type SmsCampaignsGetSmsCampaignPathParams = {
    readonly "campaignId": number;
};
export declare const SmsCampaignsGetSmsCampaignPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type SmsCampaignsGetSmsCampaign200 = SMS_Campaigns_getSmsCampaign_Response_200;
export declare const SmsCampaignsGetSmsCampaign200: Schema.Struct<{
    readonly content: Schema.String;
    readonly createdAt: Schema.String;
    readonly id: Schema.Number;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.String;
    readonly sentDate: Schema.optionalKey<Schema.String>;
    readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "inProcess"]>;
    readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly exclusionLists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly lists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
    }>;
    readonly statistics: Schema.Struct<{
        readonly answered: Schema.Number;
        readonly delivered: Schema.Number;
        readonly hardBounces: Schema.Number;
        readonly processing: Schema.Number;
        readonly sent: Schema.Number;
        readonly softBounces: Schema.Number;
        readonly unsubscriptions: Schema.Number;
    }>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type SmsCampaignsUpdateSmsCampaignPathParams = {
    readonly "campaignId": number;
};
export declare const SmsCampaignsUpdateSmsCampaignPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type SmsCampaignsUpdateSmsCampaignRequestJson = {
    readonly "content"?: string;
    readonly "name"?: string;
    readonly "organisationPrefix"?: string;
    readonly "recipients"?: SmsCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients;
    readonly "scheduledAt"?: string;
    readonly "sender"?: string;
    readonly "unicodeEnabled"?: boolean;
    readonly "unsubscribeInstruction"?: string;
};
export declare const SmsCampaignsUpdateSmsCampaignRequestJson: Schema.Struct<{
    readonly content: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.optionalKey<Schema.Struct<{
        readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.$Array<Schema.Number>;
    }>>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.String>;
    readonly unicodeEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
}>;
export type SmsCampaignsUpdateSmsCampaign204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SmsCampaignsUpdateSmsCampaign204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SmsCampaignsDeleteSmsCampaignPathParams = {
    readonly "campaignId": number;
};
export declare const SmsCampaignsDeleteSmsCampaignPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type SmsCampaignsDeleteSmsCampaign204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SmsCampaignsDeleteSmsCampaign204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SmsCampaignsSendSmsCampaignNowPathParams = {
    readonly "campaignId": number;
};
export declare const SmsCampaignsSendSmsCampaignNowPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type SmsCampaignsSendSmsCampaignNow204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SmsCampaignsSendSmsCampaignNow204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SmsCampaignsUpdateSmsCampaignStatusPathParams = {
    readonly "campaignId": number;
};
export declare const SmsCampaignsUpdateSmsCampaignStatusPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type SmsCampaignsUpdateSmsCampaignStatusRequestJson = UpdateCampaignStatus;
export declare const SmsCampaignsUpdateSmsCampaignStatusRequestJson: Schema.Struct<{
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["suspended", "archive", "darchive", "sent", "queued", "replicate", "replicateTemplate", "cancel", "draft"]>>;
}>;
export type SmsCampaignsUpdateSmsCampaignStatus204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SmsCampaignsUpdateSmsCampaignStatus204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SmsCampaignsSendTestSmsPathParams = {
    readonly "campaignId": number;
};
export declare const SmsCampaignsSendTestSmsPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type SmsCampaignsSendTestSmsRequestJson = {
    readonly "phoneNumber"?: string;
};
export declare const SmsCampaignsSendTestSmsRequestJson: Schema.Struct<{
    readonly phoneNumber: Schema.optionalKey<Schema.String>;
}>;
export type SmsCampaignsSendTestSms204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SmsCampaignsSendTestSms204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type SmsCampaignsRequestSmsRecipientExportPathParams = {
    readonly "campaignId": number;
};
export declare const SmsCampaignsRequestSmsRecipientExportPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type SmsCampaignsRequestSmsRecipientExportRequestJson = {
    readonly "notifyURL"?: string;
    readonly "recipientsType": SmsCampaignsCampaignIdExportRecipientsPostRequestBodyContentApplicationJsonSchemaRecipientsType;
};
export declare const SmsCampaignsRequestSmsRecipientExportRequestJson: Schema.Struct<{
    readonly notifyURL: Schema.optionalKey<Schema.String>;
    readonly recipientsType: Schema.Literals<readonly ["all", "delivered", "answered", "softBounces", "hardBounces", "unsubscribed"]>;
}>;
export type SmsCampaignsRequestSmsRecipientExport202 = SMS_Campaigns_requestSmsRecipientExport_Response_202;
export declare const SmsCampaignsRequestSmsRecipientExport202: Schema.Struct<{
    readonly processId: Schema.Number;
}>;
export type SmsCampaignsSendSmsReportPathParams = {
    readonly "campaignId": number;
};
export declare const SmsCampaignsSendSmsReportPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type SmsCampaignsSendSmsReportRequestJson = SendReport;
export declare const SmsCampaignsSendSmsReportRequestJson: Schema.Struct<{
    readonly email: Schema.Struct<{
        readonly body: Schema.String;
        readonly to: Schema.$Array<Schema.String>;
    }>;
    readonly language: Schema.optionalKey<Schema.suspend<Schema.Codec<SendReportLanguage, SendReportLanguage, never, never>>>;
}>;
export type SmsCampaignsSendSmsReport204 = {
    readonly [x: string]: Schema.Json;
};
export declare const SmsCampaignsSendSmsReport204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type WhatsAppCampaignsGetWhatsAppCampaignPathParams = {
    readonly "campaignId": number;
};
export declare const WhatsAppCampaignsGetWhatsAppCampaignPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type WhatsAppCampaignsGetWhatsAppCampaign200 = WhatsApp_Campaigns_getWhatsAppCampaign_Response_200;
export declare const WhatsAppCampaignsGetWhatsAppCampaign200: Schema.Struct<{
    readonly campaignName: Schema.String;
    readonly campaignStatus: Schema.Literals<readonly ["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]>;
    readonly createdAt: Schema.String;
    readonly id: Schema.Number;
    readonly modifiedAt: Schema.String;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly excludedLists: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly includedLists: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>;
    readonly senderNumber: Schema.String;
    readonly stats: Schema.optionalKey<Schema.Struct<{
        readonly delivered: Schema.Int;
        readonly notSent: Schema.Int;
        readonly read: Schema.Int;
        readonly sent: Schema.Int;
        readonly unsubscribe: Schema.Int;
    }>>;
    readonly template: Schema.Struct<{
        readonly body_variables: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly datatype: Schema.optionalKey<Schema.String>;
            readonly default: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly button_type: Schema.optionalKey<Schema.String>;
        readonly category: Schema.optionalKey<Schema.String>;
        readonly components: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly text: Schema.optionalKey<Schema.String>;
            readonly type: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly contains_button: Schema.optionalKey<Schema.Boolean>;
        readonly display_header: Schema.optionalKey<Schema.Boolean>;
        readonly header_type: Schema.optionalKey<Schema.String>;
        readonly header_variables: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly datatype: Schema.optionalKey<Schema.String>;
            readonly default: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly hide_footer: Schema.optionalKey<Schema.Boolean>;
        readonly language: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
}>;
export type WhatsAppCampaignsUpdateWhatsAppCampaignPathParams = {
    readonly "campaignId": number;
};
export declare const WhatsAppCampaignsUpdateWhatsAppCampaignPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type WhatsAppCampaignsUpdateWhatsAppCampaignRequestJson = {
    readonly "campaignName"?: string;
    readonly "campaignStatus"?: WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus;
    readonly "recipients"?: WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaRecipients;
    readonly "rescheduleFor"?: string;
};
export declare const WhatsAppCampaignsUpdateWhatsAppCampaignRequestJson: Schema.Struct<{
    readonly campaignName: Schema.optionalKey<Schema.String>;
    readonly campaignStatus: Schema.optionalKey<Schema.suspend<Schema.Codec<WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus, WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus, never, never>>>;
    readonly recipients: Schema.optionalKey<Schema.Struct<{
        readonly excludedListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>>;
    readonly rescheduleFor: Schema.optionalKey<Schema.String>;
}>;
export type WhatsAppCampaignsUpdateWhatsAppCampaign204 = {
    readonly [x: string]: Schema.Json;
};
export declare const WhatsAppCampaignsUpdateWhatsAppCampaign204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type WhatsAppCampaignsDeleteWhatsAppCampaignPathParams = {
    readonly "campaignId": number;
};
export declare const WhatsAppCampaignsDeleteWhatsAppCampaignPathParams: Schema.Struct<{
    readonly campaignId: Schema.Number;
}>;
export type WhatsAppCampaignsDeleteWhatsAppCampaign204 = {
    readonly [x: string]: Schema.Json;
};
export declare const WhatsAppCampaignsDeleteWhatsAppCampaign204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type WhatsAppCampaignsGetWhatsAppTemplatesQuery = {
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: WhatsappCampaignsTemplateListGetParametersSort;
    readonly "source"?: WhatsappCampaignsTemplateListGetParametersSource;
};
export declare const WhatsAppCampaignsGetWhatsAppTemplatesQuery: Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<WhatsappCampaignsTemplateListGetParametersSort, WhatsappCampaignsTemplateListGetParametersSort, never, never>>>;
    readonly source: Schema.optionalKey<Schema.Literals<readonly ["Automation", "Conversations"]>>;
}>;
export type WhatsAppCampaignsGetWhatsAppTemplates200 = WhatsApp_Campaigns_getWhatsAppTemplates_Response_200;
export declare const WhatsAppCampaignsGetWhatsAppTemplates200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly templates: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly category: Schema.String;
        readonly createdAt: Schema.String;
        readonly errorReason: Schema.optionalKey<Schema.String>;
        readonly id: Schema.Number;
        readonly language: Schema.String;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly status: Schema.String;
        readonly type: Schema.String;
    }>>>;
}>;
export type WhatsAppCampaignsGetWhatsAppCampaignsQuery = {
    readonly "startDate"?: string;
    readonly "endDate"?: string;
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: WhatsappCampaignsGetParametersSort;
};
export declare const WhatsAppCampaignsGetWhatsAppCampaignsQuery: Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<WhatsappCampaignsGetParametersSort, WhatsappCampaignsGetParametersSort, never, never>>>;
}>;
export type WhatsAppCampaignsGetWhatsAppCampaigns200 = WhatsApp_Campaigns_getWhatsAppCampaigns_Response_200;
export declare const WhatsAppCampaignsGetWhatsAppCampaigns200: Schema.Struct<{
    readonly campaigns: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignName: Schema.String;
        readonly campaignStatus: Schema.Literals<readonly ["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]>;
        readonly createdAt: Schema.String;
        readonly errorReason: Schema.optionalKey<Schema.String>;
        readonly id: Schema.Number;
        readonly invalidatedContacts: Schema.optionalKey<Schema.Number>;
        readonly modifiedAt: Schema.String;
        readonly readPercentage: Schema.optionalKey<Schema.String>;
        readonly scheduledAt: Schema.String;
        readonly stats: Schema.optionalKey<Schema.Struct<{
            readonly delivered: Schema.Int;
            readonly notSent: Schema.Int;
            readonly read: Schema.Int;
            readonly sent: Schema.Int;
            readonly unsubscribe: Schema.Int;
        }>>;
        readonly templateId: Schema.String;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>;
export type WhatsAppCampaignsCreateWhatsAppCampaignRequestJson = {
    readonly "name": string;
    readonly "recipients": WhatsappCampaignsPostRequestBodyContentApplicationJsonSchemaRecipients;
    readonly "scheduledAt": string;
    readonly "templateId": number;
};
export declare const WhatsAppCampaignsCreateWhatsAppCampaignRequestJson: Schema.Struct<{
    readonly name: Schema.String;
    readonly recipients: Schema.Struct<{
        readonly excludedListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>;
    readonly scheduledAt: Schema.String;
    readonly templateId: Schema.Int;
}>;
export type WhatsAppCampaignsCreateWhatsAppCampaign201 = WhatsApp_Campaigns_createWhatsAppCampaign_Response_201;
export declare const WhatsAppCampaignsCreateWhatsAppCampaign201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type WhatsAppCampaignsGetWhatsAppConfig200 = WhatsApp_Campaigns_getWhatsAppConfig_Response_200;
export declare const WhatsAppCampaignsGetWhatsAppConfig200: Schema.Struct<{
    readonly businessStatus: Schema.optionalKey<Schema.String>;
    readonly phoneNumberNameStatus: Schema.optionalKey<Schema.Literals<readonly ["APPROVED", "PENDING", "REJECTED"]>>;
    readonly phoneNumberQuality: Schema.optionalKey<Schema.Literals<readonly ["GREEN", "YELLOW", "RED"]>>;
    readonly sendingLimit: Schema.optionalKey<Schema.String>;
    readonly whatsappBusinessAccountId: Schema.optionalKey<Schema.String>;
    readonly whatsappBusinessAccountStatus: Schema.optionalKey<Schema.Literals<readonly ["APPROVED", "PENDING", "REJECTED"]>>;
}>;
export type WhatsAppCampaignsCreateWhatsAppTemplateRequestJson = {
    readonly "bodyText": string;
    readonly "category": WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaCategory;
    readonly "headerText"?: string;
    readonly "language": string;
    readonly "mediaUrl"?: string;
    readonly "name": string;
    readonly "source"?: WhatsappCampaignsTemplatePostRequestBodyContentApplicationJsonSchemaSource;
};
export declare const WhatsAppCampaignsCreateWhatsAppTemplateRequestJson: Schema.Struct<{
    readonly bodyText: Schema.String;
    readonly category: Schema.Literals<readonly ["MARKETING", "UTILITY"]>;
    readonly headerText: Schema.optionalKey<Schema.String>;
    readonly language: Schema.String;
    readonly mediaUrl: Schema.optionalKey<Schema.String>;
    readonly name: Schema.String;
    readonly source: Schema.optionalKey<Schema.Literals<readonly ["Automation", "Conversations"]>>;
}>;
export type WhatsAppCampaignsCreateWhatsAppTemplate201 = WhatsApp_Campaigns_createWhatsAppTemplate_Response_201;
export declare const WhatsAppCampaignsCreateWhatsAppTemplate201: Schema.Struct<{
    readonly id: Schema.Number;
}>;
export type WhatsAppCampaignsSendWhatsAppTemplateApprovalPathParams = {
    readonly "templateId": number;
};
export declare const WhatsAppCampaignsSendWhatsAppTemplateApprovalPathParams: Schema.Struct<{
    readonly templateId: Schema.Number;
}>;
export type WhatsAppCampaignsSendWhatsAppTemplateApproval200 = WhatsApp_Campaigns_sendWhatsAppTemplateApproval_Response_200;
export declare const WhatsAppCampaignsSendWhatsAppTemplateApproval200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const EmailCampaignsGroup_base: HttpApiGroup.HttpApiGroup<"emailCampaigns", HttpApiEndpoint.HttpApiEndpoint<"createEmailCampaign", "POST", "/emailCampaigns", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly abTesting: Schema.optionalKey<Schema.Boolean>;
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
        readonly duration: Schema.optionalKey<Schema.Number>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
    }>>;
    readonly footer: Schema.optionalKey<Schema.String>;
    readonly header: Schema.optionalKey<Schema.String>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly htmlUrl: Schema.optionalKey<Schema.String>;
    readonly increaseRate: Schema.optionalKey<Schema.Number>;
    readonly initialQuota: Schema.optionalKey<Schema.Number>;
    readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
    readonly ipWarmupEnable: Schema.optionalKey<Schema.Boolean>;
    readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
    readonly name: Schema.String;
    readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.optionalKey<Schema.Struct<{
        readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly exclusionSegmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>>;
    readonly replyTo: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly splitRule: Schema.optionalKey<Schema.Number>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly subjectA: Schema.optionalKey<Schema.String>;
    readonly subjectB: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly templateId: Schema.optionalKey<Schema.Number>;
    readonly toField: Schema.optionalKey<Schema.String>;
    readonly unsubscriptionPageId: Schema.optionalKey<Schema.String>;
    readonly updateFormId: Schema.optionalKey<Schema.String>;
    readonly utmCampaign: Schema.optionalKey<Schema.String>;
    readonly utmContent: Schema.optionalKey<Schema.String>;
    readonly utmId: Schema.optionalKey<Schema.String>;
    readonly utmMedium: Schema.optionalKey<Schema.String>;
    readonly utmSource: Schema.optionalKey<Schema.String>;
    readonly utmTerm: Schema.optionalKey<Schema.String>;
    readonly winnerCriteria: Schema.optionalKey<Schema.Literals<readonly ["open", "click"]>>;
    readonly winnerDelay: Schema.optionalKey<Schema.Number>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteEmailCampaign", "DELETE", "/emailCampaigns/:campaignId", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"emailExportRecipients", "POST", "/emailCampaigns/:campaignId/exportRecipients", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly notifyURL: Schema.optionalKey<Schema.String>;
    readonly recipientsType: Schema.Literals<readonly ["all", "nonClickers", "nonOpeners", "clickers", "openers", "softBounces", "hardBounces", "unsubscribed"]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly processId: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAbTestCampaignResult", "GET", "/emailCampaigns/:campaignId/abTestCampaignResult", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly clickRate: Schema.optionalKey<Schema.String>;
    readonly clickedLinks: Schema.optionalKey<Schema.Struct<{
        readonly "Version A": Schema.$Array<Schema.Struct<{
            readonly clickRate: Schema.String;
            readonly clicksCount: Schema.Number;
            readonly link: Schema.String;
        }>>;
        readonly "Version B": Schema.$Array<Schema.Struct<{
            readonly clickRate: Schema.String;
            readonly clicksCount: Schema.Number;
            readonly link: Schema.String;
        }>>;
    }>>;
    readonly openRate: Schema.optionalKey<Schema.String>;
    readonly statistics: Schema.optionalKey<Schema.Struct<{
        readonly clicks: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly complaints: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly hardBounces: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly openers: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly softBounces: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
        readonly unsubscribed: Schema.Struct<{
            readonly "Version A": Schema.String;
            readonly "Version B": Schema.String;
        }>;
    }>>;
    readonly winningCriteria: Schema.optionalKey<Schema.Literals<readonly ["Open", "Click"]>>;
    readonly winningSubjectLine: Schema.optionalKey<Schema.String>;
    readonly winningVersion: Schema.optionalKey<Schema.Literals<readonly ["notAvailable", "pending", "tie", "A", "B"]>>;
    readonly winningVersionRate: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getEmailCampaign", "GET", "/emailCampaigns/:campaignId", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly statistics: Schema.optionalKey<Schema.Literals<readonly ["globalStats", "linksStats", "statsByDomain", "statsByDevice", "statsByBrowser"]>>;
    readonly excludeHtmlContent: Schema.optionalKey<Schema.Boolean>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly attachmentFile: Schema.optionalKey<Schema.String>;
    readonly abTesting: Schema.optionalKey<Schema.Boolean>;
    readonly id: Schema.Number;
    readonly name: Schema.String;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
    readonly splitRule: Schema.optionalKey<Schema.Int>;
    readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly subjectA: Schema.optionalKey<Schema.String>;
    readonly subjectB: Schema.optionalKey<Schema.String>;
    readonly type: Schema.Literals<readonly ["classic", "trigger"]>;
    readonly winnerCriteria: Schema.optionalKey<Schema.String>;
    readonly winnerDelay: Schema.optionalKey<Schema.Int>;
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly createdAt: Schema.String;
    readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
        readonly duration: Schema.optionalKey<Schema.Number>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
    }>>;
    readonly footer: Schema.String;
    readonly header: Schema.String;
    readonly htmlContent: Schema.String;
    readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
    readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
    readonly modifiedAt: Schema.String;
    readonly recurring: Schema.optionalKey<Schema.Boolean>;
    readonly replyTo: Schema.String;
    readonly returnBounce: Schema.optionalKey<Schema.Number>;
    readonly sender: Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
    readonly sentDate: Schema.optionalKey<Schema.String>;
    readonly shareLink: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly testSent: Schema.Boolean;
    readonly toField: Schema.optionalKey<Schema.String>;
    readonly utmCampaignValue: Schema.optionalKey<Schema.String>;
    readonly utmContent: Schema.optionalKey<Schema.String>;
    readonly utmID: Schema.optionalKey<Schema.Number>;
    readonly utmId: Schema.optionalKey<Schema.String>;
    readonly utmMedium: Schema.optionalKey<Schema.String>;
    readonly utmSource: Schema.optionalKey<Schema.String>;
    readonly utmTerm: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly exclusionLists: Schema.$Array<Schema.Number>;
        readonly lists: Schema.$Array<Schema.Number>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>;
    readonly statistics: Schema.Struct<{
        readonly campaignStats: Schema.$Array<Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>>;
        readonly globalStats: Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>;
        readonly linksStats: Schema.$Record<Schema.String, Schema.Number>;
        readonly mirrorClick: Schema.Number;
        readonly remaining: Schema.Number;
        readonly statsByBrowser: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly clickers: Schema.Number;
            readonly uniqueClicks: Schema.Number;
            readonly uniqueViews: Schema.Number;
            readonly viewed: Schema.Number;
        }>>>;
        readonly statsByDevice: Schema.optionalKey<Schema.Struct<{
            readonly desktop: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly mobile: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly tablet: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly unknown: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
        }>>;
        readonly statsByDomain: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
            readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly deferred: Schema.optionalKey<Schema.Number>;
            readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly estimatedViews: Schema.optionalKey<Schema.Number>;
            readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly listId: Schema.optionalKey<Schema.Number>;
            readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
            readonly returnBounce: Schema.optionalKey<Schema.Number>;
            readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
            readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
        }>>>;
    }>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getEmailCampaigns", "GET", "/emailCampaigns", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly type: Schema.optionalKey<Schema.Literals<readonly ["classic", "trigger"]>>;
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["suspended", "archive", "sent", "queued", "draft", "inProcess", "inReview", "cancelling", "cancelled"]>>;
    readonly statistics: Schema.optionalKey<Schema.Literals<readonly ["globalStats", "linksStats", "statsByDomain"]>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<EmailCampaignsGetParametersSort, EmailCampaignsGetParametersSort, never, never>>>;
    readonly excludeHtmlContent: Schema.optionalKey<Schema.Boolean>;
    readonly excludePdfAttachment: Schema.optionalKey<Schema.Boolean>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly campaigns: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly attachmentFile: Schema.optionalKey<Schema.String>;
        readonly abTesting: Schema.optionalKey<Schema.Boolean>;
        readonly id: Schema.Number;
        readonly name: Schema.String;
        readonly previewText: Schema.optionalKey<Schema.String>;
        readonly scheduledAt: Schema.optionalKey<Schema.String>;
        readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
        readonly splitRule: Schema.optionalKey<Schema.Int>;
        readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "in_process", "in_review", "cancelling", "cancelled"]>;
        readonly subject: Schema.optionalKey<Schema.String>;
        readonly subjectA: Schema.optionalKey<Schema.String>;
        readonly subjectB: Schema.optionalKey<Schema.String>;
        readonly type: Schema.Literals<readonly ["classic", "trigger"]>;
        readonly winnerCriteria: Schema.optionalKey<Schema.String>;
        readonly winnerDelay: Schema.optionalKey<Schema.Int>;
        readonly attachmentUrl: Schema.optionalKey<Schema.String>;
        readonly createdAt: Schema.String;
        readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
            readonly duration: Schema.optionalKey<Schema.Number>;
            readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
        }>>;
        readonly footer: Schema.String;
        readonly header: Schema.String;
        readonly htmlContent: Schema.String;
        readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
        readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
        readonly modifiedAt: Schema.String;
        readonly recurring: Schema.optionalKey<Schema.Boolean>;
        readonly replyTo: Schema.String;
        readonly returnBounce: Schema.optionalKey<Schema.Number>;
        readonly sender: Schema.Struct<{
            readonly email: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>;
        readonly sentDate: Schema.optionalKey<Schema.String>;
        readonly shareLink: Schema.optionalKey<Schema.String>;
        readonly tag: Schema.optionalKey<Schema.String>;
        readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly testSent: Schema.Boolean;
        readonly toField: Schema.optionalKey<Schema.String>;
        readonly utmCampaignValue: Schema.optionalKey<Schema.String>;
        readonly utmContent: Schema.optionalKey<Schema.String>;
        readonly utmID: Schema.optionalKey<Schema.Number>;
        readonly utmId: Schema.optionalKey<Schema.String>;
        readonly utmMedium: Schema.optionalKey<Schema.String>;
        readonly utmSource: Schema.optionalKey<Schema.String>;
        readonly utmTerm: Schema.optionalKey<Schema.String>;
        readonly recipients: Schema.Struct<{
            readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
            readonly exclusionLists: Schema.$Array<Schema.Number>;
            readonly lists: Schema.$Array<Schema.Number>;
            readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        }>;
        readonly statistics: Schema.Struct<{
            readonly campaignStats: Schema.$Array<Schema.Struct<{
                readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly deferred: Schema.optionalKey<Schema.Number>;
                readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly estimatedViews: Schema.optionalKey<Schema.Number>;
                readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly listId: Schema.optionalKey<Schema.Number>;
                readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
                readonly returnBounce: Schema.optionalKey<Schema.Number>;
                readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
                readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            }>>;
            readonly globalStats: Schema.Struct<{
                readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly deferred: Schema.optionalKey<Schema.Number>;
                readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly estimatedViews: Schema.optionalKey<Schema.Number>;
                readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly listId: Schema.optionalKey<Schema.Number>;
                readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
                readonly returnBounce: Schema.optionalKey<Schema.Number>;
                readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
                readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            }>;
            readonly linksStats: Schema.$Record<Schema.String, Schema.Number>;
            readonly mirrorClick: Schema.Number;
            readonly remaining: Schema.Number;
            readonly statsByBrowser: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly clickers: Schema.Number;
                readonly uniqueClicks: Schema.Number;
                readonly uniqueViews: Schema.Number;
                readonly viewed: Schema.Number;
            }>>>;
            readonly statsByDevice: Schema.optionalKey<Schema.Struct<{
                readonly desktop: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
                readonly mobile: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
                readonly tablet: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
                readonly unknown: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                    readonly clickers: Schema.Number;
                    readonly uniqueClicks: Schema.Number;
                    readonly uniqueViews: Schema.Number;
                    readonly viewed: Schema.Number;
                }>>>;
            }>>;
            readonly statsByDomain: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Struct<{
                readonly appleMppOpens: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly clickers: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly complaints: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly deferred: Schema.optionalKey<Schema.Number>;
                readonly delivered: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly estimatedViews: Schema.optionalKey<Schema.Number>;
                readonly hardBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly listId: Schema.optionalKey<Schema.Number>;
                readonly opensRate: Schema.Union<readonly [Schema.String, Schema.Null]>;
                readonly returnBounce: Schema.optionalKey<Schema.Number>;
                readonly sent: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly softBounces: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly trackableViewsRate: Schema.optionalKey<Schema.String>;
                readonly uniqueClicks: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly uniqueViews: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly unsubscriptions: Schema.Union<readonly [Schema.Int, Schema.Null]>;
                readonly viewed: Schema.Union<readonly [Schema.Int, Schema.Null]>;
            }>>>;
        }>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSharedTemplateUrl", "GET", "/emailCampaigns/:campaignId/sharedUrl", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly sharedUrl: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendEmailCampaignNow", "POST", "/emailCampaigns/:campaignId/sendNow", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendReport", "POST", "/emailCampaigns/:campaignId/sendReport", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly email: Schema.Struct<{
        readonly body: Schema.String;
        readonly to: Schema.$Array<Schema.String>;
    }>;
    readonly language: Schema.optionalKey<Schema.suspend<Schema.Codec<SendReportLanguage, SendReportLanguage, never, never>>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendTestEmail", "POST", "/emailCampaigns/:campaignId/sendTest", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly emailTo: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateCampaignStatus", "PUT", "/emailCampaigns/:campaignId/status", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["suspended", "archive", "darchive", "sent", "queued", "replicate", "replicateTemplate", "cancel", "draft"]>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateEmailCampaign", "PUT", "/emailCampaigns/:campaignId", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly abTesting: Schema.optionalKey<Schema.Boolean>;
    readonly attachmentUrl: Schema.optionalKey<Schema.String>;
    readonly emailExpirationDate: Schema.optionalKey<Schema.Struct<{
        readonly duration: Schema.optionalKey<Schema.Number>;
        readonly unit: Schema.optionalKey<Schema.Literals<readonly ["days", "weeks", "months"]>>;
    }>>;
    readonly footer: Schema.optionalKey<Schema.String>;
    readonly header: Schema.optionalKey<Schema.String>;
    readonly htmlContent: Schema.optionalKey<Schema.String>;
    readonly htmlUrl: Schema.optionalKey<Schema.String>;
    readonly increaseRate: Schema.optionalKey<Schema.Number>;
    readonly initialQuota: Schema.optionalKey<Schema.Number>;
    readonly inlineImageActivation: Schema.optionalKey<Schema.Boolean>;
    readonly ipWarmupEnable: Schema.optionalKey<Schema.Boolean>;
    readonly mirrorActive: Schema.optionalKey<Schema.Boolean>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly params: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly previewText: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.optionalKey<Schema.Struct<{
        readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly exclusionSegmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segmentIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>>;
    readonly recurring: Schema.optionalKey<Schema.Boolean>;
    readonly replyTo: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sendAtBestTime: Schema.optionalKey<Schema.Boolean>;
    readonly sender: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.Number>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>>;
    readonly splitRule: Schema.optionalKey<Schema.Number>;
    readonly subject: Schema.optionalKey<Schema.String>;
    readonly subjectA: Schema.optionalKey<Schema.String>;
    readonly subjectB: Schema.optionalKey<Schema.String>;
    readonly tag: Schema.optionalKey<Schema.String>;
    readonly toField: Schema.optionalKey<Schema.String>;
    readonly unsubscriptionPageId: Schema.optionalKey<Schema.String>;
    readonly updateFormId: Schema.optionalKey<Schema.String>;
    readonly utmCampaign: Schema.optionalKey<Schema.String>;
    readonly utmContent: Schema.optionalKey<Schema.String>;
    readonly utmId: Schema.optionalKey<Schema.String>;
    readonly utmMedium: Schema.optionalKey<Schema.String>;
    readonly utmSource: Schema.optionalKey<Schema.String>;
    readonly utmTerm: Schema.optionalKey<Schema.String>;
    readonly winnerCriteria: Schema.optionalKey<Schema.Literals<readonly ["open", "click"]>>;
    readonly winnerDelay: Schema.optionalKey<Schema.Number>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"uploadImageToGallery", "POST", "/emailCampaigns/images", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly imageUrl: Schema.String;
    readonly name: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly url: Schema.optionalKey<Schema.String>;
}>>, never, never, never>, false>;
declare class EmailCampaignsGroup extends EmailCampaignsGroup_base {
}
declare const BrandingGroup_base: HttpApiGroup.HttpApiGroup<"branding", HttpApiEndpoint.HttpApiEndpoint<"fetchBrandFromWebsite", "POST", "/branding/brand-fetch", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly website: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly domain: Schema.optionalKey<Schema.String>;
    readonly branding: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getBrand", "GET", "/branding/brand", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly website: Schema.optionalKey<Schema.String>;
    readonly branding: Schema.optionalKey<Schema.Struct<{
        readonly name: Schema.optionalKey<Schema.String>;
        readonly domain: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly logo: Schema.optionalKey<Schema.String>;
        readonly colors: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly fonts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly name: Schema.optionalKey<Schema.String>;
            readonly role: Schema.optionalKey<Schema.Literals<readonly ["paragraph", "headings"]>>;
            readonly type: Schema.optionalKey<Schema.Literals<readonly ["standard", "webfont", "custom"]>>;
            readonly fallback: Schema.optionalKey<Schema.String>;
            readonly id: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly socialMediaLinks: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly url: Schema.optionalKey<Schema.String>;
            readonly title: Schema.optionalKey<Schema.String>;
            readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly socialMediaIcons: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.String>;
            readonly title: Schema.optionalKey<Schema.String>;
            readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly fetched: Schema.optionalKey<Schema.Boolean>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSocialIcons", "GET", "/branding/social-icons", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly socialMediaIcons: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly title: Schema.optionalKey<Schema.String>;
        readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateBrand", "POST", "/branding/brand", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly partialUpdateField: Schema.optionalKey<Schema.Literals<readonly ["logo", "colors", "socialMediaLinks", "fonts"]>>;
    readonly logo: Schema.optionalKey<Schema.String>;
    readonly colors: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly fonts: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly name: Schema.String;
        readonly role: Schema.Literals<readonly ["paragraph", "headings"]>;
        readonly type: Schema.Literals<readonly ["standard", "webfont", "custom"]>;
        readonly fallback: Schema.optionalKey<Schema.String>;
        readonly id: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly socialMediaLinks: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly name: Schema.String;
        readonly url: Schema.String;
    }>>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateBrandWebsite", "PUT", "/branding/account/website", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly website: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly message: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"upsertSocialIcon", "POST", "/branding/social-icons", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly title: Schema.String;
    readonly thumbnailUrl: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly title: Schema.optionalKey<Schema.String>;
    readonly thumbnailUrl: Schema.optionalKey<Schema.String>;
}>>, never, never, never>, false>;
declare class BrandingGroup extends BrandingGroup_base {
}
declare const SmsCampaignsGroup_base: HttpApiGroup.HttpApiGroup<"smsCampaigns", HttpApiEndpoint.HttpApiEndpoint<"createSmsCampaign", "POST", "/smsCampaigns", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly content: Schema.String;
    readonly name: Schema.String;
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.optionalKey<Schema.Struct<{
        readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.$Array<Schema.Number>;
    }>>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.String;
    readonly unicodeEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteSmsCampaign", "DELETE", "/smsCampaigns/:campaignId", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSmsCampaign", "GET", "/smsCampaigns/:campaignId", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly content: Schema.String;
    readonly createdAt: Schema.String;
    readonly id: Schema.Number;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.String;
    readonly sentDate: Schema.optionalKey<Schema.String>;
    readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "inProcess"]>;
    readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly exclusionLists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly lists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly id: Schema.optionalKey<Schema.Number>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
    }>;
    readonly statistics: Schema.Struct<{
        readonly answered: Schema.Number;
        readonly delivered: Schema.Number;
        readonly hardBounces: Schema.Number;
        readonly processing: Schema.Number;
        readonly sent: Schema.Number;
        readonly softBounces: Schema.Number;
        readonly unsubscriptions: Schema.Number;
    }>;
    readonly tags: Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getSmsCampaigns", "GET", "/smsCampaigns", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["suspended", "archive", "sent", "queued", "draft", "inProcess"]>>;
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<SmsCampaignsGetParametersSort, SmsCampaignsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly campaigns: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly content: Schema.String;
        readonly createdAt: Schema.String;
        readonly id: Schema.Number;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly organisationPrefix: Schema.optionalKey<Schema.String>;
        readonly scheduledAt: Schema.optionalKey<Schema.String>;
        readonly sender: Schema.String;
        readonly sentDate: Schema.optionalKey<Schema.String>;
        readonly status: Schema.Literals<readonly ["draft", "sent", "archive", "queued", "suspended", "inProcess"]>;
        readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
        readonly recipients: Schema.Struct<{
            readonly excludedSegments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
            readonly exclusionLists: Schema.$Array<Schema.Number>;
            readonly lists: Schema.$Array<Schema.Number>;
            readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        }>;
        readonly statistics: Schema.Struct<{
            readonly answered: Schema.Number;
            readonly delivered: Schema.Number;
            readonly hardBounces: Schema.Number;
            readonly processing: Schema.Number;
            readonly sent: Schema.Number;
            readonly softBounces: Schema.Number;
            readonly unsubscriptions: Schema.Number;
        }>;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"requestSmsRecipientExport", "POST", "/smsCampaigns/:campaignId/exportRecipients", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly notifyURL: Schema.optionalKey<Schema.String>;
    readonly recipientsType: Schema.Literals<readonly ["all", "delivered", "answered", "softBounces", "hardBounces", "unsubscribed"]>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly processId: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendSmsCampaignNow", "POST", "/smsCampaigns/:campaignId/sendNow", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendSmsReport", "POST", "/smsCampaigns/:campaignId/sendReport", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly email: Schema.Struct<{
        readonly body: Schema.String;
        readonly to: Schema.$Array<Schema.String>;
    }>;
    readonly language: Schema.optionalKey<Schema.suspend<Schema.Codec<SendReportLanguage, SendReportLanguage, never, never>>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendTestSms", "POST", "/smsCampaigns/:campaignId/sendTest", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly phoneNumber: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateSmsCampaign", "PUT", "/smsCampaigns/:campaignId", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly content: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly organisationPrefix: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.optionalKey<Schema.Struct<{
        readonly exclusionListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.$Array<Schema.Number>;
    }>>;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly sender: Schema.optionalKey<Schema.String>;
    readonly unicodeEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly unsubscribeInstruction: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateSmsCampaignStatus", "PUT", "/smsCampaigns/:campaignId/status", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly status: Schema.optionalKey<Schema.Literals<readonly ["suspended", "archive", "darchive", "sent", "queued", "replicate", "replicateTemplate", "cancel", "draft"]>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class SmsCampaignsGroup extends SmsCampaignsGroup_base {
}
declare const WhatsAppCampaignsGroup_base: HttpApiGroup.HttpApiGroup<"whatsAppCampaigns", HttpApiEndpoint.HttpApiEndpoint<"createWhatsAppCampaign", "POST", "/whatsappCampaigns", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.String;
    readonly recipients: Schema.Struct<{
        readonly excludedListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>;
    readonly scheduledAt: Schema.String;
    readonly templateId: Schema.Int;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createWhatsAppTemplate", "POST", "/whatsappCampaigns/template", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly bodyText: Schema.String;
    readonly category: Schema.Literals<readonly ["MARKETING", "UTILITY"]>;
    readonly headerText: Schema.optionalKey<Schema.String>;
    readonly language: Schema.String;
    readonly mediaUrl: Schema.optionalKey<Schema.String>;
    readonly name: Schema.String;
    readonly source: Schema.optionalKey<Schema.Literals<readonly ["Automation", "Conversations"]>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteWhatsAppCampaign", "DELETE", "/whatsappCampaigns/:campaignId", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getWhatsAppCampaign", "GET", "/whatsappCampaigns/:campaignId", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly campaignName: Schema.String;
    readonly campaignStatus: Schema.Literals<readonly ["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]>;
    readonly createdAt: Schema.String;
    readonly id: Schema.Number;
    readonly modifiedAt: Schema.String;
    readonly scheduledAt: Schema.optionalKey<Schema.String>;
    readonly recipients: Schema.Struct<{
        readonly excludedLists: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly includedLists: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly type: Schema.optionalKey<Schema.String>;
    }>;
    readonly senderNumber: Schema.String;
    readonly stats: Schema.optionalKey<Schema.Struct<{
        readonly delivered: Schema.Int;
        readonly notSent: Schema.Int;
        readonly read: Schema.Int;
        readonly sent: Schema.Int;
        readonly unsubscribe: Schema.Int;
    }>>;
    readonly template: Schema.Struct<{
        readonly body_variables: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly datatype: Schema.optionalKey<Schema.String>;
            readonly default: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly button_type: Schema.optionalKey<Schema.String>;
        readonly category: Schema.optionalKey<Schema.String>;
        readonly components: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly text: Schema.optionalKey<Schema.String>;
            readonly type: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly contains_button: Schema.optionalKey<Schema.Boolean>;
        readonly display_header: Schema.optionalKey<Schema.Boolean>;
        readonly header_type: Schema.optionalKey<Schema.String>;
        readonly header_variables: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly datatype: Schema.optionalKey<Schema.String>;
            readonly default: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly hide_footer: Schema.optionalKey<Schema.Boolean>;
        readonly language: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
    }>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getWhatsAppCampaigns", "GET", "/whatsappCampaigns", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<WhatsappCampaignsGetParametersSort, WhatsappCampaignsGetParametersSort, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly campaigns: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly campaignName: Schema.String;
        readonly campaignStatus: Schema.Literals<readonly ["draft", "scheduled", "pending", "approved", "running", "suspended", "rejected", "sent"]>;
        readonly createdAt: Schema.String;
        readonly errorReason: Schema.optionalKey<Schema.String>;
        readonly id: Schema.Number;
        readonly invalidatedContacts: Schema.optionalKey<Schema.Number>;
        readonly modifiedAt: Schema.String;
        readonly readPercentage: Schema.optionalKey<Schema.String>;
        readonly scheduledAt: Schema.String;
        readonly stats: Schema.optionalKey<Schema.Struct<{
            readonly delivered: Schema.Int;
            readonly notSent: Schema.Int;
            readonly read: Schema.Int;
            readonly sent: Schema.Int;
            readonly unsubscribe: Schema.Int;
        }>>;
        readonly templateId: Schema.String;
    }>>>;
    readonly count: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getWhatsAppConfig", "GET", "/whatsappCampaigns/config", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly businessStatus: Schema.optionalKey<Schema.String>;
    readonly phoneNumberNameStatus: Schema.optionalKey<Schema.Literals<readonly ["APPROVED", "PENDING", "REJECTED"]>>;
    readonly phoneNumberQuality: Schema.optionalKey<Schema.Literals<readonly ["GREEN", "YELLOW", "RED"]>>;
    readonly sendingLimit: Schema.optionalKey<Schema.String>;
    readonly whatsappBusinessAccountId: Schema.optionalKey<Schema.String>;
    readonly whatsappBusinessAccountStatus: Schema.optionalKey<Schema.Literals<readonly ["APPROVED", "PENDING", "REJECTED"]>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getWhatsAppTemplates", "GET", "/whatsappCampaigns/template-list", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly startDate: Schema.optionalKey<Schema.String>;
    readonly endDate: Schema.optionalKey<Schema.String>;
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<WhatsappCampaignsTemplateListGetParametersSort, WhatsappCampaignsTemplateListGetParametersSort, never, never>>>;
    readonly source: Schema.optionalKey<Schema.Literals<readonly ["Automation", "Conversations"]>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly templates: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly category: Schema.String;
        readonly createdAt: Schema.String;
        readonly errorReason: Schema.optionalKey<Schema.String>;
        readonly id: Schema.Number;
        readonly language: Schema.String;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly status: Schema.String;
        readonly type: Schema.String;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"sendWhatsAppTemplateApproval", "POST", "/whatsappCampaigns/template/approval/:templateId", Schema.toCodecStringTree<Schema.Struct<{
    readonly templateId: Schema.Number;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateWhatsAppCampaign", "PUT", "/whatsappCampaigns/:campaignId", Schema.toCodecStringTree<Schema.Struct<{
    readonly campaignId: Schema.Number;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly campaignName: Schema.optionalKey<Schema.String>;
    readonly campaignStatus: Schema.optionalKey<Schema.suspend<Schema.Codec<WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus, WhatsappCampaignsCampaignIdPutRequestBodyContentApplicationJsonSchemaCampaignStatus, never, never>>>;
    readonly recipients: Schema.optionalKey<Schema.Struct<{
        readonly excludedListIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly listIds: Schema.optionalKey<Schema.$Array<Schema.Number>>;
        readonly segments: Schema.optionalKey<Schema.$Array<Schema.Number>>;
    }>>;
    readonly rescheduleFor: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never>, false>;
declare class WhatsAppCampaignsGroup extends WhatsAppCampaignsGroup_base {
}
declare const MarketingCampaigns_base: HttpApi.HttpApi<"MarketingCampaigns", typeof EmailCampaignsGroup | typeof BrandingGroup | typeof SmsCampaignsGroup | typeof WhatsAppCampaignsGroup>;
export declare class MarketingCampaigns extends MarketingCampaigns_base {
}
export {};
