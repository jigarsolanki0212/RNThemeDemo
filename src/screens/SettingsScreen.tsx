import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { ThemeType } from '../utils/storage';

const SettingsScreen: React.FC = () => {
  const { colors, theme, toggleTheme } = useTheme();

  const handleThemeChange = (newTheme: ThemeType) => {
    toggleTheme(newTheme);
  };

  const renderOption = (label: string, value: ThemeType) => (
    <TouchableOpacity
      style={[styles.option, { borderBottomColor: colors.border }]}
      onPress={() => handleThemeChange(value)}
      activeOpacity={0.7}
    >
      <Text style={[styles.optionText, { color: colors.text }]}>{label}</Text>
      <View style={[styles.radio, { borderColor: colors.primary }]}>
        {theme === value && (
          <View
            style={[styles.radioSelected, { backgroundColor: colors.primary }]}
          />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.header, { color: colors.text }]}>Appearance</Text>

      <View style={[styles.section, { backgroundColor: colors.surface }]}>
        {renderOption('Light Theme', 'light')}
        {renderOption('Dark Theme', 'dark')}
        {renderOption('System Default', 'system')}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    marginLeft: 10,
  },
  section: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
  },
  optionText: {
    fontSize: 16,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});

export default SettingsScreen;
