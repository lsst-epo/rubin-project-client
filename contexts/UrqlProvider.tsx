"use client";

import { FunctionComponent, PropsWithChildren, useMemo } from "react";
import { Provider } from "urql";
import { createBrowserUrqlClient } from "@/lib/api/client/browser";

interface UrqlProviderProps {
  token?: string | null;
}

export const UrqlProvider: FunctionComponent<
  PropsWithChildren<UrqlProviderProps>
> = ({ token, children }) => {
  const client = useMemo(() => createBrowserUrqlClient(token), [token]);
  return <Provider value={client}>{children}</Provider>;
};

UrqlProvider.displayName = "Urql.Provider";

export default UrqlProvider;
