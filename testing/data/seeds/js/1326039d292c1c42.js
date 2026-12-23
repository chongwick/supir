const proto = { a: 1 };
Object.setPrototypeOf(Array.prototype, proto);
Object.defineProperty(Array.prototype, "concat", { enumerable: true, value: 1 });
__native_ToFastProperties(proto);

function tag(x) {
  return x;
}

function foo(b) {
  if (b) {
    tag`hello`;
  }
  proto.a = 1;
}

__native_PrepareFunctionForOptimization(foo);
foo(false);
foo(false);
__native_OptimizeFunctionOnNextCall(foo);
foo(true);
assertEquals(1, proto.a);
