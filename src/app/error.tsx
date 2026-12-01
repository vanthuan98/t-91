"use client";

import { PageContainer } from "@/shared/components/page-container";
import { ErrorState } from "@/shared/components/error-state";
import { Button } from "@/shared/components/ui/button";
import { useEffect } from "react";

interface RootErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RootError({ error, reset }: RootErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageContainer>
      <ErrorState
        title="Something went wrong"
        description="We could not load this page. Please try again in a moment."
        action={<Button onClick={reset}>Try again</Button>}
      />
    </PageContainer>
  );
}
