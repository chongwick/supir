function makeNonInternalized(suffix) {
  return 'thin_string_repro_' + suffix;
}

function internalize(s) {
  const o = {};
  o[s] = 1;
}
__native_NeverOptimizeFunction(internalize);

const nonInternalized = makeNonInternalized('target_value');
const internalized = 'thin_string_repro_target_value';

let enabled = true;

function check(s) {
  if (enabled) {
    internalize(s);
    if (s === internalized) return true;
    return false;
  }
  return false;
}

function foo() {
  return check(nonInternalized);
}

__native_PrepareFunctionForOptimization(check);
__native_PrepareFunctionForOptimization(foo);

// Collect InternalizedString feedback for `===` in check().
check('other');
check(internalized);

// Collect call feedback for foo() -> check() without internalizing the
// non-internalized string before compilation.
enabled = false;
assertFalse(foo());
assertFalse(foo());

enabled = true;
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo());
