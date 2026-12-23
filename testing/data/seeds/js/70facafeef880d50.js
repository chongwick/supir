var caught = 0;

function foo() {
  try {
      let a = 40;
      try {
        eval("var x = 20;");
      } catch (e) {
        caught++;
      }
  } catch (e) {}
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();

assertEquals(caught, 0);
