/**
 Svgforge is a Node.js module for creating SVG sprites

 @see https://github.com/svgforge/svgforge
 @author svgforge (https://github.com/SpotlightOn)
 @copyright © 2026 svgforge
 @license MIT https://github.com/svgforge/svgforge/blob/main/LICENSE
 */

import path from 'node:path';
import process from 'node:process';
import {Buffer} from 'node:buffer';

/**
 File object replacing the former `vinyl` dependency

 Provides a vinyl-compatible property surface (`cwd`, `base`, `path`,
 `relative`, `dirname`, `basename`, `extname`, `stem`, `contents`, `source`,
 `stat` plus `isBuffer()`/`isNull()`/`isStream()`/`getContents()`/`clone()`)
 so code written against vinyl file objects keeps working. Note: objects are
 no longer instances of the `vinyl` package, so `file instanceof Vinyl`
 checks fail — use the property surface or `SpriteFile` instead.
*/
export default class SpriteFile {
  constructor({cwd, base, path: filePath, contents, source, stat} = {}) {
    this.cwd = cwd === undefined ? process.cwd() : cwd;
    this.path = filePath;
    this.base = base === undefined && filePath !== undefined ? path.dirname(filePath) : base;
    this.contents = contents === undefined ? null : contents;
    this.source = source ?? null;
    this.stat = stat ?? null;
  }

  get relative() {
    return path.relative(this.base, this.path);
  }

  get dirname() {
    return path.dirname(this.path);
  }

  get basename() {
    return path.basename(this.path);
  }

  get extname() {
    return path.extname(this.path);
  }

  get stem() {
    const extension = path.extname(this.basename);
    return extension ? this.basename.slice(0, -extension.length) : this.basename;
  }

  /**
   Check whether the file contents are a Buffer

   @returns {boolean} Contents are a Buffer
  */
  isBuffer() {
    return Buffer.isBuffer(this.contents);
  }

  /**
   Check whether the file has no contents set

   @returns {boolean} Contents are null
  */
  isNull() {
    return this.contents === null;
  }

  /**
   Check whether the file is a stream — streams are not supported

   @returns {boolean} Always false
  */
  isStream() {
    return false;
  }

  /**
   Vinyl-compatible contents accessor

   @returns {Buffer | null} The current Buffer, or null when the file has no body
  */
  getContents() {
    return this.contents;
  }

  /**
   Create an independent copy of this file

   @returns {SpriteFile} Cloned file object
  */
  clone() {
    return new SpriteFile({
      cwd: this.cwd,
      base: this.base,
      path: this.path,
      contents: this.isBuffer() ? Buffer.from(this.contents) : this.contents,
      source: this.source,
      stat: this.stat,
    });
  }
}
