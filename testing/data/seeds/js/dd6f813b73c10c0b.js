function test(s) {
  const re = /a+/;
  const result = re.test(s);
  __native_AssertEscapeAnalysisElided(re);
  return result;
}

function exec(s) {
  const re = /(a+)(b)?/;
  const result = re.exec(s);
  __native_AssertEscapeAnalysisElided(re);
  return result;
}

function match(s) {
  const re = /(a+)(b)?/;
  const result = s.match(re);
  __native_AssertEscapeAnalysisElided(re);
  return result;
}

function execNamed(s) {
  const re = /(?<as>a+)/;
  const result = re.exec(s);
  __native_AssertEscapeAnalysisElided(re);
  return result;
}

function execIndices(s) {
  const re = /a+/d;
  const result = re.exec(s);
  __native_AssertEscapeAnalysisElided(re);
  return result;
}

function execThenDeopt(s, deopt) {
  const re = /a+/;
  const m = re.exec(s);
  __native_AssertEscapeAnalysisElided(re);
  if (deopt) {
    // Unreached during warmup, so this is an eager deopt that materializes
    // the literal.
    return [re, m];
  }
  return m;
}

function check() {
  assertTrue(test('xaay'));
  assertFalse(test('xy'));

  for (const f of [exec, match]) {
    const m = f('xaay');
    assertEquals(['aa', 'aa', undefined], m);
    assertEquals(1, m.index);
    assertEquals('xaay', m.input);
    assertEquals(undefined, m.groups);
    assertEquals(['ab', 'a', 'b'], f('ab'));
    assertNull(f('xy'));
  }

  assertEquals('aa', execNamed('xaay').groups.as);
  assertNull(execNamed('xy'));

  assertEquals([[1, 3]], execIndices('xaay').indices);
  assertNull(execIndices('xy'));

  assertEquals(['aa'], execThenDeopt('xaay', false));
  assertNull(execThenDeopt('xy', false));
}

const functions = [test, exec, match, execNamed, execIndices, execThenDeopt];
for (const f of functions) __native_PrepareFunctionForOptimization(f);
check();
check();
for (const f of functions) __native_OptimizeFunctionOnNextCall(f);
check();
for (const f of functions) assertOptimized(f);

const [re, m] = execThenDeopt('xaay', true);
assertUnoptimized(execThenDeopt);
gc();
assertEquals(['aa'], m);
assertEquals('a+', re.source);
assertEquals(0, re.lastIndex);
assertEquals(['a'], re.exec('a'));
