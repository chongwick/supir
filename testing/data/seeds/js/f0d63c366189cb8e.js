function foo(a) {
  a = "" + Math.abs(a);
  return a.charCodeAt(0);
}

// Add '1' to the number to string table (as SeqString).
__native_PrepareFunctionForOptimization(foo);
String.fromCharCode(49);
// Turn the SeqString into a ThinString via forced internalization.
const o = {};
o[1..toString()] = 1;

assertEquals(49, foo(1));
assertEquals(49, foo(1));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(49, foo(1));
