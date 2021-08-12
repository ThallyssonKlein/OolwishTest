import React from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

import PresentationScreen from './view/screens/onboarding/PresentationScreen';
import AskHeroScreen from './view/screens/onboarding/AskHeroScreen';
import Home from './view/screens/Home';
import RedirectScreen from './view/screens/RedirectScreen';

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={'RedirectScreen'}
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen
          name="PresentationScreen"
          component={PresentationScreen}
        />
        <Stack.Screen name="AskHeroScreen" component={AskHeroScreen} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="RedirectScreen" component={RedirectScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
