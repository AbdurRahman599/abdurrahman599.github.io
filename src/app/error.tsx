"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="flex min-h-[60vh] flex-col justify-center py-24">
      <p className="font-mono text-sm text-accent">Something went wrong</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg">This page failed to render.</h1>
      <p className="mt-4 max-w-xl text-muted">Try again, or go back to the home page.</p>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center rounded-lg bg-btn px-4 text-sm font-medium text-white hover:bg-btn-hover"
        >
          Try again
        </button>
        <Link href="/" className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 text-sm font-medium text-fg">
          Home
        </Link>
      </div>
    </Container>
  );
}
