"use client";

import { ErrorState } from "@/components/states/error-state";
import { PageContainer } from "@/components/layout/page-container";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PageContainer>
      <ErrorState title="Company page failed to load" description="Try the request again. If live data is unavailable, the fallback data layer should recover on retry." onRetry={reset} />
    </PageContainer>
  );
}
