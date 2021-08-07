import { StackNavigationProp } from '@react-navigation/stack';

export type RootStackParamList = {
  PresentationScreen: undefined;
  AskHeroScreen: undefined;
};

export type PresentationScreenProps = StackNavigationProp<
  RootStackParamList,
  'PresentationScreen'
>;

export type DotsProps = {
  selected: boolean;
};
