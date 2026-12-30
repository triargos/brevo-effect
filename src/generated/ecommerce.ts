import * as Schema from "effect/Schema"
import { HttpApi, HttpApiEndpoint, HttpApiGroup, HttpApiSchema, HttpApiSecurity, OpenApi } from "effect/http-api"

export type OrderBilling = { readonly "address"?: string, readonly "city"?: string, readonly "country"?: string, readonly "countryCode"?: string, readonly "paymentMethod"?: string, readonly "phone"?: string, readonly "postCode"?: string, readonly "region"?: string }

export const OrderBilling = Schema.Struct({ "address": Schema.optionalKey(Schema.String), "city": Schema.optionalKey(Schema.String), "country": Schema.optionalKey(Schema.String), "countryCode": Schema.optionalKey(Schema.String), "paymentMethod": Schema.optionalKey(Schema.String), "phone": Schema.optionalKey(Schema.String), "postCode": Schema.optionalKey(Schema.String), "region": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "OrderBilling" })

export type OrderIdentifiers = { readonly "email_id"?: string, readonly "ext_id"?: string, readonly "loyalty_subscription_id"?: string, readonly "phone_id"?: string }

export const OrderIdentifiers = Schema.Struct({ "email_id": Schema.optionalKey(Schema.String), "ext_id": Schema.optionalKey(Schema.String), "loyalty_subscription_id": Schema.optionalKey(Schema.String), "phone_id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "OrderIdentifiers" })

export type OrderProductsItems = { readonly "price": number, readonly "productId": string, readonly "sku"?: string, readonly "variantId"?: string, readonly "quantity"?: number, readonly "quantityFloat"?: number }

export const OrderProductsItems = Schema.Struct({ "price": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), "productId": Schema.String, "sku": Schema.optionalKey(Schema.String), "variantId": Schema.optionalKey(Schema.String), "quantity": Schema.optionalKey(Schema.Int), "quantityFloat": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))) }).annotate({ "identifier": "OrderProductsItems" })

export type OrderShipping = { readonly "address"?: string, readonly "city"?: string, readonly "country"?: string, readonly "countryCode"?: string, readonly "name"?: string, readonly "phone"?: string, readonly "postCode"?: string, readonly "region"?: string }

export const OrderShipping = Schema.Struct({ "address": Schema.optionalKey(Schema.String), "city": Schema.optionalKey(Schema.String), "country": Schema.optionalKey(Schema.String), "countryCode": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String), "phone": Schema.optionalKey(Schema.String), "postCode": Schema.optionalKey(Schema.String), "region": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "OrderShipping" })

export type OrderMetaInfo = string | number | boolean

export const OrderMetaInfo = Schema.Union([Schema.String, Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), Schema.Boolean], { mode: "oneOf" }).annotate({ "identifier": "OrderMetaInfo" })

export type Order = { readonly "amount": number, readonly "billing"?: OrderBilling, readonly "coupons"?: globalThis.ReadonlyArray<string>, readonly "createdAt": string, readonly "id": string, readonly "identifiers"?: OrderIdentifiers, readonly "products": globalThis.ReadonlyArray<OrderProductsItems>, readonly "shipping"?: OrderShipping, readonly "status": string, readonly "storeId"?: string, readonly "updatedAt": string, readonly "metaInfo"?: { readonly [x: string]: OrderMetaInfo } }

export const Order = Schema.Struct({ "amount": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), "billing": Schema.optionalKey(OrderBilling), "coupons": Schema.optionalKey(Schema.Array(Schema.String)), "createdAt": Schema.String, "id": Schema.String, "identifiers": Schema.optionalKey(OrderIdentifiers), "products": Schema.Array(OrderProductsItems), "shipping": Schema.optionalKey(OrderShipping), "status": Schema.String, "storeId": Schema.optionalKey(Schema.String), "updatedAt": Schema.String, "metaInfo": Schema.optionalKey(Schema.Record(Schema.String, OrderMetaInfo)) }).annotate({ "identifier": "order" })

export type Ecommerce_createBatchOrder_Response_202 = { readonly "count"?: number, readonly "batch_id": number | null }

export const Ecommerce_createBatchOrder_Response_202 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "batch_id": Schema.Union([Schema.Finite, Schema.Null]).annotate({ "format": "double" }) }).annotate({ "identifier": "Ecommerce_createBatchOrder_Response_202" })

export type OrdersGetParametersSort = "asc" | "desc"

export const OrdersGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "OrdersGetParametersSort" })

export type Ecommerce_getOrders_Response_200 = { readonly [x: string]: Schema.Json }

export const Ecommerce_getOrders_Response_200 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Ecommerce_getOrders_Response_200" })

export type ProductsGetParametersSort = "asc" | "desc"

export const ProductsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "ProductsGetParametersSort" })

export type ProductsGetParametersSortByField = "created_at" | "name" | "price" | "id"

export const ProductsGetParametersSortByField = Schema.Literals(["created_at", "name", "price", "id"]).annotate({ "identifier": "ProductsGetParametersSortByField" })

export type GetProductDetailsMetaInfo = { readonly [x: string]: Schema.Json }

export const GetProductDetailsMetaInfo = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "GetProductDetailsMetaInfo" })

export type GetProductDetails = { readonly "brand"?: string, readonly "categories"?: globalThis.ReadonlyArray<string>, readonly "createdAt": string, readonly "description"?: string, readonly "id": string, readonly "imageUrl"?: string, readonly "isDeleted"?: boolean, readonly "metaInfo"?: GetProductDetailsMetaInfo, readonly "modifiedAt": string, readonly "name": string, readonly "parentId"?: string, readonly "price"?: string, readonly "alternativePrice"?: string, readonly "s3Original"?: string, readonly "s3ThumbAnalytics": string, readonly "s3ThumbEditor": string, readonly "sku"?: string, readonly "stock"?: number, readonly "url"?: string }

export const GetProductDetails = Schema.Struct({ "brand": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(128).annotate({ "expected": "a string with at most 128 code points" }))), "categories": Schema.optionalKey(Schema.Array(Schema.String)), "createdAt": Schema.String, "description": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(3000).annotate({ "expected": "a string with at most 3000 code points" }))), "id": Schema.String.annotate({ "format": "string" }), "imageUrl": Schema.optionalKey(Schema.String.annotate({ "format": "string" })), "isDeleted": Schema.optionalKey(Schema.Boolean), "metaInfo": Schema.optionalKey(GetProductDetailsMetaInfo), "modifiedAt": Schema.String, "name": Schema.String.annotate({ "format": "string" }), "parentId": Schema.optionalKey(Schema.String.annotate({ "format": "string" })), "price": Schema.optionalKey(Schema.String), "alternativePrice": Schema.optionalKey(Schema.String), "s3Original": Schema.optionalKey(Schema.String.annotate({ "format": "string" })), "s3ThumbAnalytics": Schema.String.annotate({ "format": "string" }), "s3ThumbEditor": Schema.String.annotate({ "format": "string" }), "sku": Schema.optionalKey(Schema.String.annotate({ "format": "string" })), "stock": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "url": Schema.optionalKey(Schema.String.annotate({ "format": "string" })) }).annotate({ "identifier": "getProductDetails" })

export type Ecommerce_getProducts_Response_200 = { readonly "count": number, readonly "products": globalThis.ReadonlyArray<GetProductDetails> }

