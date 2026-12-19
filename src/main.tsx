import { initThemeMode } from "flowbite-react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { PostHogProvider } from "posthog-js/react";
import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { toast } from "react-toastify";
import ErrorBoundary from "./Components/Common/ErrorBoundary";
import { getErrorMessage } from "./Components/Common/errorMessage";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Fail fast so pages show an error state instead of spinning for long.
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
  mutationCache: new MutationCache({
    // Fallback for mutations that don't handle their own errors.
    onError: (error, _vars, _ctx, mutation) => {
      if (!mutation.options.onError) toast.error(getErrorMessage(error));
    },
  }),
});

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <PostHogProvider
          apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_KEY}
          options={{
            api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
            defaults: "2025-05-24",
            capture_exceptions: true,

            debug: import.meta.env.MODE === "development",
          }}
        >
          <ErrorBoundary>
            <App />
          </ErrorBoundary>
        </PostHogProvider>
      </QueryClientProvider>
    </StrictMode>
  </BrowserRouter>,
);
initThemeMode();
