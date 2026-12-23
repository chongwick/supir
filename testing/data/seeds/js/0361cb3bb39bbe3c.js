const kChainLength = 80000;

let f = function() {};
for (let i = 0; i < kChainLength; i++) {
  const g = function() {};
  g.prototype = f;
  if (i % 2) new g();  // Materializes an initial map with prototype {f}.
  f = g;
}

const head = f;
function call_head() { return head(); }

__native_PrepareFunctionForOptimization(call_head);
call_head();
__native_OptimizeFunctionOnNextCall(call_head);
assertEquals(undefined, call_head());
