"use client";

import {
  createContext,
  FunctionComponent,
  PropsWithChildren,
  useContext,
} from "react";
import useAuthentication from "@/hooks/useAuthentication";

export type AuthenticationContextValue = ReturnType<typeof useAuthentication>;

const AuthenticationContext = createContext<AuthenticationContextValue | null>(
  null
);

export const AuthenticationProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const authData = useAuthentication();
  return (
    <AuthenticationContext.Provider value={authData}>
      {children}
    </AuthenticationContext.Provider>
  );
};

AuthenticationProvider.displayName = "AuthenticationContext.Provider";

export const AuthenticationContextProvider = AuthenticationProvider;

export function useAuthenticationContext(): AuthenticationContextValue {
  const context = useContext(AuthenticationContext);
  if (!context) {
    throw new Error(
      "Authentication components cannot be rendered outside the AuthenticationProvider component."
    );
  }
  return context;
}

export default AuthenticationContext;
