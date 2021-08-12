import { StackNavigationProp } from '@react-navigation/stack';

export type RootStackParamList = {
  PresentationScreen: undefined;
  AskHeroScreen: undefined;
  Home: undefined;
  RedirectScreen: undefined;
};

export type PresentationScreenProps = StackNavigationProp<
  RootStackParamList,
  'PresentationScreen'
>;

export type AskheroScreenProps = StackNavigationProp<
  RootStackParamList,
  'AskHeroScreen'
>;

export type RedirectScreenProps = StackNavigationProp<
  RootStackParamList,
  'RedirectScreen'
>;

export type HomeScreenProps = StackNavigationProp<RootStackParamList, 'Home'>;

export type DotsProps = {
  selected: boolean;
};

export type Hero = {
  id: number;
};

type Price = {
  price: number;
};

export type Comic = {
  id: number;
  title: string;
  thumbnail: object;
  issueNumber: string;
  prices: Array<Price>;
};
