function eq(a, b) {
  if (typeof b === "object") {
    return b.equals(a);  // (*)
  }
  return a === b;
}

Object.prototype.equals = function (other) {
  return (this === other);
};

function test() {
  for (var i = 0; !eq(i, 10); i++)
    ;
}

__native_PrepareFunctionForOptimization(test);
eq({}, {});
eq({}, {});
eq(1, 1);
eq(1, 1);
test();
__native_OptimizeFunctionOnNextCall(test);
test();
__native_PrepareFunctionForOptimization(test);
__native_OptimizeFunctionOnNextCall(test);
// Second compilation should have noticed that LICM wasn't a good idea, and now
// function should no longer deopt when called.
test();
assertOptimized(test);
