import { Gyroscope, type GyroscopeMeasurement } from 'expo-sensors';

import {
  useDeviceSensor,
  type SensorHookResult,
  type UseDeviceSensorOptions,
} from '@/hooks/use-device-sensor';

export type { GyroscopeMeasurement };

export function useGyroscope(
  options?: UseDeviceSensorOptions
): SensorHookResult<GyroscopeMeasurement> {
  return useDeviceSensor(Gyroscope, options);
}
