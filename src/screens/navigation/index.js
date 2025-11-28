import React, { useContext } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../HomeScreen';
import HistoryScreen from '../HistoryScreen';
import LearnMudras from '../LearnMudrasScreen';
import AILiveScreen from '../AILiveScreen';
import EducatorZone from '../EducatorZone';
import SettingsScreen from '../SettingsScreen';
import ThemeProvider, { ThemeContext } from '../../theme';

const Stack = createStackNavigator();

function AppNavigatorContent() {
  const { theme, isDark } = useContext(ThemeContext);
  
  const navigationTheme = isDark ? {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: theme.colors.maroon,
      background: theme.colors.background,
      card: theme.colors.card,
      text: theme.colors.text,
      border: theme.colors.border,
    },
  } : {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: theme.colors.maroon,
      background: theme.colors.background,
      card: theme.colors.card,
      text: theme.colors.text,
      border: theme.colors.border,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.maroon },
          headerTintColor: theme.colors.white,
          headerTitleStyle: { fontWeight: 'bold' },
          cardStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="History" component={HistoryScreen} />
        <Stack.Screen name="LearnMudras" component={LearnMudras} />
        <Stack.Screen name="AILive" component={AILiveScreen} />
        <Stack.Screen name="EducatorZone" component={EducatorZone} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function AppNavigator() {
  return (
    <ThemeProvider>
      <AppNavigatorContent />
    </ThemeProvider>
  );
}

export default AppNavigator;