export const Ecommerce_getProducts_Response_200 = Schema.Struct({ "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "products": Schema.Array(GetProductDetails) }).annotate({ "identifier": "Ecommerce_getProducts_Response_200" })

export type ProductsPostRequestBodyContentApplicationJsonSchemaMetaInfo = string | number

export const ProductsPostRequestBodyContentApplicationJsonSchemaMetaInfo = Schema.Union([Schema.String, Schema.Int], { mode: "oneOf" }).annotate({ "identifier": "ProductsPostRequestBodyContentApplicationJsonSchemaMetaInfo" })

export type Ecommerce_createUpdateProduct_Response_201 = { readonly "id"?: string }

export const Ecommerce_createUpdateProduct_Response_201 = Schema.Struct({ "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Ecommerce_createUpdateProduct_Response_201" })

export type ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItemsMetaInfo = string | number

export const ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItemsMetaInfo = Schema.Union([Schema.String, Schema.Int], { mode: "oneOf" }).annotate({ "identifier": "ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItemsMetaInfo" })

export type ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItems = { readonly "brand"?: string, readonly "categories"?: globalThis.ReadonlyArray<string>, readonly "deletedAt"?: string, readonly "description"?: string, readonly "id": string, readonly "imageUrl"?: string, readonly "isDeleted"?: boolean, readonly "metaInfo"?: { readonly [x: string]: ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItemsMetaInfo }, readonly "name": string, readonly "parentId"?: string, readonly "price"?: string, readonly "alternativePrice"?: string, readonly "sku"?: string, readonly "stock"?: number, readonly "url"?: string }

export const ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItems = Schema.Struct({ "brand": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(128).annotate({ "expected": "a string with at most 128 code points" }))), "categories": Schema.optionalKey(Schema.Array(Schema.String)), "deletedAt": Schema.optionalKey(Schema.String), "description": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(3000).annotate({ "expected": "a string with at most 3000 code points" }))), "id": Schema.String.annotate({ "format": "string" }), "imageUrl": Schema.optionalKey(Schema.String.annotate({ "format": "string" })), "isDeleted": Schema.optionalKey(Schema.Boolean), "metaInfo": Schema.optionalKey(Schema.Record(Schema.String, ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItemsMetaInfo)), "name": Schema.String, "parentId": Schema.optionalKey(Schema.String.annotate({ "format": "string" })), "price": Schema.optionalKey(Schema.String), "alternativePrice": Schema.optionalKey(Schema.String), "sku": Schema.optionalKey(Schema.String.annotate({ "format": "string" })), "stock": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "url": Schema.optionalKey(Schema.String.annotate({ "format": "string" })) }).annotate({ "identifier": "ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItems" })

export type Ecommerce_createUpdateBatchProducts_Response_201 = { readonly "createdCount"?: number, readonly "updatedCount"?: number }

export const Ecommerce_createUpdateBatchProducts_Response_201 = Schema.Struct({ "createdCount": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "updatedCount": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "Ecommerce_createUpdateBatchProducts_Response_201" })

export type ProductsIdAlertsTypePostParametersType = "back_in_stock"

export const ProductsIdAlertsTypePostParametersType = Schema.Literal("back_in_stock").annotate({ "identifier": "ProductsIdAlertsTypePostParametersType" })

export type ProductsIdAlertsTypePostRequestBodyContentApplicationJsonSchemaContactIdentifiers = { readonly "email"?: string, readonly "ext_id"?: string, readonly "sms"?: string }

export const ProductsIdAlertsTypePostRequestBodyContentApplicationJsonSchemaContactIdentifiers = Schema.Struct({ "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "ext_id": Schema.optionalKey(Schema.String), "sms": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "ProductsIdAlertsTypePostRequestBodyContentApplicationJsonSchemaContactIdentifiers" })

export type ProductsIdAlertsTypeDeleteParametersType = "back_in_stock"

export const ProductsIdAlertsTypeDeleteParametersType = Schema.Literal("back_in_stock").annotate({ "identifier": "ProductsIdAlertsTypeDeleteParametersType" })

export type CategoriesGetParametersSort = "asc" | "desc"

export const CategoriesGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "CategoriesGetParametersSort" })

export type GetCategoryDetails = { readonly "createdAt": string, readonly "id": string, readonly "isDeleted": boolean, readonly "modifiedAt": string, readonly "name": string, readonly "url"?: string }

export const GetCategoryDetails = Schema.Struct({ "createdAt": Schema.String, "id": Schema.String.annotate({ "format": "string" }), "isDeleted": Schema.Boolean, "modifiedAt": Schema.String, "name": Schema.String.annotate({ "format": "string" }), "url": Schema.optionalKey(Schema.String.annotate({ "format": "string" })) }).annotate({ "identifier": "getCategoryDetails" })

export type Ecommerce_getCategories_Response_200 = { readonly "categories": globalThis.ReadonlyArray<GetCategoryDetails>, readonly "count": number }

export const Ecommerce_getCategories_Response_200 = Schema.Struct({ "categories": Schema.Array(GetCategoryDetails), "count": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "Ecommerce_getCategories_Response_200" })

export type Ecommerce_createUpdateCategory_Response_201 = { readonly "id"?: string }

export const Ecommerce_createUpdateCategory_Response_201 = Schema.Struct({ "id": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Ecommerce_createUpdateCategory_Response_201" })

export type CategoriesBatchPostRequestBodyContentApplicationJsonSchemaCategoriesItems = { readonly "deletedAt"?: string, readonly "id": string, readonly "isDeleted"?: boolean, readonly "name"?: string, readonly "url"?: string }

export const CategoriesBatchPostRequestBodyContentApplicationJsonSchemaCategoriesItems = Schema.Struct({ "deletedAt": Schema.optionalKey(Schema.String), "id": Schema.String, "isDeleted": Schema.optionalKey(Schema.Boolean), "name": Schema.optionalKey(Schema.String), "url": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "CategoriesBatchPostRequestBodyContentApplicationJsonSchemaCategoriesItems" })

export type Ecommerce_createUpdateBatchCategory_Response_201 = { readonly "createdCount"?: number, readonly "updatedCount"?: number }

export const Ecommerce_createUpdateBatchCategory_Response_201 = Schema.Struct({ "createdCount": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "updatedCount": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))) }).annotate({ "identifier": "Ecommerce_createUpdateBatchCategory_Response_201" })

export type WishlistItem = { readonly "addedAt"?: string, readonly "productId": string, readonly "quantity"?: number, readonly "variantId"?: string }

