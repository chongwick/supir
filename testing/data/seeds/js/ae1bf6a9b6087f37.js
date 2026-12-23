function strictEquals(a, b) {
  return a === b;
}

__native_PrepareFunctionForOptimization(strictEquals);

// Add the ReceiverOrNullOrUndefined feedback.
strictEquals({}, null);

__native_OptimizeFunctionOnNextCall(strictEquals);

const normalObject = {};
const undetectable = __native_GetUndetectable();

assertTrue(strictEquals(null, null));
assertFalse(strictEquals(null, undefined));
assertFalse(strictEquals(null, normalObject));
assertFalse(strictEquals(null, undetectable));

assertFalse(strictEquals(undefined, null));
assertTrue(strictEquals(undefined, undefined));
assertFalse(strictEquals(undefined, normalObject));
assertFalse(strictEquals(undefined, undetectable));

assertFalse(strictEquals(normalObject, null));
assertFalse(strictEquals(normalObject, undefined));
assertTrue(strictEquals(normalObject, normalObject));
assertFalse(strictEquals(normalObject, {}));
assertFalse(strictEquals(normalObject, undetectable));

assertFalse(strictEquals(undetectable, null));
assertFalse(strictEquals(undetectable, undefined));
assertFalse(strictEquals(undetectable, normalObject));
assertTrue(strictEquals(undetectable, undetectable));

assertOptimized(strictEquals);

// Passing a non-receiver/null/undefined as the second operand returns false
// without deopting.
assertFalse(strictEquals({}, ""));
assertOptimized(strictEquals);

// Passing an unexpected first operand deopts.
assertTrue(strictEquals("", ""));
assertUnoptimized(strictEquals);
