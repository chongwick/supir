function test(cond, n) {
  let outer_alloc = { f1: 0 };

  let i;
  if (cond) {
    outer_alloc.f1 = 1;
    i = 0;
  } else {
    outer_alloc.f1 = 2;
    i = 0;
  }

  while (i < n) {
    let backedge_alloc = { f2: 0 };
    // Create the dependency: backedge_alloc depends on outer_alloc
    backedge_alloc.f2 = outer_alloc;
    // backedge_alloc flows into outer_alloc's Virtual Phi backedge
    outer_alloc.f1 = backedge_alloc;
    i++;
  }

  return outer_alloc.f1;
}

__native_PrepareFunctionForOptimization(test);
test(true, 1);
test(false, 1);
__native_OptimizeFunctionOnNextCall(test);
test(true, 1);
