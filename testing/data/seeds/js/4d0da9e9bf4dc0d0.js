function test(x) {
  let right = 5.0 + 10**308;
  right = Math.min(right, x%x+right);
  right = Math.max(1, right); // Float64[1, 1e+308]|NaN

  let left = 5.0;
  left = Math.min(left, x%x+left);
  left = Math.min(left-1, left);
  // "Flip range"
  left = 4.0 - left;
  left = left - 2.00084e-18; // Float64[-inf, inf]|NaN ACTUAL: -2.00084e-18
  result = left / right; // Float64[-inf, inf]|NaN ACTUAL: ***-0***
  return result;
}

__native_PrepareFunctionForOptimization(test);
test(true);
__native_OptimizeFunctionOnNextCall(test);
assertEquals(-0, test(true));
