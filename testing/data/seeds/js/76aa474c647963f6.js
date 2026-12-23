const cases = [];
for (let i = 0; i < 65536; i++) {
  cases.push(`case ${i}:`);
}
const aborting = new Function(
    'x', `switch (x) { ${cases.join('')} default: return 0; }`);

// Inlined non-eagerly into outer, while eagerly inlining aborting (via the
// heap-number argument) on one branch and buffering a node on the surviving
// trailing return block.
function middle(cond, x) {
  if (cond) aborting(1.5);
  return x + 1;
}

function outer(cond, x) {
  return middle(cond, x);
}

__native_PrepareFunctionForOptimization(aborting);
__native_PrepareFunctionForOptimization(middle);
__native_PrepareFunctionForOptimization(outer);
__native_DisableEagerInlining(middle);
assertEquals(1, outer(true, 0));
__native_OptimizeFunctionOnNextCall(outer);
assertEquals(1, outer(true, 0));
assertEquals(2, outer(false, 1));
