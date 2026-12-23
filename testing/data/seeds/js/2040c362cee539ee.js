var gaga = 42;

function* foo(x, b) {
 if (b) return;
 x.p;
 while (true) {
   gaga;
   yield;
 }
}
__native_PrepareFunctionForOptimization(foo);
foo({p:42}, true);
foo({p:42}, true);
__native_OptimizeFunctionOnNextCall(foo);
const g = foo({p:42}, false);
