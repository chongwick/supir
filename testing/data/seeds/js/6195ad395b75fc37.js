function inline(arg0, arg1) {
    arg1[1] = 13.37;
}
function foo() {
    const obj = {
        a: 1.1,             // allocate HeapNumber
        b: [1.1, 2.2, 3.3], // allocate JSArray, allocate backing store
    };
  const alloc = Array(0);
  inline(obj, alloc);
  inline(obj, alloc);
}

__native_PrepareFunctionForOptimization(inline);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
