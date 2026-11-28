import { DeviceMotion, type DeviceMotionMeasurement } from 'expo-sensors';

import {
  useDeviceSensor,
  type SensorHookResult,
  type UseDeviceSensorOptions,
} from '@/hooks/use-device-sensor';

export type { DeviceMotionMeasurement };

export function useDeviceMotion(
  options?: UseDeviceSensorOptions
): SensorHookResult<DeviceMotionMeasurement> {
  return useDeviceSensor(DeviceMotion, options);
}
