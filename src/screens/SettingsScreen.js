import React, { useContext } from 'react';
import { View, Text, Switch, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import Slider from '@react-native-community/slider';
import { ThemeContext } from '../theme';

export default function SettingsScreen() {
  const { theme, isDark, setIsDark, fontScale, setFontScale } = useContext(ThemeContext);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
    },
    section: {
      marginBottom: 32,
    },
    sectionTitle: {
      fontSize: 20 * fontScale,
      fontWeight: '700',
      color: theme.colors.text,
      marginBottom: 16,
    },
    settingRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    settingLabel: {
      fontSize: 16 * fontScale,
      color: theme.colors.text,
      flex: 1,
    },
    sliderContainer: {
      marginTop: 16,
    },
    sliderLabel: {
      fontSize: 14 * fontScale,
      color: theme.colors.textSecondary,
      marginBottom: 8,
    },
    sliderValue: {
      fontSize: 16 * fontScale,
      fontWeight: '600',
      color: theme.colors.maroon,
      textAlign: 'center',
      marginTop: 8,
    },
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Dark Theme</Text>
            <Switch 
              value={isDark} 
              onValueChange={setIsDark}
              trackColor={{ false: theme.colors.border, true: theme.colors.maroon }}
              thumbColor={theme.colors.white}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Accessibility</Text>
          
          <View style={styles.sliderContainer}>
            <Text style={styles.sliderLabel}>Font Scale: {(fontScale * 100).toFixed(0)}%</Text>
            <Slider
              value={fontScale}
              minimumValue={0.8}
              maximumValue={1.4}
              step={0.1}
              onValueChange={setFontScale}
              minimumTrackTintColor={theme.colors.maroon}
              maximumTrackTintColor={theme.colors.border}
              thumbTintColor={theme.colors.maroon}
            />
            <Text style={styles.sliderValue}>{(fontScale * 100).toFixed(0)}%</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
