import { getServerAuthUser } from "./server-auth";

interface ServerFetchOptions {
  requireUserId?: boolean;
  requireEmail?: boolean;
}

export async function serverFetch<
  TResponse,
  TPayload extends Record<string, any> = any,
>(
  apiFunction: (payload: TPayload) => Promise<TResponse>,
  payload: TPayload,
  options: ServerFetchOptions = {},
): Promise<TResponse | null> {
  try {
    const { requireUserId = false, requireEmail = false } = options;
    let finalPayload = { ...payload };

    if (requireUserId || requireEmail) {
      const user = await getServerAuthUser();

      if (!user) {
        return null;
      }

      if (requireUserId) {
        finalPayload = { ...finalPayload, userId: user._id } as TPayload;
      }

      if (requireEmail) {
        finalPayload = { ...finalPayload, email: user.email } as TPayload;
      }
    }

    const data = await apiFunction(finalPayload);
    return data;
  } catch {
    return null;
  }
}
