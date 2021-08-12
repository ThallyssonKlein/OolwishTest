import ApiObj from '../repository/ApiObj';
import { findCharacterIdByName } from './CharacterService';
import ApiError from '../constants/errors/ApiError';
import HeroNotFoundError from '../constants/errors/HeroNotFoundError';
import MockAdapter from 'axios-mock-adapter';

it('should throw an ApiError', () => {
  const mock = new MockAdapter(ApiObj.axiosInstance);
  mock.onGet('/characters').reply(429, {
    x: 'hello',
  });

  try {
    findCharacterIdByName(expect.any(String));
  } catch (e) {
    expect(e).toBeInstanceOf(ApiError);
  }
  //
});

it('should throw an HeroNotFoundError', () => {
  const mock = new MockAdapter(ApiObj.axiosInstance);
  mock.onGet('/characters').reply(200, {
    data: {
      results: [],
    },
  });

  try {
    findCharacterIdByName(expect.any(String));
  } catch (e) {
    expect(e).toBeInstanceOf(HeroNotFoundError);
  }
});

it('should return the hero correctly', async () => {
  const mock = new MockAdapter(ApiObj.axiosInstance);

  const obj = {
    id: 1,
  };

  mock.onGet('/characters').reply(200, {
    data: {
      results: [obj],
    },
  });

  expect((await findCharacterIdByName(expect.any(String))).id).toBe(1);
});