export const WishlistItem = Schema.Struct({ "addedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "productId": Schema.String, "quantity": Schema.optionalKey(Schema.Number.annotate({ "default": 1, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))), "variantId": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "wishlistItem" })

export type WishlistsGetResponsesContentApplicationJsonSchemaWishlistsItems = { readonly "id"?: string, readonly "items"?: globalThis.ReadonlyArray<WishlistItem>, readonly "name"?: string, readonly "storeId"?: string, readonly "updatedAt"?: string }

export const WishlistsGetResponsesContentApplicationJsonSchemaWishlistsItems = Schema.Struct({ "id": Schema.optionalKey(Schema.String), "items": Schema.optionalKey(Schema.Array(WishlistItem)), "name": Schema.optionalKey(Schema.String), "storeId": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "WishlistsGetResponsesContentApplicationJsonSchemaWishlistsItems" })

export type Ecommerce_getWishlists_Response_200 = { readonly "count"?: number, readonly "wishlists"?: globalThis.ReadonlyArray<WishlistsGetResponsesContentApplicationJsonSchemaWishlistsItems> }

export const Ecommerce_getWishlists_Response_200 = Schema.Struct({ "count": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "wishlists": Schema.optionalKey(Schema.Array(WishlistsGetResponsesContentApplicationJsonSchemaWishlistsItems)) }).annotate({ "identifier": "Ecommerce_getWishlists_Response_200" })

export type WishlistContactIdentifiers = Schema.Json | Schema.Json | Schema.Json

export const WishlistContactIdentifiers = Schema.Union([Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" }), Schema.Json.annotate({ "expected": "JSON value" })], { mode: "oneOf" }).annotate({ "identifier": "wishlistContactIdentifiers" })

export type Wishlist = { readonly "historical"?: boolean, readonly "identifiers": WishlistContactIdentifiers, readonly "items"?: globalThis.ReadonlyArray<WishlistItem>, readonly "name": string, readonly "storeId"?: string, readonly "updatedAt"?: string }

export const Wishlist = Schema.Struct({ "historical": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "identifiers": WishlistContactIdentifiers, "items": Schema.optionalKey(Schema.Array(WishlistItem)), "name": Schema.String, "storeId": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "wishlist" })

export type Ecommerce_createUpdateWishlist_Response_202 = { readonly [x: string]: Schema.Json }

export const Ecommerce_createUpdateWishlist_Response_202 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Ecommerce_createUpdateWishlist_Response_202" })

export type Ecommerce_deleteWishlist_Response_202 = { readonly [x: string]: Schema.Json }

export const Ecommerce_deleteWishlist_Response_202 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Ecommerce_deleteWishlist_Response_202" })

export type WishlistsBatchPostRequestBodyContentApplicationJsonSchemaWishlistsItems = { readonly "id": string, readonly "historical"?: boolean, readonly "identifiers": WishlistContactIdentifiers, readonly "items"?: globalThis.ReadonlyArray<WishlistItem>, readonly "name": string, readonly "storeId"?: string, readonly "updatedAt"?: string }

export const WishlistsBatchPostRequestBodyContentApplicationJsonSchemaWishlistsItems = Schema.Struct({ "id": Schema.String, "historical": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "identifiers": WishlistContactIdentifiers, "items": Schema.optionalKey(Schema.Array(WishlistItem)), "name": Schema.String, "storeId": Schema.optionalKey(Schema.String), "updatedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })) }).annotate({ "identifier": "WishlistsBatchPostRequestBodyContentApplicationJsonSchemaWishlistsItems" })

export type Ecommerce_createUpdateBatchWishlist_Response_202 = { readonly [x: string]: Schema.Json }

export const Ecommerce_createUpdateBatchWishlist_Response_202 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Ecommerce_createUpdateBatchWishlist_Response_202" })

export type Ecommerce_addWishlistItem_Response_202 = { readonly [x: string]: Schema.Json }

export const Ecommerce_addWishlistItem_Response_202 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Ecommerce_addWishlistItem_Response_202" })

export type Ecommerce_removeWishlistItem_Response_202 = { readonly [x: string]: Schema.Json }

export const Ecommerce_removeWishlistItem_Response_202 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Ecommerce_removeWishlistItem_Response_202" })

export type EcommerceAttributionMetricsConversionSourceConversionSourceIdGetParametersConversionSource = "email_campaign" | "sms_campaign" | "automation_workflow_email" | "automation_workflow_sms"

export const EcommerceAttributionMetricsConversionSourceConversionSourceIdGetParametersConversionSource = Schema.Literals(["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]).annotate({ "identifier": "EcommerceAttributionMetricsConversionSourceConversionSourceIdGetParametersConversionSource" })

export type EcommerceAttributionMetricsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaConversionSource = "email_campaign" | "sms_campaign" | "automation_workflow_email" | "automation_workflow_sms"

export const EcommerceAttributionMetricsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaConversionSource = Schema.Literals(["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]).annotate({ "identifier": "EcommerceAttributionMetricsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaConversionSource" })

export type Ecommerce_getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow_Response_200 = { readonly "averageBasket": string, readonly "conversionSource": EcommerceAttributionMetricsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaConversionSource, readonly "id": number, readonly "ordersCount": number, readonly "revenue": string, readonly "newCustomersCount": number }

export const Ecommerce_getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow_Response_200 = Schema.Struct({ "averageBasket": Schema.String, "conversionSource": EcommerceAttributionMetricsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaConversionSource, "id": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), "ordersCount": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), "revenue": Schema.String, "newCustomersCount": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })) }).annotate({ "identifier": "Ecommerce_getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow_Response_200" })

export type EcommerceAttributionProductsConversionSourceConversionSourceIdGetParametersConversionSource = "email_campaign" | "sms_campaign" | "automation_workflow_email" | "automation_workflow_sms"

export const EcommerceAttributionProductsConversionSourceConversionSourceIdGetParametersConversionSource = Schema.Literals(["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]).annotate({ "identifier": "EcommerceAttributionProductsConversionSourceConversionSourceIdGetParametersConversionSource" })

export type EcommerceAttributionProductsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaProductsItems = { readonly "id": string, readonly "imageUrl"?: string, readonly "name"?: string, readonly "ordersCount"?: number, readonly "price"?: string, readonly "revenue"?: string, readonly "sku"?: string, readonly "url"?: string }

export const EcommerceAttributionProductsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaProductsItems = Schema.Struct({ "id": Schema.String, "imageUrl": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String), "ordersCount": Schema.optionalKey(Schema.Int), "price": Schema.optionalKey(Schema.String), "revenue": Schema.optionalKey(Schema.String), "sku": Schema.optionalKey(Schema.String), "url": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "EcommerceAttributionProductsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaProductsItems" })

export type Ecommerce_getAttributedProductSalesForASingleBrevoCampaignOrWorkflow_Response_200 = { readonly "products": globalThis.ReadonlyArray<EcommerceAttributionProductsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaProductsItems> }

export const Ecommerce_getAttributedProductSalesForASingleBrevoCampaignOrWorkflow_Response_200 = Schema.Struct({ "products": Schema.Array(EcommerceAttributionProductsConversionSourceConversionSourceIdGetResponsesContentApplicationJsonSchemaProductsItems) }).annotate({ "identifier": "Ecommerce_getAttributedProductSalesForASingleBrevoCampaignOrWorkflow_Response_200" })

export type ConversionSourceMetricsConversionSource = "email_campaign" | "sms_campaign" | "automation_workflow_email" | "automation_workflow_sms"

export const ConversionSourceMetricsConversionSource = Schema.Literals(["email_campaign", "sms_campaign", "automation_workflow_email", "automation_workflow_sms"]).annotate({ "identifier": "ConversionSourceMetricsConversionSource" })

export type ConversionSourceMetrics = { readonly "averageBasket": string, readonly "conversionSource": ConversionSourceMetricsConversionSource, readonly "id": number, readonly "ordersCount": number, readonly "revenue": string }

export const ConversionSourceMetrics = Schema.Struct({ "averageBasket": Schema.String, "conversionSource": ConversionSourceMetricsConversionSource, "id": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), "ordersCount": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), "revenue": Schema.String }).annotate({ "identifier": "ConversionSourceMetrics" })

export type EcommerceAttributionMetricsGetResponsesContentApplicationJsonSchemaTotals = { readonly "averageBasket": string, readonly "ordersCount": number, readonly "revenue": string }

export const EcommerceAttributionMetricsGetResponsesContentApplicationJsonSchemaTotals = Schema.Struct({ "averageBasket": Schema.String, "ordersCount": Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" })), "revenue": Schema.String }).annotate({ "identifier": "EcommerceAttributionMetricsGetResponsesContentApplicationJsonSchemaTotals" })

export type Ecommerce_getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows_Response_200 = { readonly "results": globalThis.ReadonlyArray<ConversionSourceMetrics>, readonly "totals": EcommerceAttributionMetricsGetResponsesContentApplicationJsonSchemaTotals }

export const Ecommerce_getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows_Response_200 = Schema.Struct({ "results": Schema.Array(ConversionSourceMetrics), "totals": EcommerceAttributionMetricsGetResponsesContentApplicationJsonSchemaTotals }).annotate({ "identifier": "Ecommerce_getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows_Response_200" })

export type Ecommerce_activateTheECommerceApp_Response_200 = { readonly [x: string]: Schema.Json }

export const Ecommerce_activateTheECommerceApp_Response_200 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" })).annotate({ "identifier": "Ecommerce_activateTheECommerceApp_Response_200" })

export type Ecommerce_getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount_Response_200 = { readonly "code": string }

export const Ecommerce_getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount_Response_200 = Schema.Struct({ "code": Schema.String }).annotate({ "identifier": "Ecommerce_getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount_Response_200" })

export type Ecommerce_setConfigDisplayCurrency_Response_200 = { readonly "code": string }

export const Ecommerce_setConfigDisplayCurrency_Response_200 = Schema.Struct({ "code": Schema.String }).annotate({ "identifier": "Ecommerce_setConfigDisplayCurrency_Response_200" })

export type CouponCollectionsGetParametersSort = "asc" | "desc"

export const CouponCollectionsGetParametersSort = Schema.Literals(["asc", "desc"]).annotate({ "default": "desc", "identifier": "CouponCollectionsGetParametersSort" })

export type CouponCollectionsGetParametersSortBy = "createdAt" | "remainingCoupons" | "expirationDate"

export const CouponCollectionsGetParametersSortBy = Schema.Literals(["createdAt", "remainingCoupons", "expirationDate"]).annotate({ "default": "createdAt", "identifier": "CouponCollectionsGetParametersSortBy" })

export type GetCouponCollection = { readonly "createdAt": string, readonly "defaultCoupon": string, readonly "expirationDate"?: string, readonly "id": string, readonly "name": string, readonly "remainingCoupons": number, readonly "remainingCouponsAlert"?: number, readonly "remainingDaysAlert"?: number, readonly "totalCoupons": number }

export const GetCouponCollection = Schema.Struct({ "createdAt": Schema.String.annotate({ "format": "date-time" }), "defaultCoupon": Schema.String, "expirationDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "id": Schema.String.annotate({ "format": "uuidv4" }), "name": Schema.String, "remainingCoupons": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "remainingCouponsAlert": Schema.optionalKey(Schema.Int), "remainingDaysAlert": Schema.optionalKey(Schema.Int), "totalCoupons": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "getCouponCollection" })

export type Coupons_createCouponCollection_Response_201 = { readonly "id": string }

export const Coupons_createCouponCollection_Response_201 = Schema.Struct({ "id": Schema.String.annotate({ "format": "uuidv4" }) }).annotate({ "identifier": "Coupons_createCouponCollection_Response_201" })

export type Coupons_updateCouponCollection_Response_200 = { readonly "defaultCoupon": string, readonly "id": string, readonly "name": string }

export const Coupons_updateCouponCollection_Response_200 = Schema.Struct({ "defaultCoupon": Schema.String, "id": Schema.String.annotate({ "format": "uuidv4" }), "name": Schema.String }).annotate({ "identifier": "Coupons_updateCouponCollection_Response_200" })

export type CartCurrency = "EUR"

export const CartCurrency = Schema.Literal("EUR").annotate({ "identifier": "CartCurrency" })

export type Cart = { readonly "currency": CartCurrency, readonly "specificAmount": number }

export const Cart = Schema.Struct({ "currency": CartCurrency, "specificAmount": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })) }).annotate({ "identifier": "cart" })

export type Configuration = { readonly "customSuccessUrl": string }

export const Configuration = Schema.Struct({ "customSuccessUrl": Schema.String.annotate({ "format": "url" }) }).annotate({ "identifier": "configuration" })

export type NotificationChannel = "email"

export const NotificationChannel = Schema.Literal("email").annotate({ "identifier": "NotificationChannel" })

export type Notification = { readonly "channel": NotificationChannel, readonly "text": string }

export const Notification = Schema.Struct({ "channel": NotificationChannel, "text": Schema.String }).annotate({ "identifier": "notification" })

export type Payments_createPaymentRequest_Response_201 = { readonly "id": number, readonly "url"?: string }

export const Payments_createPaymentRequest_Response_201 = Schema.Struct({ "id": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "url": Schema.optionalKey(Schema.String) }).annotate({ "identifier": "Payments_createPaymentRequest_Response_201" })

export type PaymentsRequestsIdGetResponsesContentApplicationJsonSchemaStatus = "created" | "sent" | "reminderSent" | "paid"

export const PaymentsRequestsIdGetResponsesContentApplicationJsonSchemaStatus = Schema.Literals(["created", "sent", "reminderSent", "paid"]).annotate({ "identifier": "PaymentsRequestsIdGetResponsesContentApplicationJsonSchemaStatus" })

export type Payments_getPaymentRequest_Response_200 = { readonly "cart": Cart, readonly "configuration"?: Configuration, readonly "contactId"?: number, readonly "notification": Notification, readonly "numberOfRemindersSent"?: number, readonly "reference": string, readonly "status": PaymentsRequestsIdGetResponsesContentApplicationJsonSchemaStatus }

export const Payments_getPaymentRequest_Response_200 = Schema.Struct({ "cart": Cart, "configuration": Schema.optionalKey(Configuration), "contactId": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "notification": Notification, "numberOfRemindersSent": Schema.optionalKey(Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "reference": Schema.String, "status": PaymentsRequestsIdGetResponsesContentApplicationJsonSchemaStatus }).annotate({ "identifier": "Payments_getPaymentRequest_Response_200" })

export type EcommerceCreateOrderRequestJson = Order

export const EcommerceCreateOrderRequestJson = Order

export type EcommerceCreateOrder204 = { readonly [x: string]: Schema.Json }

export const EcommerceCreateOrder204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EcommerceCreateBatchOrderRequestJson = { readonly "historical"?: boolean, readonly "notifyUrl"?: string, readonly "orders": globalThis.ReadonlyArray<Order> }

export const EcommerceCreateBatchOrderRequestJson = Schema.Struct({ "historical": Schema.optionalKey(Schema.Boolean.annotate({ "default": true })), "notifyUrl": Schema.optionalKey(Schema.String), "orders": Schema.Array(Order) })

export type EcommerceCreateBatchOrder202 = Ecommerce_createBatchOrder_Response_202

export const EcommerceCreateBatchOrder202 = Ecommerce_createBatchOrder_Response_202

export type EcommerceGetOrdersQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: OrdersGetParametersSort, readonly "secondarySortByModifiedAt"?: boolean, readonly "modifiedSince"?: string, readonly "createdSince"?: string }

export const EcommerceGetOrdersQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<OrdersGetParametersSort> => OrdersGetParametersSort).annotate({ "default": "desc" })), "secondarySortByModifiedAt": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "modifiedSince": Schema.optionalKey(Schema.String), "createdSince": Schema.optionalKey(Schema.String) })

export type EcommerceGetOrders200 = Ecommerce_getOrders_Response_200

export const EcommerceGetOrders200 = Ecommerce_getOrders_Response_200

export type EcommerceGetProductsQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: ProductsGetParametersSort, readonly "ids"?: globalThis.ReadonlyArray<string>, readonly "search"?: string, readonly "name"?: string, readonly "price[lte]"?: number, readonly "price[gte]"?: number, readonly "price[lt]"?: number, readonly "price[gt]"?: number, readonly "price[eq]"?: number, readonly "price[ne]"?: number, readonly "alternativePrice[lte]"?: number, readonly "alternativePrice[gte]"?: number, readonly "alternativePrice[lt]"?: number, readonly "alternativePrice[gt]"?: number, readonly "alternativePrice[eq]"?: number, readonly "alternativePrice[ne]"?: number, readonly "categories"?: globalThis.ReadonlyArray<string>, readonly "modifiedSince"?: string, readonly "createdSince"?: string, readonly "sortByField"?: ProductsGetParametersSortByField, readonly "isDeleted"?: string }

