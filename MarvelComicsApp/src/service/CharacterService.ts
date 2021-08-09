import { findCharacterIdByName as repositoryFind } from '../repository/character';

import HeroNotFoundError from '../constants/errors/HeroNotFoundError';
import ApiError from '../constants/errors/ApiError';

import { Hero } from '../types';

export async function findCharacterIdByName(name: string): Promise<Hero> {
  const repositoryResponse = await repositoryFind(name);

  if (!repositoryResponse.ok) {
    throw new ApiError();
  } else {
    let results = repositoryResponse.data.data.results;
    if (results.length == 0) {
      throw new HeroNotFoundError();
    } else {
      return results[0];
    }
  }
}
