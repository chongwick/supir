function bar() {}
let o = {x:1, y: 2};
function foo() {
  let s;
  bar()
  for (let x in o) {
    s += x;
  }
  return s;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
assertEquals("undefinedxy", foo());
