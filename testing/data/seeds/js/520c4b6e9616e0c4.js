let count = 0;
function compile() {
  // Each case compiles its own source, since a -0 result changes the
  // multiplication's feedback.
  const mul =
      new Function('a', 'b', `return (a | 0) * (b | 0);  // ${count++}`);
  __native_PrepareFunctionForOptimization(mul);
  mul(3.5, 4.5);  // Number feedback for the `| 0`s, so no Smi checks.
  mul(5, 6);
  __native_OptimizeMaglevOnNextCall(mul);
  mul(7, 8);
  assertMaglevved(mul);
  return mul;
}

for (const [a, b] of [[0, 0], [0, 1], [1, 0], [0, 0x7fffffff],
                      [0x7fffffff, 0]]) {
  const mul = compile();
  assertTrue(Object.is(mul(a, b), 0));
  assertMaglevved(mul);
}

for (const [a, b] of [[0, -1], [-1, 0], [0, -0x7fffffff], [-0x7fffffff, 0],
                      [0, -0x80000000], [-0x80000000, 0]]) {
  const mul = compile();
  assertTrue(Object.is(mul(a, b), -0));
}
