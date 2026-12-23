function bar() {}
__native_NeverOptimizeFunction(bar);

const offset = 0x1fffffff;

function foo() {
  let arr = [3.3, , 4.5];

  bar();

  return arr.at(offset);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo());
