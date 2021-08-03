import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';

export type DotsProps = {
    selected: Boolean;
}

export type RootStackParamList = {
    PresentationScreen: undefined;
    // Results: { userAnswers: Answer[] };
};

export type ScreenProps<N extends keyof RootStackParamList> = {
    navigation: StackNavigationProp<RootStackParamList, N>;
    route?: RouteProp<RootStackParamList, N>;
};
