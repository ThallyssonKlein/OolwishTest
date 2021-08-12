import { hash, publicKey } from './ApiObj';
import Config from 'react-native-config';

const privateKey = Config.PRIVATE_KEY;

import md5 from 'md5';

it('should generate a hash correctly', () => {
  const ts = new Date().getTime();
  expect(hash(ts)).toEqual(md5(ts + privateKey + publicKey));
});
