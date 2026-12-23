function Foo() {}

function f() {
  return [42].map(_ => 88);
}

let y;

__native_PrepareFunctionForOptimization(f);

y = f();
assertFalse(y instanceof Foo);
assertInstanceof(y, Array);

y = f();
assertFalse(y instanceof Foo);
assertInstanceof(y, Array);

__native_OptimizeFunctionOnNextCall(f);

y = f();
assertFalse(y instanceof Foo);
assertInstanceof(y, Array);

assertTrue(Reflect.defineProperty(Array, Symbol.species, {value: Foo}));

y = f();
assertInstanceof(y, Foo);
assertFalse(y instanceof Array);
