function bar() {
  let x = undefined;
  x++;
  glo = x;
  return x;
}

const o = {};
o[Symbol.iterator] = bar;

function foo() {
  for (let i = 0; i < 2; i++) {
    try { [] = o; } catch {}
  }
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
