import { findCharacterComics as repositoryFind } from '../repository/comics';

import ApiError from '../constants/errors/ApiError';
import { Comic } from '../types';

export async function findCharacterComics(
  characterId: number,
): Promise<Array<Comic>> {
  const repositoryResponse = await repositoryFind(characterId);

  console.log('Repository response');
  console.log(repositoryResponse);
  if (!repositoryResponse.ok) {
    throw new ApiError();
  } else {
    let results = repositoryResponse.data.data.results;
    return results;
  }
}
