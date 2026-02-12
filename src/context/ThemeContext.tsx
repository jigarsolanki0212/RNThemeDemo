import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from 'react';
import { useColorScheme } from 'react-native';
import { lightTheme, darkTheme, ThemeColors } from '../styles/theme';
import { saveTheme, getTheme, ThemeType } from '../utils/storage';

interface ThemeContextType {
  theme: ThemeType;
  colors: ThemeColors;
  toggleTheme: (newTheme: ThemeType) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState<ThemeType>('system');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await getTheme();
      if (savedTheme) {
        setTheme(savedTheme);
      }
      setIsReady(true);
    };
    loadTheme();
  }, []);

  const toggleTheme = async (newTheme: ThemeType) => {
    setTheme(newTheme);
    await saveTheme(newTheme);
  };

  const getEffectiveTheme = (): 'light' | 'dark' => {
    if (theme === 'system') {
      return systemColorScheme === 'dark' ? 'dark' : 'light';
    }
    return theme;
  };

  const effectiveTheme = getEffectiveTheme();
  const colors = effectiveTheme === 'dark' ? darkTheme : lightTheme;

  if (!isReady) {
    return null;
  }

  return (
    <ThemeContext.Provider
      value={{ theme, colors, toggleTheme, isDark: effectiveTheme === 'dark' }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
