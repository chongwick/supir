const r = /x/;
let counter = 0;

r.exec = () => { counter++; return null; }

function f() {
  r.test("ABcd");
}

__native_PrepareFunctionForOptimization(f);
f();
assertEquals(1, counter);
__native_OptimizeFunctionOnNextCall(f);

f();
assertEquals(2, counter);
