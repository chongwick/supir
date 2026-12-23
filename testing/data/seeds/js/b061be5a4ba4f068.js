let result;

function dontOpt(x) {
  result = x;
}

(function () {
  prettyPrinted = function prettyPrinted(value) {
    return value;
  }
  let maxExtraPrinting = 100;
  prettyPrint = function (value, extra = false) {
    let str = prettyPrinted(value);
    if (extra && maxExtraPrinting-- <= 0) {
      return;
    }
    dontOpt(str);
  };
  printExtra = function (value) {
    prettyPrint(value, true);
  };
})();

function empty() {}
let g;
var foo = function () {
  printExtra();
  g =  empty();
  printExtra((this instanceof Object));
};

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(printExtra);
__native_PrepareFunctionForOptimization(prettyPrint);
__native_PrepareFunctionForOptimization(prettyPrinted);
__native_PrepareFunctionForOptimization(empty);
foo();
assertEquals(true, result);
__native_OptimizeMaglevOnNextCall(foo);
foo();
assertEquals(true, result);