export const EcommerceGetProductsQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isLessThanOrEqualTo(1000).annotate({ "expected": "a value less than or equal to 1000" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<ProductsGetParametersSort> => ProductsGetParametersSort).annotate({ "default": "desc" })), "ids": Schema.optionalKey(Schema.Array(Schema.String)), "search": Schema.optionalKey(Schema.String), "name": Schema.optionalKey(Schema.String), "price[lte]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "price[gte]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "price[lt]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "price[gt]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "price[eq]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "price[ne]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "alternativePrice[lte]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "alternativePrice[gte]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "alternativePrice[lt]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "alternativePrice[gt]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "alternativePrice[eq]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "alternativePrice[ne]": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "categories": Schema.optionalKey(Schema.Array(Schema.String)), "modifiedSince": Schema.optionalKey(Schema.String), "createdSince": Schema.optionalKey(Schema.String), "sortByField": Schema.optionalKey(ProductsGetParametersSortByField), "isDeleted": Schema.optionalKey(Schema.String) })

export type EcommerceGetProducts200 = Ecommerce_getProducts_Response_200

export const EcommerceGetProducts200 = Ecommerce_getProducts_Response_200

export type EcommerceCreateUpdateProductRequestJson = { readonly "brand"?: string, readonly "categories"?: globalThis.ReadonlyArray<string>, readonly "deletedAt"?: string, readonly "description"?: string, readonly "id": string, readonly "imageUrl"?: string, readonly "isDeleted"?: boolean, readonly "metaInfo"?: { readonly [x: string]: ProductsPostRequestBodyContentApplicationJsonSchemaMetaInfo }, readonly "name": string, readonly "parentId"?: string, readonly "price"?: string, readonly "alternativePrice"?: string, readonly "sku"?: string, readonly "stock"?: number, readonly "updateEnabled"?: boolean, readonly "url"?: string }

