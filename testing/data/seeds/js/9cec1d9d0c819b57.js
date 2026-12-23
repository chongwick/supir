"use strict";
function MyError() {}
var obj = {};
Object.defineProperty(obj, Symbol.isConcatSpreadable, {
  get: function() { throw new MyError(); }
});

assertThrows(function() {
  [].concat(obj);
}, MyError);

assertThrows(function() {
  Array.prototype.concat.call(obj, 1, 2, 3);
}, MyError);
