function canOptimizeWithTurbofan() {
  function probe() {
    return 1;
  }
  __native_PrepareFunctionForOptimization(probe);
  probe();
  __native_OptimizeFunctionOnNextCall(probe);
  return (
      (__native_GetOptimizationStatus(probe) &
       V8OptimizationStatus.kMarkedForOptimization) !== 0);
}

const turbofan_enabled = canOptimizeWithTurbofan();

// 1. Terminal Turbolev Maglev graph-building bailout: a generator with enough
// parameters and locals hits `input_count > Node::kMaxInputs` in
// `VisitSuspendGenerator`, aborting with `kTurbofanGraphBuildingFailed` and
// disabling future TurboFan optimization.
const params = Array.from({length: 65520}, (_, i) => 'p' + i).join(',');
const locals =
    Array.from({length: 20}, (_, i) => `let l${i} = ${i};`).join('');
const sum = Array.from({length: 20}, (_, i) => `l${i}`).join('+');
const gen = new Function(
    `return function* gen(${params}) { ${locals} yield 1; return ${sum}; }`)();

__native_PrepareFunctionForOptimization(gen);
assertEquals(1, gen().next().value);
assertEquals(1, gen().next().value);

__native_OptimizeFunctionOnNextCall(gen);
assertEquals(1, gen().next().value);
assertUnoptimized(gen);

__native_OptimizeFunctionOnNextCall(gen);
assertEquals(
    0, __native_GetOptimizationStatus(gen) & V8OptimizationStatus.kMarkedForOptimization);

// 2. Non-terminal Turbolev Maglev graph-building bailout: OSR into an
// unreachable entrypoint aborts with `kOsrEntrypointUnreachable`, which must
// not disable future TurboFan optimization.
__native_DebugToggleBlockCoverage(true);
try {
  // Compile `osr_fn` while block coverage is active so the catch block of the
  // empty `try` is emitted with an unreachable loop header (`range_start ==
  // range_end`), causing `OsrPrewalk` to abort with
  // `kOsrEntrypointUnreachable`.
  const osr_fn = new Function('do_osr', `
    if (do_osr) __native_OptimizeOsr();
    try {
    } catch (e) {
      for (let i = 0; i < 5; i++) {}
    }
    return 42;
  `);

  __native_PrepareFunctionForOptimization(osr_fn);
  assertEquals(42, osr_fn(false));

  // Tier up to Maglev first (when not redirected to TurboFan) so `%OptimizeOsr`
  // targets TurboFan/Turbolev OSR even when Maglev OSR is enabled.
  if ((__native_GetOptimizationStatus(osr_fn) &
       V8OptimizationStatus.kOptimizeMaglevOptimizesToTurbofan) === 0) {
    __native_OptimizeMaglevOnNextCall(osr_fn);
    assertEquals(42, osr_fn(false));
  }

  assertEquals(42, osr_fn(true));

  __native_OptimizeFunctionOnNextCall(osr_fn);
  if (turbofan_enabled && !isTurboFanned(osr_fn)) {
    assertNotEquals(
        0,
        __native_GetOptimizationStatus(osr_fn) &
            V8OptimizationStatus.kMarkedForOptimization);
    assertEquals(42, osr_fn(false));
    assertOptimized(osr_fn);
  }
} finally {
  __native_DebugToggleBlockCoverage(false);
}