export const EcommerceCreateUpdateProductRequestJson = Schema.Struct({ "brand": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(128).annotate({ "expected": "a string with at most 128 code points" }))), "categories": Schema.optionalKey(Schema.Array(Schema.String)), "deletedAt": Schema.optionalKey(Schema.String), "description": Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(3000).annotate({ "expected": "a string with at most 3000 code points" }))), "id": Schema.String.annotate({ "format": "string" }), "imageUrl": Schema.optionalKey(Schema.String.annotate({ "format": "string" })), "isDeleted": Schema.optionalKey(Schema.Boolean), "metaInfo": Schema.optionalKey(Schema.Record(Schema.String, ProductsPostRequestBodyContentApplicationJsonSchemaMetaInfo)), "name": Schema.String, "parentId": Schema.optionalKey(Schema.String.annotate({ "format": "string" })), "price": Schema.optionalKey(Schema.String), "alternativePrice": Schema.optionalKey(Schema.String), "sku": Schema.optionalKey(Schema.String.annotate({ "format": "string" })), "stock": Schema.optionalKey(Schema.Number.annotate({ "format": "double" }).check(Schema.isFinite().annotate({ "expected": "a finite number" }))), "updateEnabled": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "url": Schema.optionalKey(Schema.String.annotate({ "format": "string" })) })

export type EcommerceCreateUpdateProduct201 = Ecommerce_createUpdateProduct_Response_201

export const EcommerceCreateUpdateProduct201 = Ecommerce_createUpdateProduct_Response_201

export type EcommerceGetProductInfoPathParams = { readonly "id": string }

export const EcommerceGetProductInfoPathParams = Schema.Struct({ "id": Schema.String })

export type EcommerceGetProductInfo200 = GetProductDetails

export const EcommerceGetProductInfo200 = GetProductDetails

export type EcommerceCreateUpdateBatchProductsRequestJson = { readonly "products": globalThis.ReadonlyArray<ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItems>, readonly "updateEnabled"?: boolean }

export const EcommerceCreateUpdateBatchProductsRequestJson = Schema.Struct({ "products": Schema.Array(ProductsBatchPostRequestBodyContentApplicationJsonSchemaProductsItems), "updateEnabled": Schema.optionalKey(Schema.Boolean) })

export type EcommerceCreateUpdateBatchProducts201 = Ecommerce_createUpdateBatchProducts_Response_201

export const EcommerceCreateUpdateBatchProducts201 = Ecommerce_createUpdateBatchProducts_Response_201

export type EcommerceCreateProductAlertPathParams = { readonly "id": string, readonly "type": ProductsIdAlertsTypePostParametersType }

export const EcommerceCreateProductAlertPathParams = Schema.Struct({ "id": Schema.String, "type": ProductsIdAlertsTypePostParametersType })

export type EcommerceCreateProductAlertRequestJson = { readonly "contactIdentifiers"?: ProductsIdAlertsTypePostRequestBodyContentApplicationJsonSchemaContactIdentifiers }

export const EcommerceCreateProductAlertRequestJson = Schema.Struct({ "contactIdentifiers": Schema.optionalKey(ProductsIdAlertsTypePostRequestBodyContentApplicationJsonSchemaContactIdentifiers) })

export type EcommerceCreateProductAlert204 = { readonly [x: string]: Schema.Json }

export const EcommerceCreateProductAlert204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EcommerceDeleteProductAlertPathParams = { readonly "id": string, readonly "type": ProductsIdAlertsTypeDeleteParametersType }

export const EcommerceDeleteProductAlertPathParams = Schema.Struct({ "id": Schema.String, "type": ProductsIdAlertsTypeDeleteParametersType })

export type EcommerceDeleteProductAlertQuery = { readonly "ext_id"?: string, readonly "email"?: string, readonly "sms"?: string }

export const EcommerceDeleteProductAlertQuery = Schema.Struct({ "ext_id": Schema.optionalKey(Schema.String), "email": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "sms": Schema.optionalKey(Schema.String) })

export type EcommerceDeleteProductAlert204 = { readonly [x: string]: Schema.Json }

export const EcommerceDeleteProductAlert204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EcommerceDeleteProductAlertsPathParams = { readonly "id": string }

export const EcommerceDeleteProductAlertsPathParams = Schema.Struct({ "id": Schema.String })

export type EcommerceDeleteProductAlerts204 = { readonly [x: string]: Schema.Json }

export const EcommerceDeleteProductAlerts204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type EcommerceGetCategoriesQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: CategoriesGetParametersSort, readonly "ids"?: globalThis.ReadonlyArray<string>, readonly "name"?: string, readonly "modifiedSince"?: string, readonly "createdSince"?: string, readonly "isDeleted"?: string }

export const EcommerceGetCategoriesQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<CategoriesGetParametersSort> => CategoriesGetParametersSort).annotate({ "default": "desc" })), "ids": Schema.optionalKey(Schema.Array(Schema.String)), "name": Schema.optionalKey(Schema.String), "modifiedSince": Schema.optionalKey(Schema.String), "createdSince": Schema.optionalKey(Schema.String), "isDeleted": Schema.optionalKey(Schema.String) })

export type EcommerceGetCategories200 = Ecommerce_getCategories_Response_200

export const EcommerceGetCategories200 = Ecommerce_getCategories_Response_200

export type EcommerceCreateUpdateCategoryRequestJson = { readonly "deletedAt"?: string, readonly "id": string, readonly "isDeleted"?: boolean, readonly "name"?: string, readonly "updateEnabled"?: boolean, readonly "url"?: string }

export const EcommerceCreateUpdateCategoryRequestJson = Schema.Struct({ "deletedAt": Schema.optionalKey(Schema.String), "id": Schema.String, "isDeleted": Schema.optionalKey(Schema.Boolean), "name": Schema.optionalKey(Schema.String), "updateEnabled": Schema.optionalKey(Schema.Boolean.annotate({ "default": false })), "url": Schema.optionalKey(Schema.String) })

export type EcommerceCreateUpdateCategory201 = Ecommerce_createUpdateCategory_Response_201

export const EcommerceCreateUpdateCategory201 = Ecommerce_createUpdateCategory_Response_201

export type EcommerceGetCategoryInfoPathParams = { readonly "id": string }

export const EcommerceGetCategoryInfoPathParams = Schema.Struct({ "id": Schema.String })

export type EcommerceGetCategoryInfo200 = GetCategoryDetails

export const EcommerceGetCategoryInfo200 = GetCategoryDetails

export type EcommerceCreateUpdateBatchCategoryRequestJson = { readonly "categories": globalThis.ReadonlyArray<CategoriesBatchPostRequestBodyContentApplicationJsonSchemaCategoriesItems>, readonly "updateEnabled"?: boolean }

export const EcommerceCreateUpdateBatchCategoryRequestJson = Schema.Struct({ "categories": Schema.Array(CategoriesBatchPostRequestBodyContentApplicationJsonSchemaCategoriesItems), "updateEnabled": Schema.optionalKey(Schema.Boolean) })

export type EcommerceCreateUpdateBatchCategory201 = Ecommerce_createUpdateBatchCategory_Response_201

export const EcommerceCreateUpdateBatchCategory201 = Ecommerce_createUpdateBatchCategory_Response_201

export type EcommerceGetWishlistsQuery = { readonly "email_id"?: string, readonly "phone_id"?: string, readonly "ext_id"?: string, readonly "storeId"?: string }

export const EcommerceGetWishlistsQuery = Schema.Struct({ "email_id": Schema.optionalKey(Schema.String.annotate({ "format": "email" })), "phone_id": Schema.optionalKey(Schema.String), "ext_id": Schema.optionalKey(Schema.String), "storeId": Schema.optionalKey(Schema.String) })

export type EcommerceGetWishlists200 = Ecommerce_getWishlists_Response_200

export const EcommerceGetWishlists200 = Ecommerce_getWishlists_Response_200

export type EcommerceCreateUpdateWishlistPathParams = { readonly "id": string }

export const EcommerceCreateUpdateWishlistPathParams = Schema.Struct({ "id": Schema.String })

export type EcommerceCreateUpdateWishlistRequestJson = Wishlist

export const EcommerceCreateUpdateWishlistRequestJson = Wishlist

export type EcommerceCreateUpdateWishlist202 = Ecommerce_createUpdateWishlist_Response_202

export const EcommerceCreateUpdateWishlist202 = Ecommerce_createUpdateWishlist_Response_202

export type EcommerceDeleteWishlistPathParams = { readonly "id": string }

export const EcommerceDeleteWishlistPathParams = Schema.Struct({ "id": Schema.String })

