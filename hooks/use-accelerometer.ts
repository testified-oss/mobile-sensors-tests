import { Accelerometer, type AccelerometerMeasurement } from 'expo-sensors';

import {
  useDeviceSensor,
  type SensorHookResult,
  type UseDeviceSensorOptions,
} from '@/hooks/use-device-sensor';

export type { AccelerometerMeasurement };

export function useAccelerometer(
  options?: UseDeviceSensorOptions
): SensorHookResult<AccelerometerMeasurement> {
  return useDeviceSensor(Accelerometer, options);
}
