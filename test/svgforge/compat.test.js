/**
 Svgforge is a Node.js module for creating SVG sprites

 @see https://github.com/svgforge/svgforge
 @author svgforge (https://github.com/SpotlightOn)
 @copyright © 2026 svgforge
 @license MIT https://github.com/svgforge/svgforge/blob/main/LICENSE
 */

import fs from 'node:fs';
import path from 'node:path';
import {Buffer} from 'node:buffer';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {before as beforeAll, describe, it} from 'node:test';
import SVGSpriter, {SpriteFile} from '../../lib/index.js';
import {addFixtureFiles} from '../../test-utils/add-files.js';
import {paths} from '../../test-utils/constants.js';
import removeTmpPath from '../../test-utils/remove-temp-path.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const fixtureDirectory = path.join(__dirname, '../fixture/svg/single');
const temporaryPath = path.join(paths.tmp, 'compat');

/**
 Create a spriter with one fixture shape

 @returns {SVGSpriter} Spriter instance
*/
const createSpriter = () => {
  const spriter = new SVGSpriter({dest: temporaryPath, mode: {symbol: true}});
  addFixtureFiles(spriter, ['weather-clear.svg'], fixtureDirectory);

  return spriter;
};

describe('4.x compatibility layer', () => {
  beforeAll(async () => {
    await removeTmpPath(temporaryPath);
  });

  describe('deprecated callback API', () => {
    it('compile(config, cb) delivers (null, result, data)', async () => {
      const spriter = createSpriter();

      const [error, result, data] = await new Promise(resolve => {
        spriter.compile({symbol: true}, (callbackError, callbackResult, callbackData) => {
          resolve([callbackError, callbackResult, callbackData]);
        });
      });

      assert.strictEqual(error, null);
      assert.ok(result.symbol.sprite instanceof SpriteFile);
      assert.strictEqual(typeof data, 'object');
    });

    it('compile(cb) works without a config object', async () => {
      const spriter = createSpriter();

      const [error, result] = await new Promise(resolve => {
        spriter.compile((callbackError, callbackResult) => resolve([callbackError, callbackResult]));
      });

      assert.strictEqual(error, null);
      assert.ok(result.symbol.sprite.path.endsWith('sprite.symbol.svg'));
    });

    it('compile() logs a deprecation warning for the callback form', async t => {
      const spriter = createSpriter();
      const warnMock = t.mock.method(spriter, 'warn');

      await new Promise(resolve => {
        spriter.compile(() => resolve());
      });

      assert.ok(
        warnMock.mock.calls.some(call => /deprecated/u.test(call.arguments[0])),
        'expected a deprecation warning',
      );
    });

    it('compileAsync() still resolves as a deprecated alias', async () => {
      const spriter = createSpriter();
      const {result} = await spriter.compileAsync();

      assert.ok(result.symbol.sprite instanceof SpriteFile);
    });

    it('getShapes(dest, cb) delivers the shape files', async () => {
      const spriter = createSpriter();

      const [error, files] = await new Promise(resolve => {
        spriter.getShapes('svg', (callbackError, callbackFiles) => resolve([callbackError, callbackFiles]));
      });

      assert.strictEqual(error, null);
      assert.strictEqual(files.length, 1);
      assert.ok(files[0] instanceof SpriteFile);
      assert.strictEqual(files[0].basename, 'weather-clear.svg');
    });
  });

  describe('vinyl-compatible file objects', () => {
    it('expose the vinyl property surface', () => {
      const file = new SpriteFile({
        cwd: '/',
        base: '/sprite',
        path: '/sprite/sprite.symbol.svg',
        contents: Buffer.from('<svg/>'),
      });

      assert.strictEqual(file.relative, 'sprite.symbol.svg');
      assert.strictEqual(file.dirname, '/sprite');
      assert.strictEqual(file.basename, 'sprite.symbol.svg');
      assert.strictEqual(file.extname, '.svg');
      assert.strictEqual(file.stem, 'sprite.symbol');
      assert.ok(file.isBuffer());
      assert.ok(!file.isNull());
      assert.ok(!file.isStream());
      assert.deepStrictEqual(file.getContents(), Buffer.from('<svg/>'));
    });

    it('clone() into an independent copy', () => {
      const file = new SpriteFile({path: '/sprite/a.svg', contents: Buffer.from('<svg/>')});
      const clone = file.clone();
      clone.contents.write('<x/>');

      assert.notDeepStrictEqual(clone.getContents(), file.getContents());
      assert.strictEqual(clone.path, file.path);
    });

    it('accept legacy vinyl-style file objects in add()', () => {
      const svg = fs.readFileSync(path.join(fixtureDirectory, 'weather-clear.svg'), 'utf8');
      const spriter = new SVGSpriter({dest: temporaryPath, mode: {symbol: true}});

      spriter.add({
        base: fixtureDirectory,
        path: path.join(fixtureDirectory, 'weather-clear.svg'),
        contents: Buffer.from(svg),
      });

      assert.strictEqual(spriter._totalShapes, 1);
    });
  });
});
