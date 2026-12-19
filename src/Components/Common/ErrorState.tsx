import { Button } from "flowbite-react";
import { HiExclamationCircle } from "react-icons/hi";
import { getErrorMessage } from "./errorMessage";

interface ErrorStateProps {
  title?: string;
  error?: unknown;
  onRetry?: () => void;
  retrying?: boolean;
  variant?: "page" | "inline";
}

export default function ErrorState({
  title = "Failed to load data",
  error,
  onRetry,
  retrying = false,
  variant = "page",
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-center justify-center gap-3 text-center ${
        variant === "page" ? "min-h-[60vh] px-4" : "py-8"
      }`}
    >
      <HiExclamationCircle className="h-12 w-12 text-red-500" />
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
        {title}
      </h2>
      <p className="max-w-md text-sm text-gray-500">{getErrorMessage(error)}</p>
      {onRetry && (
        <Button
          size="sm"
          color="purple"
          pill
          onClick={onRetry}
          disabled={retrying}
        >
          {retrying ? "Retrying..." : "Try again"}
        </Button>
      )}
    </div>
  );
}
