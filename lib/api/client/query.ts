"server-only";

import { createClient, fetchExchange, cacheExchange } from "@urql/core";
import { registerUrql } from "@urql/next/rsc";
import { retryExchange, type RetryExchangeOptions } from "@urql/exchange-retry";
import type { AnyVariables, DocumentInput, OperationResult } from "@urql/core";
import merge from "lodash/merge";
import { env } from "@/env";
import previewSession from "@/lib/sessions/preview";

const options: RetryExchangeOptions = {
  maxNumberAttempts: 3,
};

const API_URL = env.NEXT_PUBLIC_API_URL;

const queryAPI = async <Query, Variables extends AnyVariables = AnyVariables>({
  query,
  variables,
  fetchOptions: inputFetchOptions,
  previewToken,
}: {
  query: DocumentInput<Query, Variables>;
  variables: Variables;
  fetchOptions?: RequestInit;
  previewToken?: string;
}): Promise<OperationResult<Query, Variables>> => {
  const token = previewToken || (await previewSession().token());
  const defaultFetchOptions: RequestInit = {
    cache: "force-cache",
    next: {
      revalidate: token ? 0 : undefined,
    },
  };
  const fetchOptions = merge({}, defaultFetchOptions, inputFetchOptions);

  if (inputFetchOptions?.next?.revalidate) {
    delete fetchOptions.cache;
  }

  const params = new URLSearchParams({});

  if (token) {
    params.append("token", token);
  }

  const queryString = params.toString();
  const url = queryString ? `${API_URL}?${queryString}` : API_URL;

  const makeClient = () => {
    return createClient({
      suspense: true,
      url,
      exchanges: [cacheExchange, fetchExchange, retryExchange(options)],
      fetchOptions,
    });
  };

  const { getClient } = registerUrql(makeClient);

  return await getClient()
    .query(query, variables)
    .toPromise()
    .then((result) => {
      if (result.error) {
        console.warn(result.error.message);
        if (result.error.networkError) {
          console.info(result.error);
        } else {
          console.info("GraphQL error occurred in urql queryAPI:");
          console.info(result.error);
        }
      }

      return result;
    });
};

export default queryAPI;
