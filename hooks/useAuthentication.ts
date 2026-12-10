"use client";

import { useState, useEffect, useCallback } from "react";
import { jwtDecode } from "jwt-decode";
import { authenticate, refreshJWT, fetchUser } from "@/lib/api/auth";

const SESSION_STORAGE_KEYS = [
  "jwt",
  "jwtExpiresAt",
  "refreshToken",
  "refreshTokenExpiresAt",
  "status",
  "pendingDeletion",
  "hasActivated",
] as const;

export interface AuthenticatedUser {
  email?: string;
  fullName?: string;
  group?: string | null;
}

interface JwtClaims {
  email?: string;
  groups?: string[];
  fullName?: string;
}

function getTokenFromStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  return window.sessionStorage.getItem(key);
}

function getTokensFromStorage(): Record<string, string | null> {
  const tokens: Record<string, string | null> = {};
  if (typeof window === "undefined") return tokens;
  SESSION_STORAGE_KEYS.forEach((key) => {
    tokens[key] = window.sessionStorage.getItem(key);
  });
  return tokens;
}

function storeTokens(
  tokens: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === "undefined") return;
  Object.entries(tokens).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      window.sessionStorage.setItem(key, String(value));
    }
  });
}

function unstoreTokens() {
  if (typeof window === "undefined") return;
  SESSION_STORAGE_KEYS.forEach((key) => window.sessionStorage.removeItem(key));
}

function hasPendingDeletion(userData?: {
  requestDeletion?: string[];
}): boolean {
  return userData?.requestDeletion?.[0] === "requested";
}

function decodeUserFromJwt(
  jwt: string | null = getTokenFromStorage("jwt")
): AuthenticatedUser | null {
  if (!jwt) return null;
  try {
    const { email, groups, fullName } = jwtDecode<JwtClaims>(jwt);
    const group = groups?.length ? groups[0].toLowerCase() : null;
    return {
      email,
      fullName,
      group,
    };
  } catch {
    return null;
  }
}

export default function useAuthentication() {
  const [token, setToken] = useState<string | null>(() =>
    getTokenFromStorage("jwt")
  );
  const [user, setUser] = useState<AuthenticatedUser | null>(() =>
    decodeUserFromJwt()
  );
  const [status, setStatus] = useState<string | null>(() =>
    getTokenFromStorage("status")
  );
  const [pendingDeletion, setPendingDeletion] = useState<boolean>(
    () => getTokenFromStorage("pendingDeletion") === "true"
  );
  const [pendingGroup, setPendingGroup] = useState<string>(
    () => getTokenFromStorage("pendingGroup") || "educators"
  );
  const [hasActivated, setHasActivated] = useState<boolean>(
    () => getTokenFromStorage("hasActivated") === "true"
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const clearState = useCallback(() => {
    setToken(null);
    setUser(null);
    setStatus(null);
    setPendingDeletion(false);
    setPendingGroup("educators");
    setHasActivated(false);
    setLoading(false);
    setError(false);
    unstoreTokens();
  }, []);

  const handleSuccess = useCallback(
    (authData?: {
      jwt?: string;
      jwtExpiresAt?: number;
      refreshToken?: string;
      refreshTokenExpiresAt?: number;
      user?: { status?: string; requestDeletion?: string[] };
      hasActivated?: boolean;
    }) => {
      setLoading(false);
      setError(false);

      if (!authData) return null;

      const {
        jwt,
        jwtExpiresAt,
        refreshToken,
        refreshTokenExpiresAt,
        user: nextUser,
        hasActivated: nextHasActivated,
      } = authData;

      if (jwt) {
        setToken(jwt);
        setStatus(nextUser?.status || null);
        setPendingDeletion(hasPendingDeletion(nextUser));
        setUser(decodeUserFromJwt(jwt));
        storeTokens({
          jwt,
          jwtExpiresAt,
          refreshToken,
          refreshTokenExpiresAt,
          status: nextUser?.status,
          pendingDeletion: hasPendingDeletion(nextUser),
        });
      }

      if (nextHasActivated) {
        setHasActivated(true);
        storeTokens({
          hasActivated: nextHasActivated,
        });
      }

      return authData;
    },
    []
  );

  const handleError = useCallback((data: unknown) => {
    setError(true);
    setLoading(false);
    return data;
  }, []);

  const maybeRefreshToken = useCallback(async () => {
    if (typeof window === "undefined") return null;

    const { jwt, jwtExpiresAt, refreshToken, refreshTokenExpiresAt } =
      getTokensFromStorage();

    if (!jwt || !jwtExpiresAt || !refreshToken || !refreshTokenExpiresAt) {
      return null;
    }

    if (Date.now() > Number(refreshTokenExpiresAt)) {
      clearState();
      return null;
    }

    if (Date.now() < Number(jwtExpiresAt)) {
      setToken(jwt);
      setUser(decodeUserFromJwt(jwt));
      return { jwt, jwtExpiresAt, refreshToken, refreshTokenExpiresAt };
    }

    const data = await refreshJWT({ refreshToken });

    return data?.refreshToken
      ? handleSuccess(data.refreshToken)
      : handleError(data);
  }, [clearState, handleError, handleSuccess]);

  useEffect(() => {
    void maybeRefreshToken();
  }, [maybeRefreshToken]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedGroup = window.sessionStorage.getItem("pendingGroup");
    if (storedGroup !== pendingGroup) {
      window.sessionStorage.setItem("pendingGroup", pendingGroup);
    }
  }, [pendingGroup]);

  async function signIn({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) {
    setLoading(true);
    setError(false);

    const data = await authenticate({ email, password, token });

    if (!data?.authenticate) return handleError(data);

    return handleSuccess(data.authenticate);
  }

  function signOut() {
    clearState();
  }

  async function fetchUserData() {
    const freshTokenData = await maybeRefreshToken();
    const activeJwt =
      freshTokenData &&
      typeof freshTokenData === "object" &&
      "jwt" in freshTokenData &&
      typeof freshTokenData.jwt === "string"
        ? freshTokenData.jwt
        : null;

    if (!activeJwt) {
      return { error: true, errorType: "session_expired" };
    }

    const data = await fetchUser(activeJwt);

    if (!data?.viewer) return { error: true, errorType: "generic", data };

    setStatus(data.viewer.status || null);
    setPendingDeletion(hasPendingDeletion(data.viewer));
    storeTokens({
      status: data.viewer.status,
      pendingDeletion: hasPendingDeletion(data.viewer),
    });

    return data;
  }

  return {
    isAuthenticated: Boolean(token),
    token,
    user,
    status,
    pendingDeletion,
    pendingGroup,
    hasActivated,
    loading,
    error,
    setPendingGroup,
    maybeRefreshToken,
    signIn,
    signOut,
    fetchUserData,
  };
}
