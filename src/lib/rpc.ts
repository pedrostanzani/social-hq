import type { AppType } from "@/server/app";
import { hc } from "hono/client";

type NextFetchRequestConfig = {
  revalidate?: number | false;
  tags?: string[];
};

type NextRequestInit = RequestInit & { next?: NextFetchRequestConfig };

const noStoreFetch: typeof fetch = (input, init) => {
  const mergedInit: NextRequestInit = {
    ...(init ?? {}),
    cache: "no-store",
    next: { ...(init as NextRequestInit | undefined)?.next, revalidate: 0 },
  };
  return fetch(input, mergedInit);
};

export const client = hc<AppType>(process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3000", {
  fetch: noStoreFetch,
});
