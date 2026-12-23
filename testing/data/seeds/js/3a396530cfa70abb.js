let glob;

function empty() {}

function foo(a) {
  glob = 0;
  var x;
  switch (a) {
    case 1:
      let y = 1;
    case 2:
      try {
        y = 2;
        empty();
        glob++;
      } catch (e) {}
      try {
        x = y;
      } catch (e) {
        empty();
        glob++;
      }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(1);
assertEquals(1, glob);
foo(2);
assertEquals(1, glob);
__native_OptimizeMaglevOnNextCall(foo);
foo(2);
assertEquals(1, glob);
