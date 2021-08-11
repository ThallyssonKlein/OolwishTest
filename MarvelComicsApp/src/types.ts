import { StackNavigationProp } from '@react-navigation/stack';

export type RootStackParamList = {
  PresentationScreen: undefined;
  AskHeroScreen: undefined;
  Home: undefined;
};

export type PresentationScreenProps = StackNavigationProp<
  RootStackParamList,
  'PresentationScreen'
>;

export type AskheroScreenProps = StackNavigationProp<
  RootStackParamList,
  'AskHeroScreen'
>;

export type HomeScreenProps = StackNavigationProp<RootStackParamList, 'Home'>;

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
};

export type Comic = {
  id: number;
  digitalId: number;
  title: string;
  issueNumber: number;
  variantDescription: string;
  description: string;
  modifier: string;
  isbn: string;
  upc: string;
  dinamondCode: string;
  ean: string;
  lssn: string;
  format: string;
  pageCount: number;
  textObjects: Array<any>;
  resourceURI: string;
};
