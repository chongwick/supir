const kCases = [
  [104035.5, 1126016297242739.0],
  [104062.5, 1126893218994140.5],
  [104161.5, 1130112493874283.5],
  [104165.5, 1130242694291086.5],
  [104167.5, 1130307798249422.0],
  [104169.5, 1130372904707777.5],
  [104177.5, 1130633355542359.5],
  [104187.5, 1130958975341797.0],
  [104191.5, 1131089240764736.0],
  [104195.5, 1131219516190059.0],
  [104215.5, 1131871043365874.0],
  [104221.5, 1132066550289288.5],
];

function test(body) {
  const f = new Function('b', body);
  __native_PrepareFunctionForOptimization(f);
  const expected = f(true);
  f(false);
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(expected, f(true));
}

for (const [base, rounded] of kCases) {
  // The other phi input is far below `rounded`, so the comparison can only be
  // folded if the typer thinks `base ** 3` is below `rounded`.
  test(`
    let x = b ? ${base} : 2.5;
    return x ** 3 < ${rounded};
  `);
  // The other phi input is far above `rounded`, so the comparison can only be
  // folded if the typer thinks `base ** 3` is above `rounded`.
  test(`
    let x = b ? ${base} : 1000000.5;
    return x ** 3 > ${rounded};
  `);
}
