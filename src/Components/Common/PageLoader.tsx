import { Spinner } from "flowbite-react";

interface PageLoaderProps {
  label?: string;
  /** Use "inline" inside cards/sections, "page" for a whole page. */
  variant?: "page" | "inline";
}

export default function PageLoader({
  label = "Loading...",
  variant = "page",
}: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 text-gray-500 ${
        variant === "page" ? "min-h-[60vh]" : "py-8"
      }`}
    >
      <Spinner size={variant === "page" ? "xl" : "lg"} color="purple" />
      <span className="animate-pulse text-sm font-medium">{label}</span>
    </div>
  );
}
