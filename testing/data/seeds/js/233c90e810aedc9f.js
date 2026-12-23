var args = (function(a, b, c) { "use strict"; return arguments; })(1,2,3);
args[Symbol.isConcatSpreadable] = true;
assertEquals([1, 2, 3, 1, 2, 3], [].concat(args, args));

Object.defineProperty(args, "length", { value: 6 });
assertEquals([1, 2, 3, , , ,], [].concat(args));
