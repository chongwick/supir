function foo(obj) {
  return obj.p;
}

let ab1 = new ArrayBuffer();
let ta1 = new Int32Array(ab1);
__native_ArrayBufferDetach(ab1);
ta1.p = 1;
__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo(ta1));

let ab2 = new ArrayBuffer();
let ta2 = new Int32Array(ab2);
__native_ArrayBufferDetach(ab2);
ta2.p = 1.1;
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1.1, foo(ta2));
