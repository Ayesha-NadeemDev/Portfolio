import { QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey, meta, signal }) => {
        const url = Array.isArray(queryKey) ? queryKey[0] : queryKey;
        const res = await fetch(url as string, { signal });

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`HTTP ${res.status}: ${errorText}`);
        }

        return res.json();
      },
    },
  },
});

export { queryClient };