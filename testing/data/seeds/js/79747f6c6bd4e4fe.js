function simple_return_in_the_peel(n) {
  let acc = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    if (n == 1) return acc;
  }
  return acc;
}
__native_PrepareFunctionForOptimization(simple_return_in_the_peel);
simple_return_in_the_peel(20);
simple_return_in_the_peel(1);
__native_OptimizeFunctionOnNextCall(simple_return_in_the_peel);
simple_return_in_the_peel(20);
assertOptimized(simple_return_in_the_peel);

function simple_return(n) {
  let acc = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    if (i == 3) return acc;
  }
  return acc;
}
__native_PrepareFunctionForOptimization(simple_return);
simple_return(20);
simple_return(0);
__native_OptimizeFunctionOnNextCall(simple_return);
simple_return(20);
assertOptimized(simple_return);


function simple_deopt_in_the_peel(n) {
  let acc = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    if (n == 1) deopt();
  }
  return acc;
}
__native_PrepareFunctionForOptimization(simple_deopt_in_the_peel);
simple_deopt_in_the_peel(20);
__native_OptimizeFunctionOnNextCall(simple_deopt_in_the_peel);
simple_deopt_in_the_peel(20);
assertOptimized(simple_deopt_in_the_peel);
try { simple_deopt_in_the_peel(1); } catch(e) {}
assertUnoptimized(simple_deopt_in_the_peel);

function simple_deopt(n) {
  let acc = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    if (i == 3) deopt();
  }
  return acc;
}
__native_PrepareFunctionForOptimization(simple_deopt);
simple_deopt(2);
__native_OptimizeFunctionOnNextCall(simple_deopt);
simple_deopt(2);
assertOptimized(simple_deopt);
try { simple_deopt(4); } catch(e) {}
assertUnoptimized(simple_deopt);
