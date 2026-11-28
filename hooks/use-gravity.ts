import { useMemo } from 'react';

import {
  useDeviceMotion,
} from '@/hooks/use-device-motion';
import type {
  SensorHookResult,
  UseDeviceSensorOptions,
} from '@/hooks/use-device-sensor';

/**
 * Gravity vector derived from DeviceMotion
 * (`accelerationIncludingGravity - acceleration`).
 * expo-sensors does not expose a standalone Gravity module.
 */
export type GravityMeasurement = {
  x: number;
  y: number;
  z: number;
  timestamp: number;
};

export function useGravity(
  options?: UseDeviceSensorOptions
): SensorHookResult<GravityMeasurement> {
  const motion = useDeviceMotion(options);

  const data = useMemo(() => {
    const aig = motion.data?.accelerationIncludingGravity;
    const acceleration = motion.data?.acceleration;
    if (!aig) {
      return null;
    }
    if (!acceleration) {
      return {
        x: aig.x,
        y: aig.y,
        z: aig.z,
        timestamp: aig.timestamp,
      };
    }
    return {
      x: aig.x - acceleration.x,
      y: aig.y - acceleration.y,
      z: aig.z - acceleration.z,
      timestamp: aig.timestamp,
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
