import { useCallback, useEffect, useRef, useState } from 'react';

type Subscription = { remove: () => void };

export type DeviceSensorLike<T> = {
  isAvailableAsync: () => Promise<boolean>;
  setUpdateInterval: (intervalMs: number) => void;
  addListener: (listener: (data: T) => void) => Subscription;
};

export type UseDeviceSensorOptions = {
  /** Update interval in milliseconds. Defaults to 100ms (10 Hz). */
  updateIntervalMs?: number;
  /**
   * Initial listening state. Defaults to false so dashboards opt in via start().
   * Use start()/stop() to change listening after mount.
   */
  enabled?: boolean;
};

export type SensorHookResult<T> = {
  data: T | null;
  available: boolean | null;
  error: Error | null;
  isActive: boolean;
  start: () => void;
  stop: () => void;
};

/**
 * Shared subscription lifecycle for expo-sensors DeviceSensor modules.
 * Prefer the per-sensor wrappers (useAccelerometer, etc.) over calling this directly.
 */
export function useDeviceSensor<T>(
  sensor: DeviceSensorLike<T>,
  options: UseDeviceSensorOptions = {}
): SensorHookResult<T> {
  const { updateIntervalMs = 100, enabled: initiallyEnabled = false } = options;

  const [data, setData] = useState<T | null>(null);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [enabled, setEnabled] = useState(initiallyEnabled);
  const [isActive, setIsActive] = useState(false);

  const sensorRef = useRef(sensor);
  sensorRef.current = sensor;

  useEffect(() => {
    let cancelled = false;
    let subscription: Subscription | null = null;

    async function subscribe() {
      try {
        const isAvailable = await sensorRef.current.isAvailableAsync();
        if (cancelled) {
          return;
        }

        setAvailable(isAvailable);

        if (!isAvailable || !enabled) {
          setIsActive(false);
          return;
        }

        sensorRef.current.setUpdateInterval(updateIntervalMs);
        subscription = sensorRef.current.addListener((measurement) => {
          setData(measurement);
          setError(null);
        });
        setIsActive(true);
        setError(null);
      } catch (err) {
        if (cancelled) {
          return;
        }
        setAvailable(false);
        setIsActive(false);
        setError(err instanceof Error ? err : new Error(String(err)));
      }
    }

    void subscribe();

    return () => {
      cancelled = true;
      subscription?.remove();
      setIsActive(false);
    };
  }, [enabled, updateIntervalMs]);

  const start = useCallback(() => {
    setEnabled(true);
  }, []);

  const stop = useCallback(() => {
    setEnabled(false);
    setIsActive(false);
  }, []);

  return { data, available, error, isActive, start, stop };
}
