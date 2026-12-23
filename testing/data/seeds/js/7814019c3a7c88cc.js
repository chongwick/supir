function unusedLiteral(s, deopt) {
  const re = /a+/g;
  __native_AssertEscapeAnalysisElided(re);
  if (deopt) {
    // Unreached during warmup, so this is an eager deopt that materializes
    // the literal.
    return [re];
  }
  return s.length;
}

__native_PrepareFunctionForOptimization(unusedLiteral);
assertEquals(3, unusedLiteral('aab', false));
assertEquals(3, unusedLiteral('aab', false));

__native_OptimizeFunctionOnNextCall(unusedLiteral);
assertEquals(3, unusedLiteral('aab', false));
assertOptimized(unusedLiteral);

const [re] = unusedLiteral('aab', true);
assertUnoptimized(unusedLiteral);
gc();
assertTrue(re instanceof RegExp);
assertEquals('a+', re.source);
assertEquals('g', re.flags);
assertEquals(0, re.lastIndex);
assertEquals(['aa'], re.exec('baab'));
assertEquals(3, re.lastIndex);
