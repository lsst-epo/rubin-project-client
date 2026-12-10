import type { TypedDocumentNode } from "@graphql-typed-document-node/core";
import { parse } from "graphql";

export function graphql<
  Result = Record<string, unknown>,
  Variables = Record<string, unknown>,
>(source: string): TypedDocumentNode<Result, Variables> {
  return parse(source) as unknown as TypedDocumentNode<Result, Variables>;
}
