import { GraphQLClient } from "graphql-request";
import { env } from "@/env";

export async function queryAPI<
  TData = Record<string, unknown>,
  TVariables extends Record<string, unknown> = Record<string, unknown>,
>(
  query: string,
  token?: string | null,
  previewToken?: string | null,
  variables: TVariables = {} as TVariables
): Promise<TData | undefined> {
  const API_URL = env.NEXT_PUBLIC_API_URL;

  const isPreview = Boolean(previewToken && previewToken !== "");
  const url = isPreview ? `${API_URL}?token=${previewToken}` : API_URL;
  const client = new GraphQLClient(url);
  const headers: Record<string, string> = !token
    ? {}
    : {
        authorization: `JWT ${token}`,
      };

  return client
    .request<TData>(query, variables, headers)
    .then((data) => data)
    .catch((error) => {
      console.warn("Error in lib/fetch.ts:");
      console.warn(error instanceof Error ? error.message : error);
      return error?.response?.data as TData | undefined;
    });
}

export default queryAPI;
