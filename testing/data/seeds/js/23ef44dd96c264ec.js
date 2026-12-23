function empty() { }

// bytecode length of non_eager_inlined() is not smaller than
// max_inlined_bytecode_size_small()
// ShouldEagerInlineCall() returns false
// non_eager_inlined() avoids greedy inlining
function non_eager_inlined(bool) {
  if (bool) { empty(); empty(); empty(); }
}

function target() {
  // there must be at least 1 inlined function in maglev graph to proceed
  // non-eager inlining empty() is greedy-inlined in maglev
  // graph building phase
  empty();

  let tmp;
  try {
    throw tmp = non_eager_inlined();
  } catch (e) {
    // insert phi node to exception handler block
    return tmp;
  }
}

__native_PrepareFunctionForOptimization(empty);
__native_PrepareFunctionForOptimization(non_eager_inlined);
__native_PrepareFunctionForOptimization(target);
target();
__native_OptimizeFunctionOnNextCall(target);
target();
