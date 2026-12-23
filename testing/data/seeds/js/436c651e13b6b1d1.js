function* MyGen() {
  yield 45;
  yield 41;
  yield 18;
}

function foo() {
  let gen = MyGen();
  return gen.next().value + gen.next().value + gen.next().value;
}

__native_PrepareFunctionForOptimization(MyGen);
__native_PrepareFunctionForOptimization(foo);
assertEquals(104, foo());
assertEquals(104, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(104, foo());
