import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SensorCard } from '@/components/sensor-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAccelerometer } from '@/hooks/use-accelerometer';
import { useBarometer } from '@/hooks/use-barometer';
import { useDeviceMotion } from '@/hooks/use-device-motion';
import { useGravity } from '@/hooks/use-gravity';
import { useGyroscope } from '@/hooks/use-gyroscope';
import { useLinearAcceleration } from '@/hooks/use-linear-acceleration';
import { useMagnetometer } from '@/hooks/use-magnetometer';
import { useRotation } from '@/hooks/use-rotation';
import { useSensorSettings } from '@/hooks/use-sensor-settings';

function formatXYZ(data: { x: number; y: number; z: number } | null): string[] {
  if (!data) {
    return [];
  }
  return [
    `x: ${data.x.toFixed(3)}`,
    `y: ${data.y.toFixed(3)}`,
    `z: ${data.z.toFixed(3)}`,
  ];
}

function formatABC(data: { alpha: number; beta: number; gamma: number } | null): string[] {
  if (!data) {
    return [];
  }
  return [
    `α: ${data.alpha.toFixed(3)}`,
    `β: ${data.beta.toFixed(3)}`,
    `γ: ${data.gamma.toFixed(3)}`,
  ];
}

export default function SensorDashboardScreen() {
  const { settings, updateIntervalMs } = useSensorSettings();
  const sensorOptions = { updateIntervalMs };

  const accelerometer = useAccelerometer(sensorOptions);
  const gyroscope = useGyroscope(sensorOptions);
  const magnetometer = useMagnetometer(sensorOptions);
  const barometer = useBarometer(sensorOptions);
  const deviceMotion = useDeviceMotion(sensorOptions);
  const gravity = useGravity(sensorOptions);
  const linearAcceleration = useLinearAcceleration(sensorOptions);
  const rotation = useRotation(sensorOptions);

  const sensors = [
    {
      name: 'Accelerometer',
      hook: accelerometer,
      values: formatXYZ(accelerometer.data),
    },
    {
      name: 'Gyroscope',
      hook: gyroscope,
      values: formatXYZ(gyroscope.data),
    },
    {
      name: 'Magnetometer',
      hook: magnetometer,
      values: formatXYZ(magnetometer.data),
    },
    {
      name: 'Barometer',
      hook: barometer,
      values: barometer.data
        ? [
            `pressure: ${barometer.data.pressure.toFixed(2)} hPa`,
            barometer.data.relativeAltitude != null
              ? `altitude: ${barometer.data.relativeAltitude.toFixed(2)} m`
              : 'altitude: n/a',
          ]
        : [],
    },
    {
      name: 'DeviceMotion',
      hook: deviceMotion,
      values: deviceMotion.data
        ? [
            ...formatXYZ(deviceMotion.data.accelerationIncludingGravity).map(
              (line) => `a+g ${line}`
            ),
            `orientation: ${deviceMotion.data.orientation}`,
          ]
        : [],
    },
    {
      name: 'Gravity',
      hook: gravity,
      values: formatXYZ(gravity.data),
    },
    {
      name: 'LinearAcceleration',
      hook: linearAcceleration,
      values: formatXYZ(linearAcceleration.data),
    },
    {
      name: 'Rotation',
      hook: rotation,
      values: formatABC(rotation.data),
    },
  ] as const;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ThemedView style={styles.container} testID="sensor-dashboard">
        <View style={styles.header}>
          <ThemedText type="title" testID="dashboard-title">
            Sensors
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            {settings.samplingRate} Hz · {settings.units}
            {settings.showRaw ? ' · raw' : ''}
          </ThemedText>
        </View>

        <ScrollView contentContainerStyle={styles.list} testID="sensor-list">
          {sensors.map(({ name, hook, values }) => (
            <SensorCard
              key={name}
              name={name}
              available={hook.available}
              isActive={hook.isActive}
              error={hook.error}
              values={values}
              showRaw={settings.showRaw}
              rawJson={settings.showRaw && hook.data ? JSON.stringify(hook.data) : null}
              onToggle={() => {
                if (hook.isActive) {
                  hook.stop();
                } else {
                  hook.start();
                }
              }}
            />
          ))}
        </ScrollView>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    paddingVertical: 16,
    gap: 4,
  },
  subtitle: {
    opacity: 0.7,
  },
  list: {
    paddingBottom: 24,
  },
});
