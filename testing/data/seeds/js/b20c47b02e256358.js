function CreateResizableArrayBuffer(byteLength, maxByteLength) {
  return new ArrayBuffer(byteLength, {
    maxByteLength: maxByteLength
  });
}

function foo(val) {
  return val.length;
}

let arr = new ArrayBuffer(32);
let intArr = new Int32Array(arr);

__native_PrepareFunctionForOptimization(foo);
foo(intArr);
foo(new Int32Array(CreateResizableArrayBuffer(16, 40)));
arr.transfer(764230);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo(intArr));
