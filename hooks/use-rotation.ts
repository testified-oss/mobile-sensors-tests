import { useMemo } from 'react';

import { useDeviceMotion } from '@/hooks/use-device-motion';
import type {
  SensorHookResult,
  UseDeviceSensorOptions,
} from '@/hooks/use-device-sensor';

/**
 * Device orientation (alpha/beta/gamma) from DeviceMotion.rotation.
 * expo-sensors does not expose a standalone Rotation module.
 */
export type RotationMeasurement = {
  alpha: number;
  beta: number;
  gamma: number;
  timestamp: number;
};

export function useRotation(
  options?: UseDeviceSensorOptions
): SensorHookResult<RotationMeasurement> {
  const motion = useDeviceMotion(options);

  const data = useMemo(() => {
    const rotation = motion.data?.rotation;
    if (!rotation) {
      return null;
    }
    return {
      alpha: rotation.alpha,
      beta: rotation.beta,
      gamma: rotation.gamma,
      timestamp: rotation.timestamp,
    };
  }, [motion.data]);

  return {
    data,
    available: motion.available,
    error: motion.error,
    isActive: motion.isActive,
    start: motion.start,
    stop: motion.stop,
  };
}
