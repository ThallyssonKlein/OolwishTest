import { StackNavigationProp } from '@react-navigation/stack';

export type RootStackParamList = {
  PresentationScreen: undefined;
  AskHeroScreen: undefined;
};

export type PresentationScreenProps = StackNavigationProp<
  RootStackParamList,
  'PresentationScreen'
>;

export type AskheroScreenProps = StackNavigationProp<
  RootStackParamList,
  'AskHeroScreen'
>;

export type DotsProps = {
  selected: boolean;
};

export type Hero = {
  id: number;
  name: string;
  description: string;
  modifier: string;
  thumbnail: object;
  resourceURI: string;
  comics: Object;
  series: Object;
  stories: Object;
  events: Object;
  urls: Object;
}
