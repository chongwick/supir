function add(a, b) {
  return a + b;
}
__native_PrepareFunctionForOptimization(add);

const string = 'first';
const stringWrapper = new String('second');

assertEquals('firstsecond', add(string, stringWrapper));
__native_OptimizeMaglevOnNextCall(add);

assertEquals('firstsecond', add(string, stringWrapper));
assertMaglevved(add);

// Also passing the params the other way around is supported (both params are
// of type "string or string wrapper").

assertEquals('secondfirst', add(stringWrapper, string));
assertMaglevved(add);

assertEquals('firstfirst', add(string, string));
assertMaglevved(add);

assertEquals('secondsecond', add(stringWrapper, stringWrapper));
assertMaglevved(add);

// Invalidate the protector.
stringWrapper.valueOf = () => 'third';

assertUnoptimized(add);
assertEquals('firstthird', add(string, stringWrapper));
