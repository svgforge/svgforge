
import assert from 'node:assert/strict';
import {
  beforeEach,
  describe,
  it,
} from 'node:test';
import SVGSpriter from '../../../lib/index.js';

class TestError extends Error {}

describe('svg-sprite: errors', () => {
  let spriter;

  beforeEach(t => {
    spriter = new SVGSpriter({
      shape: {
        dest: 'svg',
      },
      mode: {
        symbol: true,
      },
    });
    t.mock.method(spriter, '_layout').mock.mockImplementation(async () => {
      throw new TestError();
    });
  });

  it('should throw error if compilation has failed in async mode', async t => {
    await assert.rejects(async () => {
      await spriter.compile();
    }, TestError);
  });

  it('should pass errors to the deprecated callback form', async () => {
    const error = await new Promise(resolve => {
      spriter.compile(callbackError => resolve(callbackError));
    });

    assert.ok(error instanceof TestError);
  });

  it('should return a promise even when the deprecated callback form is used', async () => {
    let returned;
    await new Promise(resolve => {
      returned = spriter.compile(() => resolve());
    });

    assert.ok(returned instanceof Promise);
  });
});
