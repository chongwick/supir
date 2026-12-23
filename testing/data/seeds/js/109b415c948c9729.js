bar = undefined;
function foo() {
  try {
    let i = 0;
    let v;
    bar = function () { i++; };
    while (i < 6) {
      bar();
      v = i;
      if (i == 5) __native_OptimizeOsr();
    }
    return v;
  } catch (e) {}
}
__native_PrepareFunctionForOptimization(foo);
foo();
assertEquals(6, foo());
