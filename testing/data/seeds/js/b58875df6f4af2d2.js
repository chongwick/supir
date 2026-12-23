"use strict";
function MyError() {}
var obj = {
  "length": { valueOf: function() {
    throw new MyError();
  }, toString: null
},
"1": "A",
"3": "B",
"5": "C"
};
obj[Symbol.isConcatSpreadable] = true;
assertThrows(function() {
  [].concat(obj);
}, MyError);
