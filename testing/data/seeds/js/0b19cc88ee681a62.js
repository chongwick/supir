var a = 42;

function g(n) {
  while (n > 0) {
    a = new Array(n);
    n--;
  }
}

g(1);

function f() {
  g();
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
assertEquals(1, a.length);
