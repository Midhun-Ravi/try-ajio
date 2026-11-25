import { useEffect, useRef } from 'react';
import { FAILURE_MS, GENERATION_MS } from '../lib/constants';
import type { TryOnStatus } from '../types/models';

interface UseSimulatedGenerationOptions {
  status: TryOnStatus;
  attempt: number;
  simulateFailureNextRun: boolean;
  onSuccess: () => void;
  onFailure: () => void;
}

export function useSimulatedGeneration({
  status,
  attempt,
  simulateFailureNextRun,
  onSuccess,
  onFailure,
}: UseSimulatedGenerationOptions) {
  const onSuccessRef = useRef(onSuccess);
  const onFailureRef = useRef(onFailure);
  const simulateFailureRef = useRef(simulateFailureNextRun);

  onSuccessRef.current = onSuccess;
  onFailureRef.current = onFailure;
  simulateFailureRef.current = simulateFailureNextRun;

  useEffect(() => {
    if (status !== 'processing') {
      return;
    }

    let cancelled = false;
    const shouldFail = simulateFailureRef.current;
    const delayMs = shouldFail ? FAILURE_MS : GENERATION_MS;

    const timerId = window.setTimeout(() => {
      if (cancelled) {
        return;
      }
      if (shouldFail) {
        onFailureRef.current();
      } else {
        onSuccessRef.current();
      }
    }, delayMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [status, attempt]);
}
