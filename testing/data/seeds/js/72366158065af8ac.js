function g(a, b) {
  let s = 0;
  for (let c = 0, i = a, j = b; c < 3; [i, j] = [j, i]) {
    s += i + j;
    c++;
  }
  return s;
}

__native_PrepareFunctionForOptimization(g);
assertEquals(g(8, 3), 33);
__native_OptimizeFunctionOnNextCall(g);
assertEquals(g(8, 3), 33);


// Using a variable as the number of iterations ("a") so that the loop cannot be
// fully unrolled.
function f(a, b) {
  let s = 0;
  for (let c = 0, i = a, j = b; c < a; [i, j] = [j, i]) {
    s += i + j;
    c++;
  }
  return s;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(f(8, 3), 88);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(f(8, 3), 88);
