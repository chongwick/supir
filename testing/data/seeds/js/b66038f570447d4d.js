function mkbar() { return function(x) { x.p } }
var bar0 = mkbar();
var bar = mkbar(); // disable context specialization by creating two closures
function foo(x) { bar(x) }

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(mkbar);

// Create map transitions such that a's final map is not stable.
var dummy = [];
dummy.p = 0;
dummy.q = 0;

var a = [];
a.p = 42;

var b = [];
b.p = 42;

// Warm-up.
foo(a);
foo(a);

// Trigger optimization of bar, based on PACKED_SMI_ELEMENTS feedback.
__native_OptimizeFunctionOnNextCall(bar);
bar(a);
__native_PrepareFunctionForOptimization(bar);
assertOptimized(bar);

// Change a's map from PACKED_SMI_ELEMENTS to PACKED_ELEMENTS and run new
// instance of mkbar() in the interpreter s.t. bar's load feedback changes
// accordingly (thanks to feedback vector sharing).
a[0] = {};
mkbar()(a);
// This deoptimizes bar
assertUnoptimized(bar);

// Instead we trigger optimization of foo, which will inline bar (this time
// based on the new PACKED_ELEMENTS map.
__native_OptimizeFunctionOnNextCall(foo);
foo(a);
assertOptimized(foo);
__native_PrepareFunctionForOptimization(foo);

// Now call the optimized foo on an object that has the old PACKED_SMI_ELEMENTS
// map. This will lead to an eager deopt of foo when the inlined bar sees that
// old map.
foo(b);
assertUnoptimized(foo);

// Now ensure there is no deopt-loop. There used to be a deopt-loop because, as
// a result of over-eager checkpoint elimination, we used to deopt into foo
// (right before the call to bar) rather than into bar (right before the load).
__native_OptimizeFunctionOnNextCall(foo);
foo(b);
assertOptimized(foo);
