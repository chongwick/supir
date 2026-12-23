"use strict";
function MyError() {}
var obj = {
  "length": { toString: function() {
      throw new MyError();
    }, valueOf: null
  },
  "1": "A",
  "3": "B",
  "5": "C"
};
obj[Symbol.isConcatSpreadable] = true;
assertThrows(function() {
  [].concat(obj);
}, MyError);
