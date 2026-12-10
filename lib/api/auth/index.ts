import { graphql } from "@/gql";
import { queryClientAPI } from "@/lib/api/client/browser";

export interface AuthResponsePayload {
  jwt?: string;
  jwtExpiresAt?: number;
  refreshToken?: string;
  refreshTokenExpiresAt?: number;
  user?: {
    id?: string;
    email?: string;
    fullName?: string;
    status?: string;
    requestDeletion?: string[];
  };
  hasActivated?: boolean;
}

const AuthenticateMutation = graphql<
  { authenticate?: AuthResponsePayload },
  { email: string; password: string }
>(`
  mutation Authenticate($email: String!, $password: String!) {
    authenticate(email: $email, password: $password) {
      jwt
      jwtExpiresAt
      refreshToken
      refreshTokenExpiresAt
      user {
        id
        email
        fullName
        status
      }
    }
  }
`);

const RefreshTokenMutation = graphql<
  { refreshToken?: AuthResponsePayload },
  { refreshToken: string }
>(`
  mutation RefreshToken($refreshToken: String!) {
    refreshToken(refreshToken: $refreshToken) {
      jwt
      jwtExpiresAt
      refreshToken
      refreshTokenExpiresAt
    }
  }
`);

const ViewerQuery = graphql<
  {
    viewer?: {
      id?: string;
      email?: string;
      fullName?: string;
      status?: string;
      requestDeletion?: string[];
    };
  },
  Record<string, never>
>(`
  query Viewer {
    viewer {
      id
      email
      fullName
      status
    }
  }
`);

export async function authenticate({
  email,
  password,
  token,
}: {
  email: string;
  password: string;
  token?: string | null;
}) {
  const { data } = await queryClientAPI({
    query: AuthenticateMutation,
    variables: { email, password },
    token,
    kind: "mutation",
  });
  return data;
}

export async function refreshJWT({ refreshToken }: { refreshToken: string }) {
  const { data } = await queryClientAPI({
    query: RefreshTokenMutation,
    variables: { refreshToken },
    kind: "mutation",
  });
  return data;
}

export async function fetchUser(token: string) {
  const { data } = await queryClientAPI({
    query: ViewerQuery,
    variables: {},
    token,
    kind: "query",
  });
  return data;
}
