let obj = {};
let count = 0;
let result;

function foo() {
  var o = [];
  for (var i = 0; i < 2; ++i) {
    result = o.x;
    obj["p" + (count++)] = [];
    result = o.x;
    o = i;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
