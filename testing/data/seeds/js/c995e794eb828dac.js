function func() {}
function foo(x) {
  return x instanceof func;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();

let custom_has_instance_runs = 0;
Object.defineProperty(func, Symbol.hasInstance, {
  value: function() {
    custom_has_instance_runs++;
    return true;
  }
});

assertTrue(foo());
assertEquals(custom_has_instance_runs, 1);
