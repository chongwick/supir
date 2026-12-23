function test(n1, n2, n3) {
  const pad1 = "c1 = (c1 % d) | 0;\n".repeat(n1);
  const pad2 = "c2 = (c2 % d) | 0;\n".repeat(n2);
  const pad3 = "c1 = (c1 % d) | 0;\n".repeat(n3);

  const f = new Function("s", "a", "b", "c1", "c2", "d", `
    switch (s) {
      case 0:
        ${pad1}
        if (a & 1) {
          ${pad2}
          if (b & 1) {
            ${pad3}
            return 1 + c1 + c2;
          }
        }
      case 1: return 2;
      case 2: return 3;
      case 3: return 4;
      case 4: return 5;
      case 5: return 6;
    }
    return 7;
  `);

  __native_PrepareFunctionForOptimization(f);
  for (let i = 0; i < 5; i++) {
    assertEquals(4, f(0, 1, 1, 7, 8, 3));
  }
  __native_OptimizeMaglevOnNextCall(f);

  assertEquals(4, f(0, 1, 1, 7, 8, 3));
  assertEquals(2, f(1, 1, 1, 7, 8, 3));
  assertEquals(2, f(0, 0, 1, 7, 8, 3));
  assertEquals(2, f(0, 1, 0, 7, 8, 3));
  assertEquals(6, f(5, 1, 1, 7, 8, 3));
  assertEquals(7, f(9, 1, 1, 7, 8, 3));
}

for (const n of [110, 140, 175, 220, 275, 345, 430]) {
  test(n, n, n);
}
test(500, 500, 400);
