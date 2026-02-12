import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = '@theme_preference';

export type ThemeType = 'light' | 'dark' | 'system';

export const saveTheme = async (theme: ThemeType): Promise<void> => {
  try {
    await AsyncStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    console.error('Failed to save theme preference', e);
  }
};

export const getTheme = async (): Promise<ThemeType | null> => {
  try {
    const theme = await AsyncStorage.getItem(THEME_KEY);
    return theme as ThemeType | null;
  } catch (e) {
    console.error('Failed to load theme preference', e);
    return null;
  }
};
