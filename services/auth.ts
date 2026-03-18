import { AuthSession } from "@/lib/types";
import { createApiClient, unwrapItem } from "@/services/api";

type AuthPayload = {
  email: string;
  name?: string;
  password: string;
};

type RawAuthResponse = {
  accessToken?: string;
  token?: string;
  user?: {
    email?: string;
    id?: string | number;
    name?: string;
  };
};

function normaliseAuthResponse(payload: RawAuthResponse | null): AuthSession {
  const user = payload?.user;

  return {
    token: payload?.accessToken ?? payload?.token ?? "",
    user: {
      email: user?.email ?? "",
      id: String(user?.id ?? ""),
      name: user?.name ?? "BarberGo User",
    },
  };
}

export async function login(payload: AuthPayload) {
  const response = await createApiClient().post("/auth/login", payload);
  return normaliseAuthResponse(unwrapItem<RawAuthResponse>(response.data));
}

export async function register(payload: AuthPayload) {
  const response = await createApiClient().post("/auth/register", payload);
  return normaliseAuthResponse(unwrapItem<RawAuthResponse>(response.data));
}
