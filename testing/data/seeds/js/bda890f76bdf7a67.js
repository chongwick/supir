class Base {
  constructor(params) {
    let sum = 0;
    for (let p of params) {
      sum += p.x;
    }
    this.sum = sum;
  }
}

class Sub extends Base {
  constructor(params) {
    super(params);
  }
}

function makeObj(x) {
  return {x};
}

function foo(arr) {
  let mapped = arr.map(makeObj);
  return new Sub(mapped).sum;
}

__native_PrepareFunctionForOptimization(Base);
__native_PrepareFunctionForOptimization(Sub);
__native_PrepareFunctionForOptimization(makeObj);
__native_PrepareFunctionForOptimization(foo);

for (let i = 0; i < 50; i++) {
  assertEquals(1, new Base([{x: 1}]).sum);
}
for (let i = 0; i < 5; i++) {
  assertEquals(3, foo([1, 2]));
}

// First optimization may learn HOLEY_ELEMENTS at GetIterator; subsequent
// optimizations must stay optimized without a wrong-map deopt loop.
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(3, foo([1, 2]));
new Base([{x: 1}]);

for (let i = 0; i < 3; i++) {
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(3, foo([1, 2]));
  assertOptimized(foo);
  new Base([{x: 1}]);
}

// Polymorphic PACKED_SMI_ELEMENTS / PACKED_DOUBLE_ELEMENTS transition on an
// inlined-allocated array literal exercises the double/tagged split path.
function maybeDouble(a, doIt) {
  if (doIt) a[0] = 1.5;
}
__native_NeverOptimizeFunction(maybeDouble);

function iterSum(a) {
  let sum = 0;
  for (let x of a) {
    sum += x;
  }
  return sum;
}

function polySmiDouble(cond) {
  let a = [1, 2];
  maybeDouble(a, cond);
  return iterSum(a);
}

__native_PrepareFunctionForOptimization(iterSum);
__native_PrepareFunctionForOptimization(polySmiDouble);
assertEquals(3, iterSum([1, 2]));
assertEquals(3.5, iterSum([1.5, 2]));
assertEquals(3, polySmiDouble(false));
assertEquals(3, polySmiDouble(false));
__native_OptimizeFunctionOnNextCall(polySmiDouble);
assertEquals(3, polySmiDouble(false));
assertEquals(3.5, polySmiDouble(true));
assertOptimized(polySmiDouble);