export type EcommerceDeleteWishlistQuery = { readonly "storeId"?: string }

export const EcommerceDeleteWishlistQuery = Schema.Struct({ "storeId": Schema.optionalKey(Schema.String) })

export type EcommerceDeleteWishlist202 = Ecommerce_deleteWishlist_Response_202

export const EcommerceDeleteWishlist202 = Ecommerce_deleteWishlist_Response_202

export type EcommerceCreateUpdateBatchWishlistRequestJson = { readonly "wishlists": globalThis.ReadonlyArray<WishlistsBatchPostRequestBodyContentApplicationJsonSchemaWishlistsItems> }

export const EcommerceCreateUpdateBatchWishlistRequestJson = Schema.Struct({ "wishlists": Schema.Array(WishlistsBatchPostRequestBodyContentApplicationJsonSchemaWishlistsItems) })

export type EcommerceCreateUpdateBatchWishlist202 = Ecommerce_createUpdateBatchWishlist_Response_202

export const EcommerceCreateUpdateBatchWishlist202 = Ecommerce_createUpdateBatchWishlist_Response_202

export type EcommerceAddWishlistItemPathParams = { readonly "id": string }

export const EcommerceAddWishlistItemPathParams = Schema.Struct({ "id": Schema.String })

export type EcommerceAddWishlistItemRequestJson = { readonly "addedAt"?: string, readonly "productId": string, readonly "quantity"?: number, readonly "variantId"?: string, readonly "identifiers": WishlistContactIdentifiers, readonly "name"?: string, readonly "storeId"?: string }

export const EcommerceAddWishlistItemRequestJson = Schema.Struct({ "addedAt": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "productId": Schema.String, "quantity": Schema.optionalKey(Schema.Number.annotate({ "default": 1, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(1).annotate({ "expected": "a value greater than or equal to 1" }))), "variantId": Schema.optionalKey(Schema.String), "identifiers": WishlistContactIdentifiers, "name": Schema.optionalKey(Schema.String), "storeId": Schema.optionalKey(Schema.String) })

export type EcommerceAddWishlistItem202 = Ecommerce_addWishlistItem_Response_202

export const EcommerceAddWishlistItem202 = Ecommerce_addWishlistItem_Response_202

export type EcommerceRemoveWishlistItemPathParams = { readonly "id": string, readonly "productId": string }

export const EcommerceRemoveWishlistItemPathParams = Schema.Struct({ "id": Schema.String, "productId": Schema.String })

export type EcommerceRemoveWishlistItemQuery = { readonly "variantId"?: string, readonly "storeId"?: string }

export const EcommerceRemoveWishlistItemQuery = Schema.Struct({ "variantId": Schema.optionalKey(Schema.String), "storeId": Schema.optionalKey(Schema.String) })

export type EcommerceRemoveWishlistItem202 = Ecommerce_removeWishlistItem_Response_202

export const EcommerceRemoveWishlistItem202 = Ecommerce_removeWishlistItem_Response_202

export type EcommerceGetDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflowPathParams = { readonly "conversionSource": EcommerceAttributionMetricsConversionSourceConversionSourceIdGetParametersConversionSource, readonly "conversionSourceId": string }

export const EcommerceGetDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflowPathParams = Schema.Struct({ "conversionSource": EcommerceAttributionMetricsConversionSourceConversionSourceIdGetParametersConversionSource, "conversionSourceId": Schema.String })

export type EcommerceGetDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow200 = Ecommerce_getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow_Response_200

export const EcommerceGetDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow200 = Ecommerce_getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow_Response_200

export type EcommerceGetAttributedProductSalesForASingleBrevoCampaignOrWorkflowPathParams = { readonly "conversionSource": EcommerceAttributionProductsConversionSourceConversionSourceIdGetParametersConversionSource, readonly "conversionSourceId": string }

export const EcommerceGetAttributedProductSalesForASingleBrevoCampaignOrWorkflowPathParams = Schema.Struct({ "conversionSource": EcommerceAttributionProductsConversionSourceConversionSourceIdGetParametersConversionSource, "conversionSourceId": Schema.String })

export type EcommerceGetAttributedProductSalesForASingleBrevoCampaignOrWorkflow200 = Ecommerce_getAttributedProductSalesForASingleBrevoCampaignOrWorkflow_Response_200

export const EcommerceGetAttributedProductSalesForASingleBrevoCampaignOrWorkflow200 = Ecommerce_getAttributedProductSalesForASingleBrevoCampaignOrWorkflow_Response_200

export type EcommerceGetAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflowsQuery = { readonly "periodFrom"?: string, readonly "periodTo"?: string, readonly "emailCampaignId[]"?: globalThis.ReadonlyArray<string>, readonly "smsCampaignId[]"?: globalThis.ReadonlyArray<string>, readonly "automationWorkflowEmailId[]"?: globalThis.ReadonlyArray<string>, readonly "automationWorkflowSmsId[]"?: globalThis.ReadonlyArray<string> }

export const EcommerceGetAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflowsQuery = Schema.Struct({ "periodFrom": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "periodTo": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "emailCampaignId[]": Schema.optionalKey(Schema.Array(Schema.String)), "smsCampaignId[]": Schema.optionalKey(Schema.Array(Schema.String)), "automationWorkflowEmailId[]": Schema.optionalKey(Schema.Array(Schema.String)), "automationWorkflowSmsId[]": Schema.optionalKey(Schema.Array(Schema.String)) })

export type EcommerceGetAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows200 = Ecommerce_getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows_Response_200

export const EcommerceGetAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows200 = Ecommerce_getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows_Response_200

export type EcommerceActivateTheECommerceApp200 = Ecommerce_activateTheECommerceApp_Response_200

export const EcommerceActivateTheECommerceApp200 = Ecommerce_activateTheECommerceApp_Response_200

export type EcommerceGetTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount200 = Ecommerce_getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount_Response_200

export const EcommerceGetTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount200 = Ecommerce_getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount_Response_200

export type EcommerceSetConfigDisplayCurrencyRequestJson = { readonly "code": string }

export const EcommerceSetConfigDisplayCurrencyRequestJson = Schema.Struct({ "code": Schema.String })

export type EcommerceSetConfigDisplayCurrency200 = Ecommerce_setConfigDisplayCurrency_Response_200

export const EcommerceSetConfigDisplayCurrency200 = Ecommerce_setConfigDisplayCurrency_Response_200

export type CouponsGetCouponCollectionsQuery = { readonly "limit"?: number, readonly "offset"?: number, readonly "sort"?: CouponCollectionsGetParametersSort, readonly "sortBy"?: CouponCollectionsGetParametersSortBy }

export const CouponsGetCouponCollectionsQuery = Schema.Struct({ "limit": Schema.optionalKey(Schema.Number.annotate({ "default": 50, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" })).check(Schema.isLessThanOrEqualTo(100).annotate({ "expected": "a value less than or equal to 100" }))), "offset": Schema.optionalKey(Schema.Number.annotate({ "default": 0, "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })).check(Schema.isGreaterThanOrEqualTo(0).annotate({ "expected": "a value greater than or equal to 0" }))), "sort": Schema.optionalKey(Schema.suspend((): Schema.Codec<CouponCollectionsGetParametersSort> => CouponCollectionsGetParametersSort).annotate({ "default": "desc" })), "sortBy": Schema.optionalKey(Schema.suspend((): Schema.Codec<CouponCollectionsGetParametersSortBy> => CouponCollectionsGetParametersSortBy).annotate({ "default": "createdAt" })) })

export type CouponsGetCouponCollections200 = GetCouponCollection

export const CouponsGetCouponCollections200 = GetCouponCollection

export type CouponsCreateCouponCollectionRequestJson = { readonly "defaultCoupon": string, readonly "expirationDate"?: string, readonly "name": string, readonly "remainingCouponsAlert"?: number, readonly "remainingDaysAlert"?: number }

