import { StyleSheet, Switch, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useSensorSettings } from '@/hooks/use-sensor-settings';

export default function SensorSettingsScreen() {
  const { settings, updateSetting, unitsOptions } = useSensorSettings();

  return (
    <ThemedView style={styles.container} testID="sensor-settings-screen">
      <View style={styles.header}>
        <ThemedText type="title" testID="sensor-settings-title">
          Sensor Settings
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Configure sensor sampling rates and display preferences
        </ThemedText>
      </View>

      <View style={styles.section} testID="settings-sampling-rate">
        <ThemedText type="defaultSemiBold">Sampling Rate</ThemedText>
        <ThemedText style={styles.description}>
          Adjust sampling frequency to balance precision and performance
        </ThemedText>
        <View style={styles.slider}>
          <View style={[styles.sliderTrack, { width: `${settings.samplingRate}%` }]} />
        </View>
        <ThemedText style={styles.sliderValue}>{settings.samplingRate} Hz</ThemedText>
      </View>

      <View style={styles.section} testID="settings-units">
        <ThemedText type="defaultSemiBold">Measurement Units</ThemedText>
        <ThemedText style={styles.description}>Choose your preferred units for sensor data</ThemedText>
        <View style={styles.unitsContainer}>
          {unitsOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.unitOption,
                settings.units === option.value && styles.unitOptionSelected,
              ]}
              onPress={() => updateSetting('units', option.value)}
              testID={`settings-units-${option.value}`}>
              <ThemedText
                style={[
                  styles.unitText,
                  settings.units === option.value && styles.unitOptionSelectedText,
                ]}>
                {option.label}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section} testID="settings-display">
        <ThemedText type="defaultSemiBold">Display Preferences</ThemedText>
        <ThemedText style={styles.description}>Customize sensor data visualization</ThemedText>

        <View style={styles.switchContainer}>
          <ThemedText>Show Raw Data</ThemedText>
          <Switch
            value={settings.showRaw}
            onValueChange={(value) => updateSetting('showRaw', value)}
            testID="settings-show-raw"
          />
        </View>

        <View style={styles.switchContainer}>
          <ThemedText>Enable Visual Alerts</ThemedText>
          <Switch
            value={settings.visualAlerts}
            onValueChange={(value) => updateSetting('visualAlerts', value)}
            testID="settings-visual-alerts"
          />
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
  },
  header: {
    marginBottom: 24,
    gap: 8,
  },
  subtitle: {
    opacity: 0.7,
    lineHeight: 20,
  },
  section: {
    marginBottom: 20,
    borderRadius: 8,
    padding: 16,
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
  },
  description: {
    fontSize: 14,
    opacity: 0.7,
    lineHeight: 20,
  },
  slider: {
    height: 4,
    backgroundColor: '#ddd',
    borderRadius: 2,
    overflow: 'hidden',
  },
  sliderTrack: {
    height: '100%',
    backgroundColor: '#0a7ea4',
  },
  sliderValue: {
    fontSize: 14,
    marginTop: 4,
  },
  unitsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  unitOption: {
    flex: 1,
    padding: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitOptionSelected: {
    backgroundColor: '#0a7ea4',
  },
  unitText: {
    fontSize: 14,
  },
  unitOptionSelectedText: {
    color: '#fff',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
});
