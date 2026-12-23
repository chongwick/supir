function testReflectGet2Args() {
  let obj = { a: 1 };
  let result = Reflect.get(obj, "a");
  return result;
}

__native_PrepareFunctionForOptimization(testReflectGet2Args);
assertEquals(1, testReflectGet2Args());
__native_OptimizeFunctionOnNextCall(testReflectGet2Args);
assertEquals(1, testReflectGet2Args());

let objWithGetter = {
  get a() { return this.x; },
  x: 1
};
let receiverWithX = { x: 2 };

function testReflectGet3ArgsWithGetter() {
  return Reflect.get(objWithGetter, "a", receiverWithX);
}

__native_PrepareFunctionForOptimization(testReflectGet3ArgsWithGetter);
assertEquals(2, testReflectGet3ArgsWithGetter());
__native_OptimizeFunctionOnNextCall(testReflectGet3ArgsWithGetter);
assertEquals(2, testReflectGet3ArgsWithGetter());

function testReflectGetPolymorphic(x) {
  return Reflect.get(x, "a");
}

let obj = { a: 1 };
__native_PrepareFunctionForOptimization(testReflectGetPolymorphic);
assertEquals(1, testReflectGetPolymorphic(obj));
__native_OptimizeFunctionOnNextCall(testReflectGetPolymorphic);
assertEquals(1, testReflectGetPolymorphic(obj));
assertThrows(() => testReflectGetPolymorphic(42), TypeError);
