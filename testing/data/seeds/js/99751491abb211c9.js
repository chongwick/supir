function* gen() {}

let call_next = true;
function callNext(g) {
  if (!call_next) return;
  return g.next();
}
__native_PrepareFunctionForOptimization(callNext);
callNext(gen());
call_next = false;

function foo(x) {
  x.p5.length;
  callNext(x);
}
__native_PrepareFunctionForOptimization(foo);
foo({p0: 1, p1: 1, p2: 1, p3: 1, p4: 1, p5: 'a', a1: 1});
foo({p0: 1, p1: 1, p2: 1, p3: 1, p4: 1, p5: 'a', a2: 1});
foo({p0: 1, p1: 1, p2: 1, p3: 1, p4: 1, p5: 'a', a3: 1});
foo({p0: 1, p1: 1, p2: 1, p3: 1, p4: 1, p5: 'a', a4: 1});
foo({p0: 1, p1: 1, p2: 1, p3: 1, p4: 1, p5: 'a', a5: 1});
__native_OptimizeMaglevOnNextCall(foo);
foo({p0: 1, p1: 1, p2: 1, p3: 1, p4: 1, p5: 'a', a1: 1});
assertMaglevved(foo);
