import {
  Client,
  cacheExchange,
  fetchExchange,
  type AnyVariables,
  type DocumentInput,
  type OperationResult,
} from "urql";
import { retryExchange, type RetryExchangeOptions } from "@urql/exchange-retry";
import { env } from "@/env";

const retryOptions: RetryExchangeOptions = {
  maxNumberAttempts: 2,
};

export function createBrowserUrqlClient(token?: string | null): Client {
  return new Client({
    url: env.NEXT_PUBLIC_API_URL,
    exchanges: [cacheExchange, retryExchange(retryOptions), fetchExchange],
    fetchOptions: (): RequestInit => {
      const headers: Record<string, string> = {};

      if (token) {
        headers.authorization = `JWT ${token}`;
      }

      return { headers };
    },
  });
}

export async function queryClientAPI<
  Data = Record<string, unknown>,
  Variables extends AnyVariables = AnyVariables,
>({
  query,
  variables,
  token,
  kind = "query",
}: {
  query: DocumentInput<Data, Variables>;
  variables: Variables;
  token?: string | null;
  kind?: "query" | "mutation";
}): Promise<OperationResult<Data, Variables>> {
  const client = createBrowserUrqlClient(token);
  const operation =
    kind === "mutation"
      ? client.mutation(query, variables)
      : client.query(query, variables);

  const result = await operation.toPromise();

  if (result.error) {
    console.warn(result.error.message);
  }

  return result;
}

export default createBrowserUrqlClient;
