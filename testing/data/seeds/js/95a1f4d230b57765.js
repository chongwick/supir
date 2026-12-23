let left = "a".repeat(100) + "b".repeat(100);
Object.defineProperty(globalThis, 'left_glob', {
  value: left,
  writable: false,
  configurable: false
});

function f() {
  return left_glob + left_glob + "c";
}

const expected = left + left + "c";

__native_PrepareFunctionForOptimization(f);
assertEquals(expected, f());

__native_BlockAt('NewConsString', 10000);
__native_OptimizeFunctionOnNextCall(f, "concurrent");
assertEquals(expected, f());

assertTrue(__native_WaitUntilBlocked('NewConsString', 10000));

// Internalize the string. This will mutate the string on the main thread
// and turn it into a ThinString, right while the background thread is
// stopped at NewConsString.
__native_InternalizeString(left);

assertTrue(__native_Resume('NewConsString'));
__native_WaitForBackgroundOptimization();
assertEquals(expected, f());
