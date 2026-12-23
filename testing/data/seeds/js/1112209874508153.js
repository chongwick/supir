function Palette() {}
Palette.prototype = {
  red: 0xff0000,
  green: 0x00ff00,
};
var __palette = new Palette();

//////////////////////////////////////////////////////////////////////////////
//CHECK#1
if (__palette.red !== 0xff0000) {
  throw new Test262Error(
    '#1: function Palette(){}; Palette.prototype = {red:0xFF0000, green:0x00FF00}; __palette = new Palette; __palette.red === 0xFF0000. Actual: ' +
    __palette.red
  );
}
//
//////////////////////////////////////////////////////////////////////////////

//////////////////////////////////////////////////////////////////////////////
//CHECK#2
if (delete __palette.red !== true) {
  throw new Test262Error(
    '#2 function Palette(){}; Palette.prototype = {red:0xFF0000, green:0x00FF00}; __palette = new Palette; delete __palette.red === true. Actual: ' +
    delete __palette.red
  );
}
//
//////////////////////////////////////////////////////////////////////////////

//////////////////////////////////////////////////////////////////////////////
//CHECK#3
if (__palette.red !== 0xff0000) {
  throw new Test262Error(
    '#3: function Palette(){}; Palette.prototype = {red:0xFF0000, green:0x00FF00}; __palette = new Palette; __palette.red === 0xFF0000. Actual: ' +
    __palette.red
  );
}
//
//////////////////////////////////////////////////////////////////////////////
