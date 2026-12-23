var foo = { x : 0, y : 1 }

function f(b) {
  h(b);
  return foo.x;
}

function h(b) {
  g(b);
  return foo.x;
}

function g(b) {
  if (b) {
    foo = { x : 536 };
  } // It should trigger an eager deoptimization when b=true.
}

__native_PrepareFunctionForOptimization(f);
f(false); f(false);
__native_OptimizeFunctionOnNextCall(f);
f(false);
assertEquals(f(true), 536);
