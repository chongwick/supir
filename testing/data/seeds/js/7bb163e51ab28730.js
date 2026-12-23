function inlineMe(thing) {
  // Will generate array transition code, PACKED_SMI_ELEMENTS -> PACKED_ELEMENTS
  thing[2] = thing;
}
__native_PrepareFunctionForOptimization(inlineMe);

function bar() {
  // WeakSet is not an array and won't transition.
  // When `inlineMe` is inlined here, the transition branch is dead.
  inlineMe(WeakSet);

  const array = [0]; // PACKED_SMI_ELEMENTS
  inlineMe(array);
}
__native_PrepareFunctionForOptimization(bar);

bar();
bar();

__native_OptimizeMaglevOnNextCall(bar);

bar();
