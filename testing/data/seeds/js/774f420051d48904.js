function foo() {
  var sum = 0;
  A: for (var i = 0; i < 5; i++) {
    B: for (var j = 0; j < 5; j++) {
         __native_PrepareFunctionForOptimization(foo);
      C: for (var k = 0; k < 10; k++) {
        if (k === 5) __native_OptimizeOsr();
        if (k === 6) break B;
        sum++;
      }
    }
  }
  return sum;
}
__native_PrepareFunctionForOptimization(foo);
assertEquals(30, foo());
__native_PrepareFunctionForOptimization(foo);
assertEquals(30, foo());

function bar(a) {
  var sum = 0;
  A: for (var i = 0; i < 5; i++) {
    B: for (var j = 0; j < 5; j++) {
         __native_PrepareFunctionForOptimization(bar);
      C: for (var k = 0; k < 10; k++) {
        sum++;
        __native_OptimizeOsr();
        if (a === 1) break A;
        if (a === 2) break B;
        if (a === 3) break C;
      }
    }
  }
  return sum;
}
__native_PrepareFunctionForOptimization(bar);
assertEquals(1, bar(1));
__native_PrepareFunctionForOptimization(bar);
assertEquals(1, bar(1));

__native_PrepareFunctionForOptimization(bar);
assertEquals(5, bar(2));
__native_PrepareFunctionForOptimization(bar);
assertEquals(5, bar(2));

__native_PrepareFunctionForOptimization(bar);
assertEquals(25, bar(3));
__native_PrepareFunctionForOptimization(bar);
assertEquals(25, bar(3));
