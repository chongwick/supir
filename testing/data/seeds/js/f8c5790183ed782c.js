"use strict";
var obj = {
  "length": "6",
  "1": "A",
  "3": "B",
  "5": "C"
};
obj[Symbol.isConcatSpreadable] = true;
var obj2 = { length: 3, "0": "0", "1": "1", "2": "2" };
var arr = ["X", "Y", "Z"];
assertEquals([, "A", , "B", , "C",
             { "length": 3, "0": "0", "1": "1", "2": "2" },
             "X", "Y", "Z"], Array.prototype.concat.call(obj, obj2, arr));
