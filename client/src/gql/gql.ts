/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query GetAsset($id: ID!) {\n    asset(id: $id) {\n      id\n      name\n      type\n      state\n      operatingHours\n      utilization\n      serialNumber\n      location {\n        lat\n        lng\n      }\n      site {\n        name\n        city\n      }\n    }\n  }\n": typeof types.GetAssetDocument,
    "\n  mutation MarkServiced($id: ID!) {\n    markServiced(id: $id) {\n      id\n      state\n    }\n  }\n": typeof types.MarkServicedDocument,
    "\n  query GetAssets($state: AssetState, $type: AssetType) {\n    assets(state: $state, type: $type) {\n      id\n      name\n      type\n      state\n      utilization\n      site {\n        name\n      }\n    }\n  }\n": typeof types.GetAssetsDocument,
};
const documents: Documents = {
    "\n  query GetAsset($id: ID!) {\n    asset(id: $id) {\n      id\n      name\n      type\n      state\n      operatingHours\n      utilization\n      serialNumber\n      location {\n        lat\n        lng\n      }\n      site {\n        name\n        city\n      }\n    }\n  }\n": types.GetAssetDocument,
    "\n  mutation MarkServiced($id: ID!) {\n    markServiced(id: $id) {\n      id\n      state\n    }\n  }\n": types.MarkServicedDocument,
    "\n  query GetAssets($state: AssetState, $type: AssetType) {\n    assets(state: $state, type: $type) {\n      id\n      name\n      type\n      state\n      utilization\n      site {\n        name\n      }\n    }\n  }\n": types.GetAssetsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAsset($id: ID!) {\n    asset(id: $id) {\n      id\n      name\n      type\n      state\n      operatingHours\n      utilization\n      serialNumber\n      location {\n        lat\n        lng\n      }\n      site {\n        name\n        city\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAsset($id: ID!) {\n    asset(id: $id) {\n      id\n      name\n      type\n      state\n      operatingHours\n      utilization\n      serialNumber\n      location {\n        lat\n        lng\n      }\n      site {\n        name\n        city\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation MarkServiced($id: ID!) {\n    markServiced(id: $id) {\n      id\n      state\n    }\n  }\n"): (typeof documents)["\n  mutation MarkServiced($id: ID!) {\n    markServiced(id: $id) {\n      id\n      state\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAssets($state: AssetState, $type: AssetType) {\n    assets(state: $state, type: $type) {\n      id\n      name\n      type\n      state\n      utilization\n      site {\n        name\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAssets($state: AssetState, $type: AssetType) {\n    assets(state: $state, type: $type) {\n      id\n      name\n      type\n      state\n      utilization\n      site {\n        name\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;