export const CouponsCreateCouponCollectionRequestJson = Schema.Struct({ "defaultCoupon": Schema.String, "expirationDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "name": Schema.String, "remainingCouponsAlert": Schema.optionalKey(Schema.Int), "remainingDaysAlert": Schema.optionalKey(Schema.Int) })

export type CouponsCreateCouponCollection201 = Coupons_createCouponCollection_Response_201

export const CouponsCreateCouponCollection201 = Coupons_createCouponCollection_Response_201

export type CouponsGetCouponCollectionPathParams = { readonly "id": string }

export const CouponsGetCouponCollectionPathParams = Schema.Struct({ "id": Schema.String.annotate({ "format": "uuidv4" }) })

export type CouponsGetCouponCollection200 = GetCouponCollection

export const CouponsGetCouponCollection200 = GetCouponCollection

export type CouponsUpdateCouponCollectionPathParams = { readonly "id": string }

export const CouponsUpdateCouponCollectionPathParams = Schema.Struct({ "id": Schema.String.annotate({ "format": "uuidv4" }) })

export type CouponsUpdateCouponCollectionRequestJson = { readonly "defaultCoupon"?: string, readonly "expirationDate"?: string, readonly "remainingCouponsAlert"?: number, readonly "remainingDaysAlert"?: number }

export const CouponsUpdateCouponCollectionRequestJson = Schema.Struct({ "defaultCoupon": Schema.optionalKey(Schema.String), "expirationDate": Schema.optionalKey(Schema.String.annotate({ "format": "date-time" })), "remainingCouponsAlert": Schema.optionalKey(Schema.Int), "remainingDaysAlert": Schema.optionalKey(Schema.Int) })

export type CouponsUpdateCouponCollection200 = Coupons_updateCouponCollection_Response_200

export const CouponsUpdateCouponCollection200 = Coupons_updateCouponCollection_Response_200

export type CouponsCreateCouponsRequestJson = { readonly "collectionId": string, readonly "coupons": globalThis.ReadonlyArray<string> }

export const CouponsCreateCouponsRequestJson = Schema.Struct({ "collectionId": Schema.String.annotate({ "format": "uuidv4" }), "coupons": Schema.Array(Schema.String) })

export type CouponsCreateCoupons204 = { readonly [x: string]: Schema.Json }

export const CouponsCreateCoupons204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export type PaymentsCreatePaymentRequestRequestJson = { readonly "cart": Cart, readonly "configuration"?: Configuration, readonly "contactId": number, readonly "description"?: string, readonly "notification"?: Notification, readonly "reference": string }

export const PaymentsCreatePaymentRequestRequestJson = Schema.Struct({ "cart": Cart, "configuration": Schema.optionalKey(Configuration), "contactId": Schema.Number.annotate({ "format": "int64" }).check(Schema.isInt().annotate({ "expected": "an integer" })), "description": Schema.optionalKey(Schema.String), "notification": Schema.optionalKey(Notification), "reference": Schema.String })

export type PaymentsCreatePaymentRequest201 = Payments_createPaymentRequest_Response_201

export const PaymentsCreatePaymentRequest201 = Payments_createPaymentRequest_Response_201

export type PaymentsGetPaymentRequestPathParams = { readonly "id": string }

export const PaymentsGetPaymentRequestPathParams = Schema.Struct({ "id": Schema.String })

export type PaymentsGetPaymentRequest200 = Payments_getPaymentRequest_Response_200

export const PaymentsGetPaymentRequest200 = Payments_getPaymentRequest_Response_200

export type PaymentsDeletePaymentRequestPathParams = { readonly "id": string }

export const PaymentsDeletePaymentRequestPathParams = Schema.Struct({ "id": Schema.String.annotate({ "format": "uuid" }) })

export type PaymentsDeletePaymentRequest204 = { readonly [x: string]: Schema.Json }

export const PaymentsDeletePaymentRequest204 = Schema.Record(Schema.String, Schema.Json.annotate({ "expected": "JSON value" }))

export const ApiKeySecurity = HttpApiSecurity.apiKey({ key: "api-key", in: "header" }).pipe(HttpApiSecurity.annotate(OpenApi.Description, "The API key should be passed in the request headers as `api-key` for authentication."))

export const Oauth2Security = HttpApiSecurity.bearer.pipe(HttpApiSecurity.annotate(OpenApi.Description, "OAuth 2.0 client_credentials (machine-to-machine) grant. Exchange your app's client_id/client_secret for a short-lived Bearer token."))

class EcommerceGroup extends HttpApiGroup.make("ecommerce")
  .add(HttpApiEndpoint.post("createOrder", "/orders/status", { payload: EcommerceCreateOrderRequestJson, success: EcommerceCreateOrder204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "ecommerce.createOrder")
      .annotate(OpenApi.Summary, "Managing the status of the order"), 
    HttpApiEndpoint.post("createBatchOrder", "/orders/status/batch", { payload: EcommerceCreateBatchOrderRequestJson, success: EcommerceCreateBatchOrder202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "ecommerce.createBatchOrder")
      .annotate(OpenApi.Summary, "Create orders in batch"), 
    HttpApiEndpoint.get("getOrders", "/orders", { query: EcommerceGetOrdersQuery, success: EcommerceGetOrders200 })
      .annotate(OpenApi.Identifier, "ecommerce.getOrders")
      .annotate(OpenApi.Summary, "Get order details"), 
    HttpApiEndpoint.get("getProducts", "/products", { query: EcommerceGetProductsQuery, success: EcommerceGetProducts200 })
      .annotate(OpenApi.Identifier, "ecommerce.getProducts")
      .annotate(OpenApi.Summary, "Return all your products"), 
    HttpApiEndpoint.post("createUpdateProduct", "/products", { payload: EcommerceCreateUpdateProductRequestJson, success: EcommerceCreateUpdateProduct201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "ecommerce.createUpdateProduct")
      .annotate(OpenApi.Summary, "Create/Update a product"), 
    HttpApiEndpoint.get("getProductInfo", "/products/:id", { params: EcommerceGetProductInfoPathParams, success: EcommerceGetProductInfo200 })
      .annotate(OpenApi.Identifier, "ecommerce.getProductInfo")
      .annotate(OpenApi.Summary, "Get a product's details"), 
    HttpApiEndpoint.post("createUpdateBatchProducts", "/products/batch", { payload: EcommerceCreateUpdateBatchProductsRequestJson, success: EcommerceCreateUpdateBatchProducts201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "ecommerce.createUpdateBatchProducts")
      .annotate(OpenApi.Summary, "Create products in batch"), 
    HttpApiEndpoint.post("createProductAlert", "/products/:id/alerts/:type", { params: EcommerceCreateProductAlertPathParams, payload: EcommerceCreateProductAlertRequestJson, success: EcommerceCreateProductAlert204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "ecommerce.createProductAlert")
      .annotate(OpenApi.Summary, "Create a product alert for a contact"), 
    HttpApiEndpoint.delete("deleteProductAlert", "/products/:id/alerts/:type", { params: EcommerceDeleteProductAlertPathParams, query: EcommerceDeleteProductAlertQuery, success: EcommerceDeleteProductAlert204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "ecommerce.deleteProductAlert")
      .annotate(OpenApi.Summary, "Delete a product alert for a contact"), 
    HttpApiEndpoint.delete("deleteProductAlerts", "/products/:id/alerts", { params: EcommerceDeleteProductAlertsPathParams, success: EcommerceDeleteProductAlerts204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "ecommerce.deleteProductAlerts")
      .annotate(OpenApi.Summary, "Delete all the alerts of a product"), 
    HttpApiEndpoint.get("getCategories", "/categories", { query: EcommerceGetCategoriesQuery, success: EcommerceGetCategories200 })
      .annotate(OpenApi.Identifier, "ecommerce.getCategories")
      .annotate(OpenApi.Summary, "Return all your categories"), 
    HttpApiEndpoint.post("createUpdateCategory", "/categories", { payload: EcommerceCreateUpdateCategoryRequestJson, success: EcommerceCreateUpdateCategory201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "ecommerce.createUpdateCategory")
      .annotate(OpenApi.Summary, "Create/Update a category"), 
    HttpApiEndpoint.get("getCategoryInfo", "/categories/:id", { params: EcommerceGetCategoryInfoPathParams, success: EcommerceGetCategoryInfo200 })
      .annotate(OpenApi.Identifier, "ecommerce.getCategoryInfo")
      .annotate(OpenApi.Summary, "Get a category details"), 
    HttpApiEndpoint.post("createUpdateBatchCategory", "/categories/batch", { payload: EcommerceCreateUpdateBatchCategoryRequestJson, success: EcommerceCreateUpdateBatchCategory201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "ecommerce.createUpdateBatchCategory")
      .annotate(OpenApi.Summary, "Create categories in batch"), 
    HttpApiEndpoint.get("getWishlists", "/wishlists", { query: EcommerceGetWishlistsQuery, success: EcommerceGetWishlists200 })
      .annotate(OpenApi.Identifier, "ecommerce.getWishlists")
      .annotate(OpenApi.Summary, "Return the wishlists of a contact"), 
    HttpApiEndpoint.put("createUpdateWishlist", "/wishlists/:id", { params: EcommerceCreateUpdateWishlistPathParams, payload: EcommerceCreateUpdateWishlistRequestJson, success: EcommerceCreateUpdateWishlist202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "ecommerce.createUpdateWishlist")
      .annotate(OpenApi.Summary, "Create or replace a wishlist"), 
    HttpApiEndpoint.delete("deleteWishlist", "/wishlists/:id", { params: EcommerceDeleteWishlistPathParams, query: EcommerceDeleteWishlistQuery, success: EcommerceDeleteWishlist202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "ecommerce.deleteWishlist")
      .annotate(OpenApi.Summary, "Delete a wishlist"), 
    HttpApiEndpoint.post("createUpdateBatchWishlist", "/wishlists/batch", { payload: EcommerceCreateUpdateBatchWishlistRequestJson, success: EcommerceCreateUpdateBatchWishlist202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "ecommerce.createUpdateBatchWishlist")
      .annotate(OpenApi.Summary, "Create or replace wishlists in batch"), 
    HttpApiEndpoint.post("addWishlistItem", "/wishlists/:id/items", { params: EcommerceAddWishlistItemPathParams, payload: EcommerceAddWishlistItemRequestJson, success: EcommerceAddWishlistItem202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "ecommerce.addWishlistItem")
      .annotate(OpenApi.Summary, "Add a product to a wishlist"), 
    HttpApiEndpoint.delete("removeWishlistItem", "/wishlists/:id/items/:productId", { params: EcommerceRemoveWishlistItemPathParams, query: EcommerceRemoveWishlistItemQuery, success: EcommerceRemoveWishlistItem202.pipe(HttpApiSchema.status(202)) })
      .annotate(OpenApi.Identifier, "ecommerce.removeWishlistItem")
      .annotate(OpenApi.Summary, "Remove a product from a wishlist"), 
    HttpApiEndpoint.get("getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow", "/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId", { params: EcommerceGetDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflowPathParams, success: EcommerceGetDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow200 })
      .annotate(OpenApi.Identifier, "ecommerce.getDetailedAttributionMetricsForASingleBrevoCampaignOrWorkflow")
      .annotate(OpenApi.Summary, "Get detailed attribution metrics for a single Brevo campaign or workflow"), 
    HttpApiEndpoint.get("getAttributedProductSalesForASingleBrevoCampaignOrWorkflow", "/ecommerce/attribution/products/:conversionSource/:conversionSourceId", { params: EcommerceGetAttributedProductSalesForASingleBrevoCampaignOrWorkflowPathParams, success: EcommerceGetAttributedProductSalesForASingleBrevoCampaignOrWorkflow200 })
      .annotate(OpenApi.Identifier, "ecommerce.getAttributedProductSalesForASingleBrevoCampaignOrWorkflow")
      .annotate(OpenApi.Summary, "Get attributed product sales for a single Brevo campaign or workflow"), 
    HttpApiEndpoint.get("getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows", "/ecommerce/attribution/metrics", { query: EcommerceGetAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflowsQuery, success: EcommerceGetAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows200 })
      .annotate(OpenApi.Identifier, "ecommerce.getAttributionMetricsForOneOrMoreBrevoCampaignsOrWorkflows")
      .annotate(OpenApi.Summary, "Get attribution metrics for one or more Brevo campaigns or workflows"), 
    HttpApiEndpoint.post("activateTheECommerceApp", "/ecommerce/activate", { success: EcommerceActivateTheECommerceApp200 })
      .annotate(OpenApi.Identifier, "ecommerce.activateTheECommerceApp")
      .annotate(OpenApi.Summary, "Activate the eCommerce app"), 
    HttpApiEndpoint.get("getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount", "/ecommerce/config/displayCurrency", { success: EcommerceGetTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount200 })
      .annotate(OpenApi.Identifier, "ecommerce.getTheIso4217CompliantDisplayCurrencyCodeForYourBrevoAccount")
      .annotate(OpenApi.Summary, "Get the ISO 4217 compliant display currency code for your Brevo account"), 
    HttpApiEndpoint.post("setConfigDisplayCurrency", "/ecommerce/config/displayCurrency", { payload: EcommerceSetConfigDisplayCurrencyRequestJson, success: EcommerceSetConfigDisplayCurrency200 })
      .annotate(OpenApi.Identifier, "ecommerce.setConfigDisplayCurrency")
      .annotate(OpenApi.Summary, "Set the ISO 4217 compliant display currency code for your Brevo account")) {}

class CouponsGroup extends HttpApiGroup.make("coupons")
  .add(HttpApiEndpoint.get("getCouponCollections", "/couponCollections", { query: CouponsGetCouponCollectionsQuery, success: CouponsGetCouponCollections200 })
      .annotate(OpenApi.Identifier, "coupons.getCouponCollections")
      .annotate(OpenApi.Summary, "Get all your coupon collections"), 
    HttpApiEndpoint.post("createCouponCollection", "/couponCollections", { payload: CouponsCreateCouponCollectionRequestJson, success: CouponsCreateCouponCollection201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "coupons.createCouponCollection")
      .annotate(OpenApi.Summary, "Create а coupon collection"), 
    HttpApiEndpoint.get("getCouponCollection", "/couponCollections/:id", { params: CouponsGetCouponCollectionPathParams, success: CouponsGetCouponCollection200 })
      .annotate(OpenApi.Identifier, "coupons.getCouponCollection")
      .annotate(OpenApi.Summary, "Get a coupon collection by id"), 
    HttpApiEndpoint.patch("updateCouponCollection", "/couponCollections/:id", { params: CouponsUpdateCouponCollectionPathParams, payload: CouponsUpdateCouponCollectionRequestJson, success: CouponsUpdateCouponCollection200 })
      .annotate(OpenApi.Identifier, "coupons.updateCouponCollection")
      .annotate(OpenApi.Summary, "Update a coupon collection by id"), 
    HttpApiEndpoint.post("createCoupons", "/coupons", { payload: CouponsCreateCouponsRequestJson, success: CouponsCreateCoupons204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "coupons.createCoupons")
      .annotate(OpenApi.Summary, "Create coupons for a coupon collection")) {}

class PaymentsGroup extends HttpApiGroup.make("payments")
  .add(HttpApiEndpoint.post("createPaymentRequest", "/payments/requests", { payload: PaymentsCreatePaymentRequestRequestJson, success: PaymentsCreatePaymentRequest201.pipe(HttpApiSchema.status(201)) })
      .annotate(OpenApi.Identifier, "payments.createPaymentRequest")
      .annotate(OpenApi.Summary, "Create a payment request"), 
    HttpApiEndpoint.get("getPaymentRequest", "/payments/requests/:id", { params: PaymentsGetPaymentRequestPathParams, success: PaymentsGetPaymentRequest200 })
      .annotate(OpenApi.Identifier, "payments.getPaymentRequest")
      .annotate(OpenApi.Summary, "Get payment request details"), 
    HttpApiEndpoint.delete("deletePaymentRequest", "/payments/requests/:id", { params: PaymentsDeletePaymentRequestPathParams, success: PaymentsDeletePaymentRequest204.pipe(HttpApiSchema.status(204)) })
      .annotate(OpenApi.Identifier, "payments.deletePaymentRequest")
      .annotate(OpenApi.Summary, "Delete a payment request.")) {}

export class Ecommerce extends HttpApi.make("Ecommerce")
  .annotate(OpenApi.Title, "Ecommerce")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Servers, [{"url":"https://api.brevo.com/v3","description":"https://api.brevo.com/v3"}])
  .add(EcommerceGroup, CouponsGroup, PaymentsGroup) {}
