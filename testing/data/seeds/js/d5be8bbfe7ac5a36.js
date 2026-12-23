function* h() { try {yield 42} finally {yield 43} };
function* g() { yield* h(); };

__native_PrepareFunctionForOptimization(g);
let x = g();
x.next();
__native_OptimizeFunctionOnNextCall(g);
x.throw(670);
try { x.next() } catch (e) { }
