Int32Array.toString = Array;

function foo() {
  for (let i = 0; i < 5; i++) {
    const arr = [12];
    arr.a = Int32Array;
    function bar(x) {
      x.a = x;
      return arr;
    }
    bar(Int32Array);
    bar(arr);
  }
  return foo;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
