const n = 10;
const a = [undefined];

function foo() {
  return a[0];
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(test);

function test() {
    var c  = 0;
    for (var i = 0; i < n; i++) {
      if(undefined == foo()) c++;
      if(i == 2) __native_OptimizeOsr();
    }
    return c;
}

assertEquals(n, test());
assertEquals(n, test());
