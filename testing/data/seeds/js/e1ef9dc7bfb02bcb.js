function f() {}

function main() {
  f();
  // The array literals are inlined allocations created by the graph builder.
  // The iterator allocated for the second {entries} call must not be folded
  // into the allocation block of the first iterator, since the second array
  // literal allocates in between (and could thus trigger a GC, after which
  // the first block is not the most recent young allocation anymore).
  [].entries();
  [].entries();
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(main);
main();
__native_OptimizeMaglevOnNextCall(main);
main();
