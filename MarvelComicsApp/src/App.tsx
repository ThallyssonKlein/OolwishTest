import React from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

import PresentationScreen from './view/screens/onboarding/PresentationScreen';
import AskHeroScreen from './view/screens/onboarding/AskHeroScreen';

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="PresentationScreen"
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen
          name="PresentationScreen"
          component={PresentationScreen}
        />
        <Stack.Screen name="AskHeroScreen" component={AskHeroScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
