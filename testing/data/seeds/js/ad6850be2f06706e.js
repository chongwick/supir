function foo(a) {
  return new String(a);
}

const obj = {
  [Symbol.toPrimitive]() {
    __native_DeoptimizeFunction(foo);
    return "I'm a very special object";
  },
};

__native_PrepareFunctionForOptimization(foo);
assertEquals(new String("I'm a very special object"), foo(obj));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(new String("I'm a very special object"), foo(obj));
