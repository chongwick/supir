function cmpSigned(x) {
  x = x | 0;
  return (x === -1 ? 1 : 0) | (x < -1 ? 2 : 0) | (x <= -1 ? 4 : 0) |
         (-1 < x ? 8 : 0) | (x < -4095 ? 16 : 0) | (x >= -4095 ? 32 : 0);
}

function cmpUnsigned(x) {
  x = x >>> 0;
  return (x < 0xffffffff ? 1 : 0) | (x <= 0xffffffff ? 2 : 0) |
         (0xfffff001 < x ? 4 : 0) | (x >= 0xfffff001 ? 8 : 0);
}

const i32 = new Int32Array(2);

function addNeg() {
  return (i32[0] + -6) + i32[1];
}

function subNeg() {
  return (i32[0] - -6) + i32[1];
}

const vals = [
  -0x80000000, -0x7fffffff, -0x7ffffffb, -0x7ffffffa, -4096, -4095, -4094,
  -6, -2, -1, 0, 1, 6, 4095, 0x7ffffff9, 0x7ffffffa, 0x7fffffff,
];

for (const fn of [cmpSigned, cmpUnsigned]) {
  const expected = vals.map(fn);
  __native_PrepareFunctionForOptimization(fn);
  for (const v of vals) fn(v);
  __native_OptimizeFunctionOnNextCall(fn);
  for (let i = 0; i < vals.length; i++) assertEquals(expected[i], fn(vals[i]));
}

for (const [fn, delta, cases] of [
  [addNeg, -6, [
    [-0x7ffffffa, 0x7fffffff], [-4095, 0], [-1, 0], [0, 0], [6, 0],
    [0x7fffffff, -0x7fffffff], [-0x7ffffffb, 0x7fffffff],
    [-0x80000000, 0x7fffffff],
  ]],
  [subNeg, 6, [
    [-0x80000000, 0x7fffffff], [-4095, 0], [-1, 0], [0, 0], [6, 0],
    [0x7ffffff9, -0x7fffffff], [0x7ffffffa, -0x7fffffff],
    [0x7fffffff, -0x7fffffff],
  ]],
]) {
  __native_PrepareFunctionForOptimization(fn);
  i32[0] = 0;
  i32[1] = 0;
  fn();
  fn();
  __native_OptimizeFunctionOnNextCall(fn);
  for (const [x, y] of cases) {
    i32[0] = x;
    i32[1] = y;
    assertEquals(x + delta + y, fn());
  }
}
