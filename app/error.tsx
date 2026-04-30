"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Database, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  const isDatabaseError =
    error.message?.includes("DATABASE_URL") ||
    error.message?.includes("PrismaClient") ||
    error.message?.includes("database") ||
    error.message?.includes("connection");

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="relative max-w-md w-full">
        {/* Background glow */}
        <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-red-500/20 via-fox-primary/10 to-fox-accent/20 blur-2xl opacity-60" />

        <div className="relative rounded-2xl border border-fox-border bg-fox-card/80 backdrop-blur-xl p-8 text-center">
          {/* Icon */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 border border-red-500/30">
            {isDatabaseError ? (
              <Database className="h-8 w-8 text-red-400" />
            ) : (
              <AlertTriangle className="h-8 w-8 text-red-400" />
            )}
          </div>

          {/* Title */}
          <h1 className="font-display text-2xl font-bold mb-2 text-fox-text">
            {isDatabaseError ? "Database Connection Error" : "Something Went Wrong"}
          </h1>

          {/* Description */}
          <p className="text-fox-muted text-sm mb-6 leading-relaxed">
            {isDatabaseError
              ? "We couldn't connect to the database. This might be a configuration issue."
              : "An unexpected error occurred. Please try again or contact support if the problem persists."}
          </p>

          {/* Error details (collapsed) */}
          <details className="mb-6 text-left">
            <summary className="cursor-pointer text-xs text-fox-muted hover:text-fox-primary transition-colors">
              Show error details
            </summary>
            <div className="mt-3 rounded-xl bg-fox-surface/60 border border-fox-border p-4 overflow-x-auto">
              <code className="text-xs text-red-400 font-mono break-all whitespace-pre-wrap">
                {error.message || "Unknown error"}
              </code>
              {error.digest && (
                <p className="mt-2 text-xs text-fox-muted">
                  Error ID: <span className="font-mono">{error.digest}</span>
                </p>
              )}
            </div>
          </details>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => reset()}
              className="btn-primary w-full sm:w-auto"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>
            <Link href="/" className="btn-ghost w-full sm:w-auto">
              <ArrowLeft className="h-4 w-4" />
              Go Home
            </Link>
          </div>

          {/* Help text */}
          {isDatabaseError && (
            <div className="mt-6 rounded-xl bg-fox-primary/5 border border-fox-primary/20 p-4">
              <p className="text-xs text-fox-muted leading-relaxed">
                <span className="font-semibold text-fox-primary">Tip:</span> Make sure the{" "}
                <code className="font-mono text-fox-primary">DATABASE_URL</code> environment
                variable is set correctly in your project settings.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
