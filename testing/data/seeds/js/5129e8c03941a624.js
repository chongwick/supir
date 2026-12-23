function hasInstance(x) {
  __native_DeoptimizeFunction(bar);
  return 5;
}

function Foo() {}
Object.defineProperty(Foo, Symbol.hasInstance, {
  value: hasInstance
})

let foo = new Foo();

function bar(x) {
  return x instanceof Foo;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(hasInstance);
assertTrue(bar(foo));
assertTrue(bar(foo));

__native_OptimizeMaglevOnNextCall(bar);
assertTrue(bar(foo));
