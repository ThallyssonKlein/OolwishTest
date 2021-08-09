import { Alert } from 'react-native';

export default function AlertPopup(description, title, buttons?, options?) {
  return Alert.alert(
    title ?? null,
    description,
    buttons ?? [{ text: 'Ok' }],
    options ?? { cancelable: true },
  );
}
