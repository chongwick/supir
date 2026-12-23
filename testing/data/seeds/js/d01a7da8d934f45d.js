function wrap(f, permissive = true) { // The default param is load-bearing
  try {
    return f();
  } catch (e) {
  }
}
__native_PrepareFunctionForOptimization(wrap);

let result = undefined;

function prettyPrint(value) {
  let hash = 0;
  for (let i = 0; i < 1; i++) {
    hash = hash << 5; // This is load-bearing.
  }
  result = value;
};
__native_PrepareFunctionForOptimization(prettyPrint);

prettyPrint({});

global = {};

function foo(v1) {
  let v2 = v1 | 0;
  let v3 = wrap(() => 3 - v2);
  global++;
  const v4 = wrap(() => v3 + v3);
  prettyPrint(v4);
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo(2147483648);
assertEquals(4294967302, result);
