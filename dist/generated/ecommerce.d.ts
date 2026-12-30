import * as Schema from "effect/Schema";
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSecurity } from "effect/http-api";
export type OrderBilling = {
    readonly "address"?: string;
    readonly "city"?: string;
    readonly "country"?: string;
    readonly "countryCode"?: string;
    readonly "paymentMethod"?: string;
    readonly "phone"?: string;
    readonly "postCode"?: string;
    readonly "region"?: string;
};
export declare const OrderBilling: Schema.Struct<{
    readonly address: Schema.optionalKey<Schema.String>;
    readonly city: Schema.optionalKey<Schema.String>;
    readonly country: Schema.optionalKey<Schema.String>;
    readonly countryCode: Schema.optionalKey<Schema.String>;
    readonly paymentMethod: Schema.optionalKey<Schema.String>;
    readonly phone: Schema.optionalKey<Schema.String>;
    readonly postCode: Schema.optionalKey<Schema.String>;
    readonly region: Schema.optionalKey<Schema.String>;
}>;
export type OrderIdentifiers = {
    readonly "email_id"?: string;
    readonly "ext_id"?: string;
    readonly "loyalty_subscription_id"?: string;
    readonly "phone_id"?: string;
};
export declare const OrderIdentifiers: Schema.Struct<{
    readonly email_id: Schema.optionalKey<Schema.String>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly loyalty_subscription_id: Schema.optionalKey<Schema.String>;
    readonly phone_id: Schema.optionalKey<Schema.String>;
}>;
export type OrderProductsItems = {
    readonly "price": number;
    readonly "productId": string;
    readonly "sku"?: string;
    readonly "variantId"?: string;
    readonly "quantity"?: number;
    readonly "quantityFloat"?: number;
};
export declare const OrderProductsItems: Schema.Struct<{
    readonly price: Schema.Number;
    readonly productId: Schema.String;
    readonly sku: Schema.optionalKey<Schema.String>;
    readonly variantId: Schema.optionalKey<Schema.String>;
    readonly quantity: Schema.optionalKey<Schema.Int>;
    readonly quantityFloat: Schema.optionalKey<Schema.Number>;
}>;
export type OrderShipping = {
    readonly "address"?: string;
    readonly "city"?: string;
    readonly "country"?: string;
    readonly "countryCode"?: string;
    readonly "name"?: string;
    readonly "phone"?: string;
    readonly "postCode"?: string;
    readonly "region"?: string;
};
export declare const OrderShipping: Schema.Struct<{
    readonly address: Schema.optionalKey<Schema.String>;
    readonly city: Schema.optionalKey<Schema.String>;
    readonly country: Schema.optionalKey<Schema.String>;
    readonly countryCode: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly phone: Schema.optionalKey<Schema.String>;
    readonly postCode: Schema.optionalKey<Schema.String>;
    readonly region: Schema.optionalKey<Schema.String>;
}>;
export type OrderMetaInfo = string | number | boolean;
export declare const OrderMetaInfo: Schema.Union<readonly [Schema.String, Schema.Number, Schema.Boolean]>;
export type Order = {
    readonly "amount": number;
    readonly "billing"?: OrderBilling;
    readonly "coupons"?: globalThis.ReadonlyArray<string>;
    readonly "createdAt": string;
    readonly "id": string;
    readonly "identifiers"?: OrderIdentifiers;
    readonly "products": globalThis.ReadonlyArray<OrderProductsItems>;
    readonly "shipping"?: OrderShipping;
    readonly "status": string;
    readonly "storeId"?: string;
    readonly "updatedAt": string;
    readonly "metaInfo"?: {
        readonly [x: string]: OrderMetaInfo;
    };
};
export declare const Order: Schema.Struct<{
    readonly amount: Schema.Number;
    readonly billing: Schema.optionalKey<Schema.Struct<{
        readonly address: Schema.optionalKey<Schema.String>;
        readonly city: Schema.optionalKey<Schema.String>;
        readonly country: Schema.optionalKey<Schema.String>;
        readonly countryCode: Schema.optionalKey<Schema.String>;
        readonly paymentMethod: Schema.optionalKey<Schema.String>;
        readonly phone: Schema.optionalKey<Schema.String>;
        readonly postCode: Schema.optionalKey<Schema.String>;
        readonly region: Schema.optionalKey<Schema.String>;
    }>>;
    readonly coupons: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly createdAt: Schema.String;
    readonly id: Schema.String;
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly email_id: Schema.optionalKey<Schema.String>;
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly loyalty_subscription_id: Schema.optionalKey<Schema.String>;
        readonly phone_id: Schema.optionalKey<Schema.String>;
    }>>;
    readonly products: Schema.$Array<Schema.Struct<{
        readonly price: Schema.Number;
        readonly productId: Schema.String;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly variantId: Schema.optionalKey<Schema.String>;
        readonly quantity: Schema.optionalKey<Schema.Int>;
        readonly quantityFloat: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly shipping: Schema.optionalKey<Schema.Struct<{
        readonly address: Schema.optionalKey<Schema.String>;
        readonly city: Schema.optionalKey<Schema.String>;
        readonly country: Schema.optionalKey<Schema.String>;
        readonly countryCode: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly phone: Schema.optionalKey<Schema.String>;
        readonly postCode: Schema.optionalKey<Schema.String>;
        readonly region: Schema.optionalKey<Schema.String>;
    }>>;
    readonly status: Schema.String;
    readonly storeId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.String;
    readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Number, Schema.Boolean]>>>;
}>;
export type Ecommerce_createBatchOrder_Response_202 = {
    readonly "count"?: number;
    readonly "batch_id": number | null;
};
export declare const Ecommerce_createBatchOrder_Response_202: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly batch_id: Schema.Union<readonly [Schema.Finite, Schema.Null]>;
}>;
export type OrdersGetParametersSort = "asc" | "desc";
export declare const OrdersGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type Ecommerce_getOrders_Response_200 = {
    readonly [x: string]: Schema.Json;
};
export declare const Ecommerce_getOrders_Response_200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type ProductsGetParametersSort = "asc" | "desc";
export declare const ProductsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type ProductsGetParametersSortByField = "created_at" | "name" | "price" | "id";
export declare const ProductsGetParametersSortByField: Schema.Literals<readonly ["created_at", "name", "price", "id"]>;
export type GetProductDetailsMetaInfo = {
    readonly [x: string]: Schema.Json;
};
export declare const GetProductDetailsMetaInfo: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type GetProductDetails = {
    readonly "brand"?: string;
    readonly "categories"?: globalThis.ReadonlyArray<string>;
    readonly "createdAt": string;
    readonly "description"?: string;
    readonly "id": string;
    readonly "imageUrl"?: string;
    readonly "isDeleted"?: boolean;
    readonly "metaInfo"?: GetProductDetailsMetaInfo;
    readonly "modifiedAt": string;
    readonly "name": string;
    readonly "parentId"?: string;
    readonly "price"?: string;
    readonly "alternativePrice"?: string;
    readonly "s3Original"?: string;
    readonly "s3ThumbAnalytics": string;
    readonly "s3ThumbEditor": string;
    readonly "sku"?: string;
    readonly "stock"?: number;
    readonly "url"?: string;
};
export declare const GetProductDetails: Schema.Struct<{
    readonly brand: Schema.optionalKey<Schema.String>;
    readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly createdAt: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly imageUrl: Schema.optionalKey<Schema.String>;
    readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
    readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly parentId: Schema.optionalKey<Schema.String>;
    readonly price: Schema.optionalKey<Schema.String>;
    readonly alternativePrice: Schema.optionalKey<Schema.String>;
    readonly s3Original: Schema.optionalKey<Schema.String>;
    readonly s3ThumbAnalytics: Schema.String;
    readonly s3ThumbEditor: Schema.String;
    readonly sku: Schema.optionalKey<Schema.String>;
    readonly stock: Schema.optionalKey<Schema.Number>;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type Ecommerce_getProducts_Response_200 = {
    readonly "count": number;
    readonly "products": globalThis.ReadonlyArray<GetProductDetails>;
};
export declare const Ecommerce_getProducts_Response_200: Schema.Struct<{
    readonly count: Schema.Number;
    readonly products: Schema.$Array<Schema.Struct<{
        readonly brand: Schema.optionalKey<Schema.String>;
        readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.String;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly id: Schema.String;
        readonly imageUrl: Schema.optionalKey<Schema.String>;
        readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
        readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly parentId: Schema.optionalKey<Schema.String>;
        readonly price: Schema.optionalKey<Schema.String>;
        readonly alternativePrice: Schema.optionalKey<Schema.String>;
        readonly s3Original: Schema.optionalKey<Schema.String>;
        readonly s3ThumbAnalytics: Schema.String;
        readonly s3ThumbEditor: Schema.String;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly stock: Schema.optionalKey<Schema.Number>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type ProductsPostRequestBodyContentApplicationJsonSchemaMetaInfo = string | number;
export declare const ProductsPostRequestBodyContentApplicationJsonSchemaMetaInfo: Schema.Union<readonly [Schema.String, Schema.Int]>;
export type Ecommerce_createUpdateProduct_Response_201 = {
    readonly "id"?: string;
};
export declare const Ecommerce_createUpdateProduct_Response_201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItemsMetaInfo = string | number;
export declare const ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItemsMetaInfo: Schema.Union<readonly [Schema.String, Schema.Int]>;
export type ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItems = {
    readonly "brand"?: string;
    readonly "categories"?: globalThis.ReadonlyArray<string>;
    readonly "deletedAt"?: string;
    readonly "description"?: string;
    readonly "id": string;
    readonly "imageUrl"?: string;
    readonly "isDeleted"?: boolean;
    readonly "metaInfo"?: {
        readonly [x: string]: ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItemsMetaInfo;
    };
    readonly "name": string;
    readonly "parentId"?: string;
    readonly "price"?: string;
    readonly "alternativePrice"?: string;
    readonly "sku"?: string;
    readonly "stock"?: number;
    readonly "url"?: string;
};
export declare const ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItems: Schema.Struct<{
    readonly brand: Schema.optionalKey<Schema.String>;
    readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly deletedAt: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly imageUrl: Schema.optionalKey<Schema.String>;
    readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
    readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int]>>>;
    readonly name: Schema.String;
    readonly parentId: Schema.optionalKey<Schema.String>;
    readonly price: Schema.optionalKey<Schema.String>;
    readonly alternativePrice: Schema.optionalKey<Schema.String>;
    readonly sku: Schema.optionalKey<Schema.String>;
    readonly stock: Schema.optionalKey<Schema.Number>;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type Ecommerce_createUpdateBatchProducts_Response_201 = {
    readonly "createdCount"?: number;
    readonly "updatedCount"?: number;
};
export declare const Ecommerce_createUpdateBatchProducts_Response_201: Schema.Struct<{
    readonly createdCount: Schema.optionalKey<Schema.Number>;
    readonly updatedCount: Schema.optionalKey<Schema.Number>;
}>;
export type ProductsIdAlertsTypePostParametersType = "back_in_stock";
export declare const ProductsIdAlertsTypePostParametersType: Schema.Literal<"back_in_stock">;
export type ProductsIdAlertsTypePostRequestBodyContentApplicationJsonSchemaContactIdentifiers = {
    readonly "email"?: string;
    readonly "ext_id"?: string;
    readonly "sms"?: string;
};
export declare const ProductsIdAlertsTypePostRequestBodyContentApplicationJsonSchemaContactIdentifiers: Schema.Struct<{
    readonly email: Schema.optionalKey<Schema.String>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly sms: Schema.optionalKey<Schema.String>;
}>;
export type ProductsIdAlertsTypeDeleteParametersType = "back_in_stock";
export declare const ProductsIdAlertsTypeDeleteParametersType: Schema.Literal<"back_in_stock">;
export type CategoriesGetParametersSort = "asc" | "desc";
export declare const CategoriesGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type GetCategoryDetails = {
    readonly "createdAt": string;
    readonly "id": string;
    readonly "isDeleted": boolean;
    readonly "modifiedAt": string;
    readonly "name": string;
    readonly "url"?: string;
};
export declare const GetCategoryDetails: Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly id: Schema.String;
    readonly isDeleted: Schema.Boolean;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type Ecommerce_getCategories_Response_200 = {
    readonly "categories": globalThis.ReadonlyArray<GetCategoryDetails>;
    readonly "count": number;
};
export declare const Ecommerce_getCategories_Response_200: Schema.Struct<{
    readonly categories: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.String;
        readonly id: Schema.String;
        readonly isDeleted: Schema.Boolean;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
    readonly count: Schema.Number;
}>;
export type Ecommerce_createUpdateCategory_Response_201 = {
    readonly "id"?: string;
};
export declare const Ecommerce_createUpdateCategory_Response_201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type CategoriesBatchPostRequestBodyContentApplicationJsonSchemaCategoriesItems = {
    readonly "deletedAt"?: string;
    readonly "id": string;
    readonly "isDeleted"?: boolean;
    readonly "name"?: string;
    readonly "url"?: string;
};
export declare const CategoriesBatchPostRequestBodyContentApplicationJsonSchemaCategoriesItems: Schema.Struct<{
    readonly deletedAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type Ecommerce_createUpdateBatchCategory_Response_201 = {
    readonly "createdCount"?: number;
    readonly "updatedCount"?: number;
};
export declare const Ecommerce_createUpdateBatchCategory_Response_201: Schema.Struct<{
    readonly createdCount: Schema.optionalKey<Schema.Number>;
    readonly updatedCount: Schema.optionalKey<Schema.Number>;
}>;
export type WishlistItem = {
    readonly "addedAt"?: string;
    readonly "productId": string;
    readonly "quantity"?: number;
    readonly "variantId"?: string;
};
export declare const WishlistItem: Schema.Struct<{
    readonly addedAt: Schema.optionalKey<Schema.String>;
    readonly productId: Schema.String;
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly variantId: Schema.optionalKey<Schema.String>;
}>;
export type WishlistsGetResponsesContentApplicationJsonSchemaWishlistsItems = {
    readonly "id"?: string;
    readonly "items"?: globalThis.ReadonlyArray<WishlistItem>;
    readonly "name"?: string;
    readonly "storeId"?: string;
    readonly "updatedAt"?: string;
};
export declare const WishlistsGetResponsesContentApplicationJsonSchemaWishlistsItems: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly addedAt: Schema.optionalKey<Schema.String>;
        readonly productId: Schema.String;
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly variantId: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly storeId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Ecommerce_getWishlists_Response_200 = {
    readonly "count"?: number;
    readonly "wishlists"?: globalThis.ReadonlyArray<WishlistsGetResponsesContentApplicationJsonSchemaWishlistsItems>;
};
export declare const Ecommerce_getWishlists_Response_200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly wishlists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly addedAt: Schema.optionalKey<Schema.String>;
            readonly productId: Schema.String;
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly variantId: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly storeId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type WishlistContactIdentifiers = Schema.Json | Schema.Json | Schema.Json;
export declare const WishlistContactIdentifiers: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
export type Wishlist = {
    readonly "historical"?: boolean;
    readonly "identifiers": WishlistContactIdentifiers;
    readonly "items"?: globalThis.ReadonlyArray<WishlistItem>;
    readonly "name": string;
    readonly "storeId"?: string;
    readonly "updatedAt"?: string;
};
export declare const Wishlist: Schema.Struct<{
    readonly historical: Schema.optionalKey<Schema.Boolean>;
    readonly identifiers: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly addedAt: Schema.optionalKey<Schema.String>;
        readonly productId: Schema.String;
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly variantId: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly name: Schema.String;
    readonly storeId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Ecommerce_createUpdateWishlist_Response_202 = {
    readonly [x: string]: Schema.Json;
};
export declare const Ecommerce_createUpdateWishlist_Response_202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Ecommerce_deleteWishlist_Response_202 = {
    readonly [x: string]: Schema.Json;
};
export declare const Ecommerce_deleteWishlist_Response_202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type WishlistsBatchPostRequestBodyContentApplicationJsonSchemaWishlistsItems = {
    readonly "id": string;
    readonly "historical"?: boolean;
    readonly "identifiers": WishlistContactIdentifiers;
    readonly "items"?: globalThis.ReadonlyArray<WishlistItem>;
    readonly "name": string;
    readonly "storeId"?: string;
    readonly "updatedAt"?: string;
};
export declare const WishlistsBatchPostRequestBodyContentApplicationJsonSchemaWishlistsItems: Schema.Struct<{
    readonly id: Schema.String;
    readonly historical: Schema.optionalKey<Schema.Boolean>;
    readonly identifiers: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly addedAt: Schema.optionalKey<Schema.String>;
        readonly productId: Schema.String;
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly variantId: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly name: Schema.String;
    readonly storeId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type Ecommerce_createUpdateBatchWishlist_Response_202 = {
    readonly [x: string]: Schema.Json;
};
export declare const Ecommerce_createUpdateBatchWishlist_Response_202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Ecommerce_addWishlistItem_Response_202 = {
    readonly [x: string]: Schema.Json;
};
export declare const Ecommerce_addWishlistItem_Response_202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Ecommerce_removeWishlistItem_Response_202 = {
    readonly [x: string]: Schema.Json;
};
export declare const Ecommerce_removeWishlistItem_Response_202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceAttributionMetricsConversionSourceConversionSourceIdGetParametersConversionSource = "email_campaign" | "sms_campaign" | "automation_workflow_email" | "automation_workflow_sms";
export declare const EcommerceAttributionMetricsConversionSourceConversionSourceIdGetParametersConversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
export type EcommerceAttributionMetricsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaConversionSource = "email_campaign" | "sms_campaign" | "automation_workflow_email" | "automation_workflow_sms";
export declare const EcommerceAttributionMetricsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaConversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
export type Ecommerce_getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow_Response_200 = {
    readonly "averageBasket": string;
    readonly "conversionSource": EcommerceAttributionMetricsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaConversionSource;
    readonly "id": number;
    readonly "ordersCount": number;
    readonly "revenue": string;
    readonly "newCustomersCount": number;
};
export declare const Ecommerce_getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow_Response_200: Schema.Struct<{
    readonly averageBasket: Schema.String;
    readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
    readonly id: Schema.Number;
    readonly ordersCount: Schema.Number;
    readonly revenue: Schema.String;
    readonly newCustomersCount: Schema.Number;
}>;
export type EcommerceAttributionProductsConversionSourceConversionSourceIdGetParametersConversionSource = "email_campaign" | "sms_campaign" | "automation_workflow_email" | "automation_workflow_sms";
export declare const EcommerceAttributionProductsConversionSourceConversionSourceIdGetParametersConversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
export type EcommerceAttributionProductsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaProductsItems = {
    readonly "id": string;
    readonly "imageUrl"?: string;
    readonly "name"?: string;
    readonly "ordersCount"?: number;
    readonly "price"?: string;
    readonly "revenue"?: string;
    readonly "sku"?: string;
    readonly "url"?: string;
};
export declare const EcommerceAttributionProductsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaProductsItems: Schema.Struct<{
    readonly id: Schema.String;
    readonly imageUrl: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly ordersCount: Schema.optionalKey<Schema.Int>;
    readonly price: Schema.optionalKey<Schema.String>;
    readonly revenue: Schema.optionalKey<Schema.String>;
    readonly sku: Schema.optionalKey<Schema.String>;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type Ecommerce_getAttributedProductSalesForASingleBrevoCampaignOrWorkflow_Response_200 = {
    readonly "products": globalThis.ReadonlyArray<EcommerceAttributionProductsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaProductsItems>;
};
export declare const Ecommerce_getAttributedProductSalesForASingleBrevoCampaignOrWorkflow_Response_200: Schema.Struct<{
    readonly products: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly imageUrl: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly ordersCount: Schema.optionalKey<Schema.Int>;
        readonly price: Schema.optionalKey<Schema.String>;
        readonly revenue: Schema.optionalKey<Schema.String>;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type ConversionSourceMetricsConversionSource = "email_campaign" | "sms_campaign" | "automation_workflow_email" | "automation_workflow_sms";
export declare const ConversionSourceMetricsConversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
export type ConversionSourceMetrics = {
    readonly "averageBasket": string;
    readonly "conversionSource": ConversionSourceMetricsConversionSource;
    readonly "id": number;
    readonly "ordersCount": number;
    readonly "revenue": string;
};
export declare const ConversionSourceMetrics: Schema.Struct<{
    readonly averageBasket: Schema.String;
    readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
    readonly id: Schema.Number;
    readonly ordersCount: Schema.Number;
    readonly revenue: Schema.String;
}>;
export type EcommerceAttributionMetricsGetResponsesContentApplicationJsonSchemaTotals = {
    readonly "averageBasket": string;
    readonly "ordersCount": number;
    readonly "revenue": string;
};
export declare const EcommerceAttributionMetricsGetResponsesContentApplicationJsonSchemaTotals: Schema.Struct<{
    readonly averageBasket: Schema.String;
    readonly ordersCount: Schema.Number;
    readonly revenue: Schema.String;
}>;
export type Ecommerce_getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows_Response_200 = {
    readonly "results": globalThis.ReadonlyArray<ConversionSourceMetrics>;
    readonly "totals": EcommerceAttributionMetricsGetResponsesContentApplicationJsonSchemaTotals;
};
export declare const Ecommerce_getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows_Response_200: Schema.Struct<{
    readonly results: Schema.$Array<Schema.Struct<{
        readonly averageBasket: Schema.String;
        readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
        readonly id: Schema.Number;
        readonly ordersCount: Schema.Number;
        readonly revenue: Schema.String;
    }>>;
    readonly totals: Schema.Struct<{
        readonly averageBasket: Schema.String;
        readonly ordersCount: Schema.Number;
        readonly revenue: Schema.String;
    }>;
}>;
export type Ecommerce_activateTheECommerceApp_Response_200 = {
    readonly [x: string]: Schema.Json;
};
export declare const Ecommerce_activateTheECommerceApp_Response_200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type Ecommerce_getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount_Response_200 = {
    readonly "code": string;
};
export declare const Ecommerce_getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount_Response_200: Schema.Struct<{
    readonly code: Schema.String;
}>;
export type Ecommerce_setConfigDisplayCurrency_Response_200 = {
    readonly "code": string;
};
export declare const Ecommerce_setConfigDisplayCurrency_Response_200: Schema.Struct<{
    readonly code: Schema.String;
}>;
export type CouponCollectionsGetParametersSort = "asc" | "desc";
export declare const CouponCollectionsGetParametersSort: Schema.Literals<readonly ["asc", "desc"]>;
export type CouponCollectionsGetParametersSortBy = "createdAt" | "remainingCoupons" | "expirationDate";
export declare const CouponCollectionsGetParametersSortBy: Schema.Literals<readonly ["createdAt", "remainingCoupons", "expirationDate"]>;
export type GetCouponCollection = {
    readonly "createdAt": string;
    readonly "defaultCoupon": string;
    readonly "expirationDate"?: string;
    readonly "id": string;
    readonly "name": string;
    readonly "remainingCoupons": number;
    readonly "remainingCouponsAlert"?: number;
    readonly "remainingDaysAlert"?: number;
    readonly "totalCoupons": number;
};
export declare const GetCouponCollection: Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly defaultCoupon: Schema.String;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly remainingCoupons: Schema.Number;
    readonly remainingCouponsAlert: Schema.optionalKey<Schema.Int>;
    readonly remainingDaysAlert: Schema.optionalKey<Schema.Int>;
    readonly totalCoupons: Schema.Number;
}>;
export type Coupons_createCouponCollection_Response_201 = {
    readonly "id": string;
};
export declare const Coupons_createCouponCollection_Response_201: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type Coupons_updateCouponCollection_Response_200 = {
    readonly "defaultCoupon": string;
    readonly "id": string;
    readonly "name": string;
};
export declare const Coupons_updateCouponCollection_Response_200: Schema.Struct<{
    readonly defaultCoupon: Schema.String;
    readonly id: Schema.String;
    readonly name: Schema.String;
}>;
export type CartCurrency = "EUR";
export declare const CartCurrency: Schema.Literal<"EUR">;
export type Cart = {
    readonly "currency": CartCurrency;
    readonly "specificAmount": number;
};
export declare const Cart: Schema.Struct<{
    readonly currency: Schema.Literal<"EUR">;
    readonly specificAmount: Schema.Number;
}>;
export type Configuration = {
    readonly "customSuccessUrl": string;
};
export declare const Configuration: Schema.Struct<{
    readonly customSuccessUrl: Schema.String;
}>;
export type NotificationChannel = "email";
export declare const NotificationChannel: Schema.Literal<"email">;
export type Notification = {
    readonly "channel": NotificationChannel;
    readonly "text": string;
};
export declare const Notification: Schema.Struct<{
    readonly channel: Schema.Literal<"email">;
    readonly text: Schema.String;
}>;
export type Payments_createPaymentRequest_Response_201 = {
    readonly "id": number;
    readonly "url"?: string;
};
export declare const Payments_createPaymentRequest_Response_201: Schema.Struct<{
    readonly id: Schema.Number;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type PaymentsRequestsIdGetResponsesContentApplicationJsonSchemaStatus = "created" | "sent" | "reminderSent" | "paid";
export declare const PaymentsRequestsIdGetResponsesContentApplicationJsonSchemaStatus: Schema.Literals<readonly ["created", "sent", "reminderSent", "paid"]>;
export type Payments_getPaymentRequest_Response_200 = {
    readonly "cart": Cart;
    readonly "configuration"?: Configuration;
    readonly "contactId"?: number;
    readonly "notification": Notification;
    readonly "numberOfRemindersSent"?: number;
    readonly "reference": string;
    readonly "status": PaymentsRequestsIdGetResponsesContentApplicationJsonSchemaStatus;
};
export declare const Payments_getPaymentRequest_Response_200: Schema.Struct<{
    readonly cart: Schema.Struct<{
        readonly currency: Schema.Literal<"EUR">;
        readonly specificAmount: Schema.Number;
    }>;
    readonly configuration: Schema.optionalKey<Schema.Struct<{
        readonly customSuccessUrl: Schema.String;
    }>>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly notification: Schema.Struct<{
        readonly channel: Schema.Literal<"email">;
        readonly text: Schema.String;
    }>;
    readonly numberOfRemindersSent: Schema.optionalKey<Schema.Number>;
    readonly reference: Schema.String;
    readonly status: Schema.Literals<readonly ["created", "sent", "reminderSent", "paid"]>;
}>;
export type EcommerceCreateOrderRequestJson = Order;
export declare const EcommerceCreateOrderRequestJson: Schema.Struct<{
    readonly amount: Schema.Number;
    readonly billing: Schema.optionalKey<Schema.Struct<{
        readonly address: Schema.optionalKey<Schema.String>;
        readonly city: Schema.optionalKey<Schema.String>;
        readonly country: Schema.optionalKey<Schema.String>;
        readonly countryCode: Schema.optionalKey<Schema.String>;
        readonly paymentMethod: Schema.optionalKey<Schema.String>;
        readonly phone: Schema.optionalKey<Schema.String>;
        readonly postCode: Schema.optionalKey<Schema.String>;
        readonly region: Schema.optionalKey<Schema.String>;
    }>>;
    readonly coupons: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly createdAt: Schema.String;
    readonly id: Schema.String;
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly email_id: Schema.optionalKey<Schema.String>;
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly loyalty_subscription_id: Schema.optionalKey<Schema.String>;
        readonly phone_id: Schema.optionalKey<Schema.String>;
    }>>;
    readonly products: Schema.$Array<Schema.Struct<{
        readonly price: Schema.Number;
        readonly productId: Schema.String;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly variantId: Schema.optionalKey<Schema.String>;
        readonly quantity: Schema.optionalKey<Schema.Int>;
        readonly quantityFloat: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly shipping: Schema.optionalKey<Schema.Struct<{
        readonly address: Schema.optionalKey<Schema.String>;
        readonly city: Schema.optionalKey<Schema.String>;
        readonly country: Schema.optionalKey<Schema.String>;
        readonly countryCode: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly phone: Schema.optionalKey<Schema.String>;
        readonly postCode: Schema.optionalKey<Schema.String>;
        readonly region: Schema.optionalKey<Schema.String>;
    }>>;
    readonly status: Schema.String;
    readonly storeId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.String;
    readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Number, Schema.Boolean]>>>;
}>;
export type EcommerceCreateOrder204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EcommerceCreateOrder204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceCreateBatchOrderRequestJson = {
    readonly "historical"?: boolean;
    readonly "notifyUrl"?: string;
    readonly "orders": globalThis.ReadonlyArray<Order>;
};
export declare const EcommerceCreateBatchOrderRequestJson: Schema.Struct<{
    readonly historical: Schema.optionalKey<Schema.Boolean>;
    readonly notifyUrl: Schema.optionalKey<Schema.String>;
    readonly orders: Schema.$Array<Schema.Struct<{
        readonly amount: Schema.Number;
        readonly billing: Schema.optionalKey<Schema.Struct<{
            readonly address: Schema.optionalKey<Schema.String>;
            readonly city: Schema.optionalKey<Schema.String>;
            readonly country: Schema.optionalKey<Schema.String>;
            readonly countryCode: Schema.optionalKey<Schema.String>;
            readonly paymentMethod: Schema.optionalKey<Schema.String>;
            readonly phone: Schema.optionalKey<Schema.String>;
            readonly postCode: Schema.optionalKey<Schema.String>;
            readonly region: Schema.optionalKey<Schema.String>;
        }>>;
        readonly coupons: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.String;
        readonly id: Schema.String;
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly email_id: Schema.optionalKey<Schema.String>;
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly loyalty_subscription_id: Schema.optionalKey<Schema.String>;
            readonly phone_id: Schema.optionalKey<Schema.String>;
        }>>;
        readonly products: Schema.$Array<Schema.Struct<{
            readonly price: Schema.Number;
            readonly productId: Schema.String;
            readonly sku: Schema.optionalKey<Schema.String>;
            readonly variantId: Schema.optionalKey<Schema.String>;
            readonly quantity: Schema.optionalKey<Schema.Int>;
            readonly quantityFloat: Schema.optionalKey<Schema.Number>;
        }>>;
        readonly shipping: Schema.optionalKey<Schema.Struct<{
            readonly address: Schema.optionalKey<Schema.String>;
            readonly city: Schema.optionalKey<Schema.String>;
            readonly country: Schema.optionalKey<Schema.String>;
            readonly countryCode: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly phone: Schema.optionalKey<Schema.String>;
            readonly postCode: Schema.optionalKey<Schema.String>;
            readonly region: Schema.optionalKey<Schema.String>;
        }>>;
        readonly status: Schema.String;
        readonly storeId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.String;
        readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Number, Schema.Boolean]>>>;
    }>>;
}>;
export type EcommerceCreateBatchOrder202 = Ecommerce_createBatchOrder_Response_202;
export declare const EcommerceCreateBatchOrder202: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly batch_id: Schema.Union<readonly [Schema.Finite, Schema.Null]>;
}>;
export type EcommerceGetOrdersQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: OrdersGetParametersSort;
    readonly "secondarySortByModifiedAt"?: boolean;
    readonly "modifiedSince"?: string;
    readonly "createdSince"?: string;
};
export declare const EcommerceGetOrdersQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<OrdersGetParametersSort, OrdersGetParametersSort, never, never>>>;
    readonly secondarySortByModifiedAt: Schema.optionalKey<Schema.Boolean>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceGetOrders200 = Ecommerce_getOrders_Response_200;
export declare const EcommerceGetOrders200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceGetProductsQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: ProductsGetParametersSort;
    readonly "ids"?: globalThis.ReadonlyArray<string>;
    readonly "search"?: string;
    readonly "name"?: string;
    readonly "price[lte]"?: number;
    readonly "price[gte]"?: number;
    readonly "price[lt]"?: number;
    readonly "price[gt]"?: number;
    readonly "price[eq]"?: number;
    readonly "price[ne]"?: number;
    readonly "alternativePrice[lte]"?: number;
    readonly "alternativePrice[gte]"?: number;
    readonly "alternativePrice[lt]"?: number;
    readonly "alternativePrice[gt]"?: number;
    readonly "alternativePrice[eq]"?: number;
    readonly "alternativePrice[ne]"?: number;
    readonly "categories"?: globalThis.ReadonlyArray<string>;
    readonly "modifiedSince"?: string;
    readonly "createdSince"?: string;
    readonly "sortByField"?: ProductsGetParametersSortByField;
    readonly "isDeleted"?: string;
};
export declare const EcommerceGetProductsQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ProductsGetParametersSort, ProductsGetParametersSort, never, never>>>;
    readonly ids: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly search: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly "price[lte]": Schema.optionalKey<Schema.Number>;
    readonly "price[gte]": Schema.optionalKey<Schema.Number>;
    readonly "price[lt]": Schema.optionalKey<Schema.Number>;
    readonly "price[gt]": Schema.optionalKey<Schema.Number>;
    readonly "price[eq]": Schema.optionalKey<Schema.Number>;
    readonly "price[ne]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[lte]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[gte]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[lt]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[gt]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[eq]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[ne]": Schema.optionalKey<Schema.Number>;
    readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly sortByField: Schema.optionalKey<Schema.Literals<readonly ["created_at", "name", "price", "id"]>>;
    readonly isDeleted: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceGetProducts200 = Ecommerce_getProducts_Response_200;
export declare const EcommerceGetProducts200: Schema.Struct<{
    readonly count: Schema.Number;
    readonly products: Schema.$Array<Schema.Struct<{
        readonly brand: Schema.optionalKey<Schema.String>;
        readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.String;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly id: Schema.String;
        readonly imageUrl: Schema.optionalKey<Schema.String>;
        readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
        readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly parentId: Schema.optionalKey<Schema.String>;
        readonly price: Schema.optionalKey<Schema.String>;
        readonly alternativePrice: Schema.optionalKey<Schema.String>;
        readonly s3Original: Schema.optionalKey<Schema.String>;
        readonly s3ThumbAnalytics: Schema.String;
        readonly s3ThumbEditor: Schema.String;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly stock: Schema.optionalKey<Schema.Number>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type EcommerceCreateUpdateProductRequestJson = {
    readonly "brand"?: string;
    readonly "categories"?: globalThis.ReadonlyArray<string>;
    readonly "deletedAt"?: string;
    readonly "description"?: string;
    readonly "id": string;
    readonly "imageUrl"?: string;
    readonly "isDeleted"?: boolean;
    readonly "metaInfo"?: {
        readonly [x: string]: ProductsPostRequestBodyContentApplicationJsonSchemaMetaInfo;
    };
    readonly "name": string;
    readonly "parentId"?: string;
    readonly "price"?: string;
    readonly "alternativePrice"?: string;
    readonly "sku"?: string;
    readonly "stock"?: number;
    readonly "updateEnabled"?: boolean;
    readonly "url"?: string;
};
export declare const EcommerceCreateUpdateProductRequestJson: Schema.Struct<{
    readonly brand: Schema.optionalKey<Schema.String>;
    readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly deletedAt: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly imageUrl: Schema.optionalKey<Schema.String>;
    readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
    readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int]>>>;
    readonly name: Schema.String;
    readonly parentId: Schema.optionalKey<Schema.String>;
    readonly price: Schema.optionalKey<Schema.String>;
    readonly alternativePrice: Schema.optionalKey<Schema.String>;
    readonly sku: Schema.optionalKey<Schema.String>;
    readonly stock: Schema.optionalKey<Schema.Number>;
    readonly updateEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceCreateUpdateProduct201 = Ecommerce_createUpdateProduct_Response_201;
export declare const EcommerceCreateUpdateProduct201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceGetProductInfoPathParams = {
    readonly "id": string;
};
export declare const EcommerceGetProductInfoPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type EcommerceGetProductInfo200 = GetProductDetails;
export declare const EcommerceGetProductInfo200: Schema.Struct<{
    readonly brand: Schema.optionalKey<Schema.String>;
    readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly createdAt: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly imageUrl: Schema.optionalKey<Schema.String>;
    readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
    readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly parentId: Schema.optionalKey<Schema.String>;
    readonly price: Schema.optionalKey<Schema.String>;
    readonly alternativePrice: Schema.optionalKey<Schema.String>;
    readonly s3Original: Schema.optionalKey<Schema.String>;
    readonly s3ThumbAnalytics: Schema.String;
    readonly s3ThumbEditor: Schema.String;
    readonly sku: Schema.optionalKey<Schema.String>;
    readonly stock: Schema.optionalKey<Schema.Number>;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceCreateUpdateBatchProductsRequestJson = {
    readonly "products": globalThis.ReadonlyArray<ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItems>;
    readonly "updateEnabled"?: boolean;
};
export declare const EcommerceCreateUpdateBatchProductsRequestJson: Schema.Struct<{
    readonly products: Schema.$Array<Schema.Struct<{
        readonly brand: Schema.optionalKey<Schema.String>;
        readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly deletedAt: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly id: Schema.String;
        readonly imageUrl: Schema.optionalKey<Schema.String>;
        readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
        readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int]>>>;
        readonly name: Schema.String;
        readonly parentId: Schema.optionalKey<Schema.String>;
        readonly price: Schema.optionalKey<Schema.String>;
        readonly alternativePrice: Schema.optionalKey<Schema.String>;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly stock: Schema.optionalKey<Schema.Number>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
    readonly updateEnabled: Schema.optionalKey<Schema.Boolean>;
}>;
export type EcommerceCreateUpdateBatchProducts201 = Ecommerce_createUpdateBatchProducts_Response_201;
export declare const EcommerceCreateUpdateBatchProducts201: Schema.Struct<{
    readonly createdCount: Schema.optionalKey<Schema.Number>;
    readonly updatedCount: Schema.optionalKey<Schema.Number>;
}>;
export type EcommerceCreateProductAlertPathParams = {
    readonly "id": string;
    readonly "type": ProductsIdAlertsTypePostParametersType;
};
export declare const EcommerceCreateProductAlertPathParams: Schema.Struct<{
    readonly id: Schema.String;
    readonly type: Schema.Literal<"back_in_stock">;
}>;
export type EcommerceCreateProductAlertRequestJson = {
    readonly "contactIdentifiers"?: ProductsIdAlertsTypePostRequestBodyContentApplicationJsonSchemaContactIdentifiers;
};
export declare const EcommerceCreateProductAlertRequestJson: Schema.Struct<{
    readonly contactIdentifiers: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly sms: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type EcommerceCreateProductAlert204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EcommerceCreateProductAlert204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceDeleteProductAlertPathParams = {
    readonly "id": string;
    readonly "type": ProductsIdAlertsTypeDeleteParametersType;
};
export declare const EcommerceDeleteProductAlertPathParams: Schema.Struct<{
    readonly id: Schema.String;
    readonly type: Schema.Literal<"back_in_stock">;
}>;
export type EcommerceDeleteProductAlertQuery = {
    readonly "ext_id"?: string;
    readonly "email"?: string;
    readonly "sms"?: string;
};
export declare const EcommerceDeleteProductAlertQuery: Schema.Struct<{
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly sms: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceDeleteProductAlert204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EcommerceDeleteProductAlert204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceDeleteProductAlertsPathParams = {
    readonly "id": string;
};
export declare const EcommerceDeleteProductAlertsPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type EcommerceDeleteProductAlerts204 = {
    readonly [x: string]: Schema.Json;
};
export declare const EcommerceDeleteProductAlerts204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceGetCategoriesQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: CategoriesGetParametersSort;
    readonly "ids"?: globalThis.ReadonlyArray<string>;
    readonly "name"?: string;
    readonly "modifiedSince"?: string;
    readonly "createdSince"?: string;
    readonly "isDeleted"?: string;
};
export declare const EcommerceGetCategoriesQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<CategoriesGetParametersSort, CategoriesGetParametersSort, never, never>>>;
    readonly ids: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly isDeleted: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceGetCategories200 = Ecommerce_getCategories_Response_200;
export declare const EcommerceGetCategories200: Schema.Struct<{
    readonly categories: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.String;
        readonly id: Schema.String;
        readonly isDeleted: Schema.Boolean;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
    readonly count: Schema.Number;
}>;
export type EcommerceCreateUpdateCategoryRequestJson = {
    readonly "deletedAt"?: string;
    readonly "id": string;
    readonly "isDeleted"?: boolean;
    readonly "name"?: string;
    readonly "updateEnabled"?: boolean;
    readonly "url"?: string;
};
export declare const EcommerceCreateUpdateCategoryRequestJson: Schema.Struct<{
    readonly deletedAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly updateEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceCreateUpdateCategory201 = Ecommerce_createUpdateCategory_Response_201;
export declare const EcommerceCreateUpdateCategory201: Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceGetCategoryInfoPathParams = {
    readonly "id": string;
};
export declare const EcommerceGetCategoryInfoPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type EcommerceGetCategoryInfo200 = GetCategoryDetails;
export declare const EcommerceGetCategoryInfo200: Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly id: Schema.String;
    readonly isDeleted: Schema.Boolean;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceCreateUpdateBatchCategoryRequestJson = {
    readonly "categories": globalThis.ReadonlyArray<CategoriesBatchPostRequestBodyContentApplicationJsonSchemaCategoriesItems>;
    readonly "updateEnabled"?: boolean;
};
export declare const EcommerceCreateUpdateBatchCategoryRequestJson: Schema.Struct<{
    readonly categories: Schema.$Array<Schema.Struct<{
        readonly deletedAt: Schema.optionalKey<Schema.String>;
        readonly id: Schema.String;
        readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
    readonly updateEnabled: Schema.optionalKey<Schema.Boolean>;
}>;
export type EcommerceCreateUpdateBatchCategory201 = Ecommerce_createUpdateBatchCategory_Response_201;
export declare const EcommerceCreateUpdateBatchCategory201: Schema.Struct<{
    readonly createdCount: Schema.optionalKey<Schema.Number>;
    readonly updatedCount: Schema.optionalKey<Schema.Number>;
}>;
export type EcommerceGetWishlistsQuery = {
    readonly "email_id"?: string;
    readonly "phone_id"?: string;
    readonly "ext_id"?: string;
    readonly "storeId"?: string;
};
export declare const EcommerceGetWishlistsQuery: Schema.Struct<{
    readonly email_id: Schema.optionalKey<Schema.String>;
    readonly phone_id: Schema.optionalKey<Schema.String>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly storeId: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceGetWishlists200 = Ecommerce_getWishlists_Response_200;
export declare const EcommerceGetWishlists200: Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly wishlists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly addedAt: Schema.optionalKey<Schema.String>;
            readonly productId: Schema.String;
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly variantId: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly storeId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>;
export type EcommerceCreateUpdateWishlistPathParams = {
    readonly "id": string;
};
export declare const EcommerceCreateUpdateWishlistPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type EcommerceCreateUpdateWishlistRequestJson = Wishlist;
export declare const EcommerceCreateUpdateWishlistRequestJson: Schema.Struct<{
    readonly historical: Schema.optionalKey<Schema.Boolean>;
    readonly identifiers: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly addedAt: Schema.optionalKey<Schema.String>;
        readonly productId: Schema.String;
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly variantId: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly name: Schema.String;
    readonly storeId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceCreateUpdateWishlist202 = Ecommerce_createUpdateWishlist_Response_202;
export declare const EcommerceCreateUpdateWishlist202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceDeleteWishlistPathParams = {
    readonly "id": string;
};
export declare const EcommerceDeleteWishlistPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type EcommerceDeleteWishlistQuery = {
    readonly "storeId"?: string;
};
export declare const EcommerceDeleteWishlistQuery: Schema.Struct<{
    readonly storeId: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceDeleteWishlist202 = Ecommerce_deleteWishlist_Response_202;
export declare const EcommerceDeleteWishlist202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceCreateUpdateBatchWishlistRequestJson = {
    readonly "wishlists": globalThis.ReadonlyArray<WishlistsBatchPostRequestBodyContentApplicationJsonSchemaWishlistsItems>;
};
export declare const EcommerceCreateUpdateBatchWishlistRequestJson: Schema.Struct<{
    readonly wishlists: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly historical: Schema.optionalKey<Schema.Boolean>;
        readonly identifiers: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
        readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly addedAt: Schema.optionalKey<Schema.String>;
            readonly productId: Schema.String;
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly variantId: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly name: Schema.String;
        readonly storeId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type EcommerceCreateUpdateBatchWishlist202 = Ecommerce_createUpdateBatchWishlist_Response_202;
export declare const EcommerceCreateUpdateBatchWishlist202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceAddWishlistItemPathParams = {
    readonly "id": string;
};
export declare const EcommerceAddWishlistItemPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type EcommerceAddWishlistItemRequestJson = {
    readonly "addedAt"?: string;
    readonly "productId": string;
    readonly "quantity"?: number;
    readonly "variantId"?: string;
    readonly "identifiers": WishlistContactIdentifiers;
    readonly "name"?: string;
    readonly "storeId"?: string;
};
export declare const EcommerceAddWishlistItemRequestJson: Schema.Struct<{
    readonly addedAt: Schema.optionalKey<Schema.String>;
    readonly productId: Schema.String;
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly variantId: Schema.optionalKey<Schema.String>;
    readonly identifiers: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly storeId: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceAddWishlistItem202 = Ecommerce_addWishlistItem_Response_202;
export declare const EcommerceAddWishlistItem202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceRemoveWishlistItemPathParams = {
    readonly "id": string;
    readonly "productId": string;
};
export declare const EcommerceRemoveWishlistItemPathParams: Schema.Struct<{
    readonly id: Schema.String;
    readonly productId: Schema.String;
}>;
export type EcommerceRemoveWishlistItemQuery = {
    readonly "variantId"?: string;
    readonly "storeId"?: string;
};
export declare const EcommerceRemoveWishlistItemQuery: Schema.Struct<{
    readonly variantId: Schema.optionalKey<Schema.String>;
    readonly storeId: Schema.optionalKey<Schema.String>;
}>;
export type EcommerceRemoveWishlistItem202 = Ecommerce_removeWishlistItem_Response_202;
export declare const EcommerceRemoveWishlistItem202: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceGetDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflowPathParams = {
    readonly "conversionSource": EcommerceAttributionMetricsConversionSourceConversionSourceIdGetParametersConversionSource;
    readonly "conversionSourceId": string;
};
export declare const EcommerceGetDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflowPathParams: Schema.Struct<{
    readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
    readonly conversionSourceId: Schema.String;
}>;
export type EcommerceGetDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow200 = Ecommerce_getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow_Response_200;
export declare const EcommerceGetDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow200: Schema.Struct<{
    readonly averageBasket: Schema.String;
    readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
    readonly id: Schema.Number;
    readonly ordersCount: Schema.Number;
    readonly revenue: Schema.String;
    readonly newCustomersCount: Schema.Number;
}>;
export type EcommerceGetAttributedProductSalesForASingleBrevoCampaignOrWorkflowPathParams = {
    readonly "conversionSource": EcommerceAttributionProductsConversionSourceConversionSourceIdGetParametersConversionSource;
    readonly "conversionSourceId": string;
};
export declare const EcommerceGetAttributedProductSalesForASingleBrevoCampaignOrWorkflowPathParams: Schema.Struct<{
    readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
    readonly conversionSourceId: Schema.String;
}>;
export type EcommerceGetAttributedProductSalesForASingleBrevoCampaignOrWorkflow200 = Ecommerce_getAttributedProductSalesForASingleBrevoCampaignOrWorkflow_Response_200;
export declare const EcommerceGetAttributedProductSalesForASingleBrevoCampaignOrWorkflow200: Schema.Struct<{
    readonly products: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly imageUrl: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly ordersCount: Schema.optionalKey<Schema.Int>;
        readonly price: Schema.optionalKey<Schema.String>;
        readonly revenue: Schema.optionalKey<Schema.String>;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
}>;
export type EcommerceGetAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflowsQuery = {
    readonly "periodFrom"?: string;
    readonly "periodTo"?: string;
    readonly "emailCampaignId[]"?: globalThis.ReadonlyArray<string>;
    readonly "smsCampaignId[]"?: globalThis.ReadonlyArray<string>;
    readonly "automationWorkflowEmailId[]"?: globalThis.ReadonlyArray<string>;
    readonly "automationWorkflowSmsId[]"?: globalThis.ReadonlyArray<string>;
};
export declare const EcommerceGetAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflowsQuery: Schema.Struct<{
    readonly periodFrom: Schema.optionalKey<Schema.String>;
    readonly periodTo: Schema.optionalKey<Schema.String>;
    readonly "emailCampaignId[]": Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly "smsCampaignId[]": Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly "automationWorkflowEmailId[]": Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly "automationWorkflowSmsId[]": Schema.optionalKey<Schema.$Array<Schema.String>>;
}>;
export type EcommerceGetAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows200 = Ecommerce_getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows_Response_200;
export declare const EcommerceGetAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows200: Schema.Struct<{
    readonly results: Schema.$Array<Schema.Struct<{
        readonly averageBasket: Schema.String;
        readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
        readonly id: Schema.Number;
        readonly ordersCount: Schema.Number;
        readonly revenue: Schema.String;
    }>>;
    readonly totals: Schema.Struct<{
        readonly averageBasket: Schema.String;
        readonly ordersCount: Schema.Number;
        readonly revenue: Schema.String;
    }>;
}>;
export type EcommerceActivateTheECommerceApp200 = Ecommerce_activateTheECommerceApp_Response_200;
export declare const EcommerceActivateTheECommerceApp200: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type EcommerceGetTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount200 = Ecommerce_getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount_Response_200;
export declare const EcommerceGetTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount200: Schema.Struct<{
    readonly code: Schema.String;
}>;
export type EcommerceSetConfigDisplayCurrencyRequestJson = {
    readonly "code": string;
};
export declare const EcommerceSetConfigDisplayCurrencyRequestJson: Schema.Struct<{
    readonly code: Schema.String;
}>;
export type EcommerceSetConfigDisplayCurrency200 = Ecommerce_setConfigDisplayCurrency_Response_200;
export declare const EcommerceSetConfigDisplayCurrency200: Schema.Struct<{
    readonly code: Schema.String;
}>;
export type CouponsGetCouponCollectionsQuery = {
    readonly "limit"?: number;
    readonly "offset"?: number;
    readonly "sort"?: CouponCollectionsGetParametersSort;
    readonly "sortBy"?: CouponCollectionsGetParametersSortBy;
};
export declare const CouponsGetCouponCollectionsQuery: Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<CouponCollectionsGetParametersSort, CouponCollectionsGetParametersSort, never, never>>>;
    readonly sortBy: Schema.optionalKey<Schema.suspend<Schema.Codec<CouponCollectionsGetParametersSortBy, CouponCollectionsGetParametersSortBy, never, never>>>;
}>;
export type CouponsGetCouponCollections200 = GetCouponCollection;
export declare const CouponsGetCouponCollections200: Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly defaultCoupon: Schema.String;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly remainingCoupons: Schema.Number;
    readonly remainingCouponsAlert: Schema.optionalKey<Schema.Int>;
    readonly remainingDaysAlert: Schema.optionalKey<Schema.Int>;
    readonly totalCoupons: Schema.Number;
}>;
export type CouponsCreateCouponCollectionRequestJson = {
    readonly "defaultCoupon": string;
    readonly "expirationDate"?: string;
    readonly "name": string;
    readonly "remainingCouponsAlert"?: number;
    readonly "remainingDaysAlert"?: number;
};
export declare const CouponsCreateCouponCollectionRequestJson: Schema.Struct<{
    readonly defaultCoupon: Schema.String;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly name: Schema.String;
    readonly remainingCouponsAlert: Schema.optionalKey<Schema.Int>;
    readonly remainingDaysAlert: Schema.optionalKey<Schema.Int>;
}>;
export type CouponsCreateCouponCollection201 = Coupons_createCouponCollection_Response_201;
export declare const CouponsCreateCouponCollection201: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CouponsGetCouponCollectionPathParams = {
    readonly "id": string;
};
export declare const CouponsGetCouponCollectionPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CouponsGetCouponCollection200 = GetCouponCollection;
export declare const CouponsGetCouponCollection200: Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly defaultCoupon: Schema.String;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly remainingCoupons: Schema.Number;
    readonly remainingCouponsAlert: Schema.optionalKey<Schema.Int>;
    readonly remainingDaysAlert: Schema.optionalKey<Schema.Int>;
    readonly totalCoupons: Schema.Number;
}>;
export type CouponsUpdateCouponCollectionPathParams = {
    readonly "id": string;
};
export declare const CouponsUpdateCouponCollectionPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type CouponsUpdateCouponCollectionRequestJson = {
    readonly "defaultCoupon"?: string;
    readonly "expirationDate"?: string;
    readonly "remainingCouponsAlert"?: number;
    readonly "remainingDaysAlert"?: number;
};
export declare const CouponsUpdateCouponCollectionRequestJson: Schema.Struct<{
    readonly defaultCoupon: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly remainingCouponsAlert: Schema.optionalKey<Schema.Int>;
    readonly remainingDaysAlert: Schema.optionalKey<Schema.Int>;
}>;
export type CouponsUpdateCouponCollection200 = Coupons_updateCouponCollection_Response_200;
export declare const CouponsUpdateCouponCollection200: Schema.Struct<{
    readonly defaultCoupon: Schema.String;
    readonly id: Schema.String;
    readonly name: Schema.String;
}>;
export type CouponsCreateCouponsRequestJson = {
    readonly "collectionId": string;
    readonly "coupons": globalThis.ReadonlyArray<string>;
};
export declare const CouponsCreateCouponsRequestJson: Schema.Struct<{
    readonly collectionId: Schema.String;
    readonly coupons: Schema.$Array<Schema.String>;
}>;
export type CouponsCreateCoupons204 = {
    readonly [x: string]: Schema.Json;
};
export declare const CouponsCreateCoupons204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export type PaymentsCreatePaymentRequestRequestJson = {
    readonly "cart": Cart;
    readonly "configuration"?: Configuration;
    readonly "contactId": number;
    readonly "description"?: string;
    readonly "notification"?: Notification;
    readonly "reference": string;
};
export declare const PaymentsCreatePaymentRequestRequestJson: Schema.Struct<{
    readonly cart: Schema.Struct<{
        readonly currency: Schema.Literal<"EUR">;
        readonly specificAmount: Schema.Number;
    }>;
    readonly configuration: Schema.optionalKey<Schema.Struct<{
        readonly customSuccessUrl: Schema.String;
    }>>;
    readonly contactId: Schema.Number;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly notification: Schema.optionalKey<Schema.Struct<{
        readonly channel: Schema.Literal<"email">;
        readonly text: Schema.String;
    }>>;
    readonly reference: Schema.String;
}>;
export type PaymentsCreatePaymentRequest201 = Payments_createPaymentRequest_Response_201;
export declare const PaymentsCreatePaymentRequest201: Schema.Struct<{
    readonly id: Schema.Number;
    readonly url: Schema.optionalKey<Schema.String>;
}>;
export type PaymentsGetPaymentRequestPathParams = {
    readonly "id": string;
};
export declare const PaymentsGetPaymentRequestPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type PaymentsGetPaymentRequest200 = Payments_getPaymentRequest_Response_200;
export declare const PaymentsGetPaymentRequest200: Schema.Struct<{
    readonly cart: Schema.Struct<{
        readonly currency: Schema.Literal<"EUR">;
        readonly specificAmount: Schema.Number;
    }>;
    readonly configuration: Schema.optionalKey<Schema.Struct<{
        readonly customSuccessUrl: Schema.String;
    }>>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly notification: Schema.Struct<{
        readonly channel: Schema.Literal<"email">;
        readonly text: Schema.String;
    }>;
    readonly numberOfRemindersSent: Schema.optionalKey<Schema.Number>;
    readonly reference: Schema.String;
    readonly status: Schema.Literals<readonly ["created", "sent", "reminderSent", "paid"]>;
}>;
export type PaymentsDeletePaymentRequestPathParams = {
    readonly "id": string;
};
export declare const PaymentsDeletePaymentRequestPathParams: Schema.Struct<{
    readonly id: Schema.String;
}>;
export type PaymentsDeletePaymentRequest204 = {
    readonly [x: string]: Schema.Json;
};
export declare const PaymentsDeletePaymentRequest204: Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>;
export declare const ApiKeySecurity: HttpApiSecurity.ApiKey;
export declare const Oauth2Security: HttpApiSecurity.Http;
declare const EcommerceGroup_base: HttpApiGroup.HttpApiGroup<"ecommerce", HttpApiEndpoint.HttpApiEndpoint<"activateTheECommerceApp", "POST", "/ecommerce/activate", never, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"addWishlistItem", "POST", "/wishlists/:id/items", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly addedAt: Schema.optionalKey<Schema.String>;
    readonly productId: Schema.String;
    readonly quantity: Schema.optionalKey<Schema.Number>;
    readonly variantId: Schema.optionalKey<Schema.String>;
    readonly identifiers: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly storeId: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createBatchOrder", "POST", "/orders/status/batch", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly historical: Schema.optionalKey<Schema.Boolean>;
    readonly notifyUrl: Schema.optionalKey<Schema.String>;
    readonly orders: Schema.$Array<Schema.Struct<{
        readonly amount: Schema.Number;
        readonly billing: Schema.optionalKey<Schema.Struct<{
            readonly address: Schema.optionalKey<Schema.String>;
            readonly city: Schema.optionalKey<Schema.String>;
            readonly country: Schema.optionalKey<Schema.String>;
            readonly countryCode: Schema.optionalKey<Schema.String>;
            readonly paymentMethod: Schema.optionalKey<Schema.String>;
            readonly phone: Schema.optionalKey<Schema.String>;
            readonly postCode: Schema.optionalKey<Schema.String>;
            readonly region: Schema.optionalKey<Schema.String>;
        }>>;
        readonly coupons: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.String;
        readonly id: Schema.String;
        readonly identifiers: Schema.optionalKey<Schema.Struct<{
            readonly email_id: Schema.optionalKey<Schema.String>;
            readonly ext_id: Schema.optionalKey<Schema.String>;
            readonly loyalty_subscription_id: Schema.optionalKey<Schema.String>;
            readonly phone_id: Schema.optionalKey<Schema.String>;
        }>>;
        readonly products: Schema.$Array<Schema.Struct<{
            readonly price: Schema.Number;
            readonly productId: Schema.String;
            readonly sku: Schema.optionalKey<Schema.String>;
            readonly variantId: Schema.optionalKey<Schema.String>;
            readonly quantity: Schema.optionalKey<Schema.Int>;
            readonly quantityFloat: Schema.optionalKey<Schema.Number>;
        }>>;
        readonly shipping: Schema.optionalKey<Schema.Struct<{
            readonly address: Schema.optionalKey<Schema.String>;
            readonly city: Schema.optionalKey<Schema.String>;
            readonly country: Schema.optionalKey<Schema.String>;
            readonly countryCode: Schema.optionalKey<Schema.String>;
            readonly name: Schema.optionalKey<Schema.String>;
            readonly phone: Schema.optionalKey<Schema.String>;
            readonly postCode: Schema.optionalKey<Schema.String>;
            readonly region: Schema.optionalKey<Schema.String>;
        }>>;
        readonly status: Schema.String;
        readonly storeId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.String;
        readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Number, Schema.Boolean]>>>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly batch_id: Schema.Union<readonly [Schema.Finite, Schema.Null]>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createOrder", "POST", "/orders/status", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly amount: Schema.Number;
    readonly billing: Schema.optionalKey<Schema.Struct<{
        readonly address: Schema.optionalKey<Schema.String>;
        readonly city: Schema.optionalKey<Schema.String>;
        readonly country: Schema.optionalKey<Schema.String>;
        readonly countryCode: Schema.optionalKey<Schema.String>;
        readonly paymentMethod: Schema.optionalKey<Schema.String>;
        readonly phone: Schema.optionalKey<Schema.String>;
        readonly postCode: Schema.optionalKey<Schema.String>;
        readonly region: Schema.optionalKey<Schema.String>;
    }>>;
    readonly coupons: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly createdAt: Schema.String;
    readonly id: Schema.String;
    readonly identifiers: Schema.optionalKey<Schema.Struct<{
        readonly email_id: Schema.optionalKey<Schema.String>;
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly loyalty_subscription_id: Schema.optionalKey<Schema.String>;
        readonly phone_id: Schema.optionalKey<Schema.String>;
    }>>;
    readonly products: Schema.$Array<Schema.Struct<{
        readonly price: Schema.Number;
        readonly productId: Schema.String;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly variantId: Schema.optionalKey<Schema.String>;
        readonly quantity: Schema.optionalKey<Schema.Int>;
        readonly quantityFloat: Schema.optionalKey<Schema.Number>;
    }>>;
    readonly shipping: Schema.optionalKey<Schema.Struct<{
        readonly address: Schema.optionalKey<Schema.String>;
        readonly city: Schema.optionalKey<Schema.String>;
        readonly country: Schema.optionalKey<Schema.String>;
        readonly countryCode: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly phone: Schema.optionalKey<Schema.String>;
        readonly postCode: Schema.optionalKey<Schema.String>;
        readonly region: Schema.optionalKey<Schema.String>;
    }>>;
    readonly status: Schema.String;
    readonly storeId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.String;
    readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Number, Schema.Boolean]>>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createProductAlert", "POST", "/products/:id/alerts/:type", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
    readonly type: Schema.Literal<"back_in_stock">;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly contactIdentifiers: Schema.optionalKey<Schema.Struct<{
        readonly email: Schema.optionalKey<Schema.String>;
        readonly ext_id: Schema.optionalKey<Schema.String>;
        readonly sms: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createUpdateBatchCategory", "POST", "/categories/batch", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly categories: Schema.$Array<Schema.Struct<{
        readonly deletedAt: Schema.optionalKey<Schema.String>;
        readonly id: Schema.String;
        readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
    readonly updateEnabled: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdCount: Schema.optionalKey<Schema.Number>;
    readonly updatedCount: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createUpdateBatchProducts", "POST", "/products/batch", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly products: Schema.$Array<Schema.Struct<{
        readonly brand: Schema.optionalKey<Schema.String>;
        readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly deletedAt: Schema.optionalKey<Schema.String>;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly id: Schema.String;
        readonly imageUrl: Schema.optionalKey<Schema.String>;
        readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
        readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int]>>>;
        readonly name: Schema.String;
        readonly parentId: Schema.optionalKey<Schema.String>;
        readonly price: Schema.optionalKey<Schema.String>;
        readonly alternativePrice: Schema.optionalKey<Schema.String>;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly stock: Schema.optionalKey<Schema.Number>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
    readonly updateEnabled: Schema.optionalKey<Schema.Boolean>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdCount: Schema.optionalKey<Schema.Number>;
    readonly updatedCount: Schema.optionalKey<Schema.Number>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createUpdateBatchWishlist", "POST", "/wishlists/batch", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly wishlists: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly historical: Schema.optionalKey<Schema.Boolean>;
        readonly identifiers: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
        readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly addedAt: Schema.optionalKey<Schema.String>;
            readonly productId: Schema.String;
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly variantId: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly name: Schema.String;
        readonly storeId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createUpdateCategory", "POST", "/categories", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly deletedAt: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly updateEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly url: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createUpdateProduct", "POST", "/products", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly brand: Schema.optionalKey<Schema.String>;
    readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly deletedAt: Schema.optionalKey<Schema.String>;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly imageUrl: Schema.optionalKey<Schema.String>;
    readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
    readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Union<readonly [Schema.String, Schema.Int]>>>;
    readonly name: Schema.String;
    readonly parentId: Schema.optionalKey<Schema.String>;
    readonly price: Schema.optionalKey<Schema.String>;
    readonly alternativePrice: Schema.optionalKey<Schema.String>;
    readonly sku: Schema.optionalKey<Schema.String>;
    readonly stock: Schema.optionalKey<Schema.Number>;
    readonly updateEnabled: Schema.optionalKey<Schema.Boolean>;
    readonly url: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createUpdateWishlist", "PUT", "/wishlists/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly historical: Schema.optionalKey<Schema.Boolean>;
    readonly identifiers: Schema.Union<readonly [Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>, Schema.Codec<Schema.Json, Schema.Json, never, never>]>;
    readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly addedAt: Schema.optionalKey<Schema.String>;
        readonly productId: Schema.String;
        readonly quantity: Schema.optionalKey<Schema.Number>;
        readonly variantId: Schema.optionalKey<Schema.String>;
    }>>>;
    readonly name: Schema.String;
    readonly storeId: Schema.optionalKey<Schema.String>;
    readonly updatedAt: Schema.optionalKey<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteProductAlert", "DELETE", "/products/:id/alerts/:type", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
    readonly type: Schema.Literal<"back_in_stock">;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly email: Schema.optionalKey<Schema.String>;
    readonly sms: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteProductAlerts", "DELETE", "/products/:id/alerts", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deleteWishlist", "DELETE", "/wishlists/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly storeId: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAttributedProductSalesForASingleBrevoCampaignOrWorkflow", "GET", "/ecommerce/attribution/products/:conversionSource/:conversionSourceId", Schema.toCodecStringTree<Schema.Struct<{
    readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
    readonly conversionSourceId: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly products: Schema.$Array<Schema.Struct<{
        readonly id: Schema.String;
        readonly imageUrl: Schema.optionalKey<Schema.String>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly ordersCount: Schema.optionalKey<Schema.Int>;
        readonly price: Schema.optionalKey<Schema.String>;
        readonly revenue: Schema.optionalKey<Schema.String>;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows", "GET", "/ecommerce/attribution/metrics", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly periodFrom: Schema.optionalKey<Schema.String>;
    readonly periodTo: Schema.optionalKey<Schema.String>;
    readonly "emailCampaignId[]": Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly "smsCampaignId[]": Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly "automationWorkflowEmailId[]": Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly "automationWorkflowSmsId[]": Schema.optionalKey<Schema.$Array<Schema.String>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly results: Schema.$Array<Schema.Struct<{
        readonly averageBasket: Schema.String;
        readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
        readonly id: Schema.Number;
        readonly ordersCount: Schema.Number;
        readonly revenue: Schema.String;
    }>>;
    readonly totals: Schema.Struct<{
        readonly averageBasket: Schema.String;
        readonly ordersCount: Schema.Number;
        readonly revenue: Schema.String;
    }>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getCategories", "GET", "/categories", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<CategoriesGetParametersSort, CategoriesGetParametersSort, never, never>>>;
    readonly ids: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly isDeleted: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly categories: Schema.$Array<Schema.Struct<{
        readonly createdAt: Schema.String;
        readonly id: Schema.String;
        readonly isDeleted: Schema.Boolean;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
    readonly count: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getCategoryInfo", "GET", "/categories/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly id: Schema.String;
    readonly isDeleted: Schema.Boolean;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly url: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow", "GET", "/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId", Schema.toCodecStringTree<Schema.Struct<{
    readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
    readonly conversionSourceId: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly averageBasket: Schema.String;
    readonly conversionSource: Schema.Literals<readonly ["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]>;
    readonly id: Schema.Number;
    readonly ordersCount: Schema.Number;
    readonly revenue: Schema.String;
    readonly newCustomersCount: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getOrders", "GET", "/orders", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<OrdersGetParametersSort, OrdersGetParametersSort, never, never>>>;
    readonly secondarySortByModifiedAt: Schema.optionalKey<Schema.Boolean>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getProductInfo", "GET", "/products/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly brand: Schema.optionalKey<Schema.String>;
    readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly createdAt: Schema.String;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly imageUrl: Schema.optionalKey<Schema.String>;
    readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
    readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
    readonly modifiedAt: Schema.String;
    readonly name: Schema.String;
    readonly parentId: Schema.optionalKey<Schema.String>;
    readonly price: Schema.optionalKey<Schema.String>;
    readonly alternativePrice: Schema.optionalKey<Schema.String>;
    readonly s3Original: Schema.optionalKey<Schema.String>;
    readonly s3ThumbAnalytics: Schema.String;
    readonly s3ThumbEditor: Schema.String;
    readonly sku: Schema.optionalKey<Schema.String>;
    readonly stock: Schema.optionalKey<Schema.Number>;
    readonly url: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getProducts", "GET", "/products", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<ProductsGetParametersSort, ProductsGetParametersSort, never, never>>>;
    readonly ids: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly search: Schema.optionalKey<Schema.String>;
    readonly name: Schema.optionalKey<Schema.String>;
    readonly "price[lte]": Schema.optionalKey<Schema.Number>;
    readonly "price[gte]": Schema.optionalKey<Schema.Number>;
    readonly "price[lt]": Schema.optionalKey<Schema.Number>;
    readonly "price[gt]": Schema.optionalKey<Schema.Number>;
    readonly "price[eq]": Schema.optionalKey<Schema.Number>;
    readonly "price[ne]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[lte]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[gte]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[lt]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[gt]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[eq]": Schema.optionalKey<Schema.Number>;
    readonly "alternativePrice[ne]": Schema.optionalKey<Schema.Number>;
    readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
    readonly modifiedSince: Schema.optionalKey<Schema.String>;
    readonly createdSince: Schema.optionalKey<Schema.String>;
    readonly sortByField: Schema.optionalKey<Schema.Literals<readonly ["created_at", "name", "price", "id"]>>;
    readonly isDeleted: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.Number;
    readonly products: Schema.$Array<Schema.Struct<{
        readonly brand: Schema.optionalKey<Schema.String>;
        readonly categories: Schema.optionalKey<Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.String;
        readonly description: Schema.optionalKey<Schema.String>;
        readonly id: Schema.String;
        readonly imageUrl: Schema.optionalKey<Schema.String>;
        readonly isDeleted: Schema.optionalKey<Schema.Boolean>;
        readonly metaInfo: Schema.optionalKey<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>;
        readonly modifiedAt: Schema.String;
        readonly name: Schema.String;
        readonly parentId: Schema.optionalKey<Schema.String>;
        readonly price: Schema.optionalKey<Schema.String>;
        readonly alternativePrice: Schema.optionalKey<Schema.String>;
        readonly s3Original: Schema.optionalKey<Schema.String>;
        readonly s3ThumbAnalytics: Schema.String;
        readonly s3ThumbEditor: Schema.String;
        readonly sku: Schema.optionalKey<Schema.String>;
        readonly stock: Schema.optionalKey<Schema.Number>;
        readonly url: Schema.optionalKey<Schema.String>;
    }>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount", "GET", "/ecommerce/config/displayCurrency", never, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly code: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getWishlists", "GET", "/wishlists", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly email_id: Schema.optionalKey<Schema.String>;
    readonly phone_id: Schema.optionalKey<Schema.String>;
    readonly ext_id: Schema.optionalKey<Schema.String>;
    readonly storeId: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly count: Schema.optionalKey<Schema.Number>;
    readonly wishlists: Schema.optionalKey<Schema.$Array<Schema.Struct<{
        readonly id: Schema.optionalKey<Schema.String>;
        readonly items: Schema.optionalKey<Schema.$Array<Schema.Struct<{
            readonly addedAt: Schema.optionalKey<Schema.String>;
            readonly productId: Schema.String;
            readonly quantity: Schema.optionalKey<Schema.Number>;
            readonly variantId: Schema.optionalKey<Schema.String>;
        }>>>;
        readonly name: Schema.optionalKey<Schema.String>;
        readonly storeId: Schema.optionalKey<Schema.String>;
        readonly updatedAt: Schema.optionalKey<Schema.String>;
    }>>>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"removeWishlistItem", "DELETE", "/wishlists/:id/items/:productId", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
    readonly productId: Schema.String;
}>>, Schema.toCodecStringTree<Schema.Struct<{
    readonly variantId: Schema.optionalKey<Schema.String>;
    readonly storeId: Schema.optionalKey<Schema.String>;
}>>, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"setConfigDisplayCurrency", "POST", "/ecommerce/config/displayCurrency", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly code: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly code: Schema.String;
}>>, never, never, never>, false>;
declare class EcommerceGroup extends EcommerceGroup_base {
}
declare const CouponsGroup_base: HttpApiGroup.HttpApiGroup<"coupons", HttpApiEndpoint.HttpApiEndpoint<"createCouponCollection", "POST", "/couponCollections", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly defaultCoupon: Schema.String;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly name: Schema.String;
    readonly remainingCouponsAlert: Schema.optionalKey<Schema.Int>;
    readonly remainingDaysAlert: Schema.optionalKey<Schema.Int>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"createCoupons", "POST", "/coupons", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly collectionId: Schema.String;
    readonly coupons: Schema.$Array<Schema.String>;
}>>, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getCouponCollection", "GET", "/couponCollections/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly defaultCoupon: Schema.String;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly remainingCoupons: Schema.Number;
    readonly remainingCouponsAlert: Schema.optionalKey<Schema.Int>;
    readonly remainingDaysAlert: Schema.optionalKey<Schema.Int>;
    readonly totalCoupons: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getCouponCollections", "GET", "/couponCollections", never, Schema.toCodecStringTree<Schema.Struct<{
    readonly limit: Schema.optionalKey<Schema.Number>;
    readonly offset: Schema.optionalKey<Schema.Number>;
    readonly sort: Schema.optionalKey<Schema.suspend<Schema.Codec<CouponCollectionsGetParametersSort, CouponCollectionsGetParametersSort, never, never>>>;
    readonly sortBy: Schema.optionalKey<Schema.suspend<Schema.Codec<CouponCollectionsGetParametersSortBy, CouponCollectionsGetParametersSortBy, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly createdAt: Schema.String;
    readonly defaultCoupon: Schema.String;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly id: Schema.String;
    readonly name: Schema.String;
    readonly remainingCoupons: Schema.Number;
    readonly remainingCouponsAlert: Schema.optionalKey<Schema.Int>;
    readonly remainingDaysAlert: Schema.optionalKey<Schema.Int>;
    readonly totalCoupons: Schema.Number;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"updateCouponCollection", "PATCH", "/couponCollections/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly defaultCoupon: Schema.optionalKey<Schema.String>;
    readonly expirationDate: Schema.optionalKey<Schema.String>;
    readonly remainingCouponsAlert: Schema.optionalKey<Schema.Int>;
    readonly remainingDaysAlert: Schema.optionalKey<Schema.Int>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly defaultCoupon: Schema.String;
    readonly id: Schema.String;
    readonly name: Schema.String;
}>>, never, never, never>, false>;
declare class CouponsGroup extends CouponsGroup_base {
}
declare const PaymentsGroup_base: HttpApiGroup.HttpApiGroup<"payments", HttpApiEndpoint.HttpApiEndpoint<"createPaymentRequest", "POST", "/payments/requests", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly cart: Schema.Struct<{
        readonly currency: Schema.Literal<"EUR">;
        readonly specificAmount: Schema.Number;
    }>;
    readonly configuration: Schema.optionalKey<Schema.Struct<{
        readonly customSuccessUrl: Schema.String;
    }>>;
    readonly contactId: Schema.Number;
    readonly description: Schema.optionalKey<Schema.String>;
    readonly notification: Schema.optionalKey<Schema.Struct<{
        readonly channel: Schema.Literal<"email">;
        readonly text: Schema.String;
    }>>;
    readonly reference: Schema.String;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.Number;
    readonly url: Schema.optionalKey<Schema.String>;
}>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"deletePaymentRequest", "DELETE", "/payments/requests/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.$Record<Schema.String, Schema.Codec<Schema.Json, Schema.Json, never, never>>>, never, never, never> | HttpApiEndpoint.HttpApiEndpoint<"getPaymentRequest", "GET", "/payments/requests/:id", Schema.toCodecStringTree<Schema.Struct<{
    readonly id: Schema.String;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly cart: Schema.Struct<{
        readonly currency: Schema.Literal<"EUR">;
        readonly specificAmount: Schema.Number;
    }>;
    readonly configuration: Schema.optionalKey<Schema.Struct<{
        readonly customSuccessUrl: Schema.String;
    }>>;
    readonly contactId: Schema.optionalKey<Schema.Number>;
    readonly notification: Schema.Struct<{
        readonly channel: Schema.Literal<"email">;
        readonly text: Schema.String;
    }>;
    readonly numberOfRemindersSent: Schema.optionalKey<Schema.Number>;
    readonly reference: Schema.String;
    readonly status: Schema.Literals<readonly ["created", "sent", "reminderSent", "paid"]>;
}>>, never, never, never>, false>;
declare class PaymentsGroup extends PaymentsGroup_base {
}
declare const Ecommerce_base: HttpApi.HttpApi<"Ecommerce", typeof EcommerceGroup | typeof CouponsGroup | typeof PaymentsGroup>;
export declare class Ecommerce extends Ecommerce_base {
}
export {};
