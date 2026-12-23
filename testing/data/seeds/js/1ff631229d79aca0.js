function leaf(obj) {
  try {
    // Generic call that can throw. Forces the try-catch structure to be preserved.
    obj.method();
  } catch(e) {
    // catch block
  }
  return 1; // after-try
}

function main(flag, str, obj) {
  if (flag) {
    leaf(obj);
    // Force a static deopt in Maglev.
    str.startsWith("h", "not-a-smi");
  }
  return 2;
}

__native_PrepareFunctionForOptimization(main);
__native_PrepareFunctionForOptimization(leaf);

let dummy_safe = { method() {} };
let dummy_throwing = { method() { throw "err"; } };

// Train with both to ensure the catch block is executed and preserved
main(true, "hello", dummy_safe);
main(true, "hello", dummy_throwing);
main(true, "hello", dummy_safe);

// Optimize. Maglev will inline leaf().
// The catch block is preserved because it was executed during training.
// The startsWith call at the end of the 'then' branch forces a static deopt.
__native_OptimizeMaglevOnNextCall(main);
main(true, "hello", dummy_safe);
