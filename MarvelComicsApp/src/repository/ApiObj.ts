import { create } from 'apisauce';

export const publicKey = '8c89c8002ba04c9d45f09e9fc396e78b';
const privateKey = '34c0c57b98ab18324e6835ea03a0d5e2bae1a1db';
export const fixedTimestamp = '1628491684276';
export const fixedHash = '0527076ba846c53302fa3d75d16d99b3';

import md5 from 'md5';

export function hash(ts) {
  return md5(ts + privateKey + publicKey);
}

export default create({
  baseURL: 'https://gateway.marvel.com:443/v1/public/',
});
