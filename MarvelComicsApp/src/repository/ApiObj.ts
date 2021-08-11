import { create } from 'apisauce';

export const publicKey = '43033bfca362ebaa85ba0cf6bfc4c309';
const privateKey = 'ec8d18f5e3384194366d5bd72b03aec6fc470eb6';

import md5 from 'md5';

export function hash(ts) {
  return md5(ts + privateKey + publicKey);
}

export default create({
  baseURL: 'https://gateway.marvel.com:443/v1/public/',
});
