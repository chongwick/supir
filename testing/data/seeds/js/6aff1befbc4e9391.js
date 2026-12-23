const obj = {};
obj[Symbol.hasInstance] = () => {};

function bar(x) {
  try {
    x.toString();
  } catch (e) {}
  return obj;
}

function foo() {
  for (let i = 0; i < 5; i++) {
    const o = bar();
    __native_OptimizeOsr();
    o instanceof o;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
