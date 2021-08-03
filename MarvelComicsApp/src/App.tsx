import React from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

import PresentationScreen from './view/screens/onboarding/PresentationScreen';

export default function App({ navigation }) {
  console.log(navigation);
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="PresentationScreen">
        <Stack.Screen
          name="PresentationScreen"
          component={PresentationScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}