import ApiObj from '../repository/ApiObj';
import { findCharacterComics } from './ComicsService';
import ApiError from '../constants/errors/ApiError';
import MockAdapter from 'axios-mock-adapter';

it('should throw an ApiError', () => {
  const mock = new MockAdapter(ApiObj.axiosInstance);
  mock.onGet('/characters/' + 1 + '/comics').reply(429, {
    x: 'hello',
  });

  try {
    findCharacterComics(1);
  } catch (e) {
    expect(e).toBeInstanceOf(ApiError);
  }
  //
});

it('should return the comics correctly', async () => {
  const mock = new MockAdapter(ApiObj.axiosInstance);

  const obj = {
    id: 1,
  };

  const obj2 = {
    id: 2,
  };

  const obj3 = {
    id: 3,
  };

  mock.onGet('/characters/' + 1 + '/comics').reply(200, {
    data: {
      results: [obj, obj2, obj3],
    },
  });

  expect((await findCharacterComics(1))[1].id).toBe(2);
});
