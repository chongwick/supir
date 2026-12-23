function bar() {
  const v4 = [-157755.311127503641e-15,-1000000000000.0];
  let v5 = -10;
  v5--;
  v4.a = v5;
  return v5;
}
Symbol[Symbol.iterator] = bar;
function foo() {
  try { new foo(undefined, ...Symbol, undefined); } catch (e) {}
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
