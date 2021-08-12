import ApiObj, { publicKey, hash } from '../ApiObj';
import { ApiResponse } from 'apisauce';

export async function findCharacterComics(
  characterId: number,
): Promise<ApiResponse<any, any>> {
  const ts = new Date().getTime();

  console.log(publicKey);
  console.log(hash(ts));
  console.log(ts);
  const apiResponse = await ApiObj.get(
    '/characters/' + characterId + '/comics',
    {
      apikey: publicKey,
      hash: hash(ts),
      ts: ts,
    },
  );

  return apiResponse;
}
