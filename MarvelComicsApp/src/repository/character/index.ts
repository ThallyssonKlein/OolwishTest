import ApiObj, { publicKey, hash } from '../ApiObj';
import { ApiResponse } from 'apisauce';

export async function findCharacterIdByName(
  name: string,
): Promise<ApiResponse<any, any>> {
  const ts = new Date().getTime();

  const apiResponse = await ApiObj.get('/characters', {
    name,
    apikey: publicKey,
    hash: hash(ts),
    ts: ts,
  });

  return apiResponse;
}
