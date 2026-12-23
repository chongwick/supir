function inlineMe(a, b) {
  for (var i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return a[i];
    }
  }
}
__native_PrepareFunctionForOptimization(inlineMe);
function foo(array) {
  inlineMe(array, ["Dog"]);
}

__native_PrepareFunctionForOptimization(foo);

foo(["Dog"]);

// Can't treat holes as undefined
Array.prototype[123] = 42;

// HOLEY_SMI_ELEMENTS
foo([,]);

__native_OptimizeMaglevOnNextCall(foo);

foo(["abc"]);
