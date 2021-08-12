import { create } from 'apisauce';

import Config from 'react-native-config';

export const publicKey = Config.PUBLIC_KEY;
const privateKey = Config.PRIVATE_KEY;

import md5 from 'md5';

export function hash(ts) {
  return md5(ts + privateKey + publicKey);
}

export default create({
  baseURL: 'https://gateway.marvel.com:443/v1/public/',
});
