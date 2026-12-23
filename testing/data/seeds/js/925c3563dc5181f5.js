function f(x) {
  return x | 0;
}

__native_PrepareFunctionForOptimization(f);
f(1);
__native_OptimizeFunctionOnNextCall(f);

// stress_deopt_count == 3

f(1);
assertOptimized(f, undefined, false);

// stress_deopt_count == 2

f(1);
assertOptimized(f, undefined, false);

// stress_deopt_count == 1

f(1);
// deopt & counter reset
assertUnoptimized(f, undefined, false);

// stress_deopt_count == 3

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f(1);
assertOptimized(f, undefined, false);

// stress_deopt_count == 2

f(1);
assertOptimized(f, undefined, false);

// stress_deopt_count == 1

f(1);
// deopt & counter reset
assertUnoptimized(f, undefined, false);
