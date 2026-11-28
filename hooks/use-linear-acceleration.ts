import { useMemo } from 'react';

import { useDeviceMotion } from '@/hooks/use-device-motion';
import type {
  SensorHookResult,
  UseDeviceSensorOptions,
} from '@/hooks/use-device-sensor';

/**
 * Linear acceleration (user acceleration, excluding gravity) from DeviceMotion.
 * expo-sensors does not expose a standalone LinearAcceleration module.
 */
export type LinearAccelerationMeasurement = {
  x: number;
  y: number;
  z: number;
  timestamp: number;
};

export function useLinearAcceleration(
  options?: UseDeviceSensorOptions
): SensorHookResult<LinearAccelerationMeasurement> {
  const motion = useDeviceMotion(options);

  const data = useMemo(() => {
    const acceleration = motion.data?.acceleration;
    if (!acceleration) {
      return null;
    }
    return {
      x: acceleration.x,
      y: acceleration.y,
      z: acceleration.z,
      timestamp: acceleration.timestamp,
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
