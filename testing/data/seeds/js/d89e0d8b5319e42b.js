var expect_interpreted = true;

class C {
  get prop() {
    return 42;
  }
  set prop(v) {
    if (!__native_IsDictPrototypesEnabled()) {
      // TODO(v8:11457) If v8_dict_prototypes is enabled, then C.prototype is a
      // dictionary mode object and we cannot inline the call to this setter,
      // yet.
      assertEquals(expect_interpreted, __native_IsBeingInterpreted());
    }
    __native_TurbofanStaticAssert(v === 43);
  }
}

const c = new C();

function foo() {
  assertEquals(expect_interpreted, __native_IsBeingInterpreted());
  __native_TurbofanStaticAssert(c.prop === 42);
  c.prop = 43;
}

__native_PrepareFunctionForOptimization(
    Object.getOwnPropertyDescriptor(C.prototype, 'prop').get);
__native_PrepareFunctionForOptimization(
    Object.getOwnPropertyDescriptor(C.prototype, 'prop').set);
__native_PrepareFunctionForOptimization(foo);

foo();
foo();
expect_interpreted = false;
__native_OptimizeFunctionOnNextCall(foo);
foo();
