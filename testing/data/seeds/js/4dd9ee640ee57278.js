function add(a, b) {
  return a + b;
}
__native_PrepareFunctionForOptimization(add);

const string = 'first';
const stringWrapper = new String('second');

assertEquals('firstsecond', add(string, stringWrapper));
__native_OptimizeFunctionOnNextCall(add);

assertEquals('firstsecond', add(string, stringWrapper));
assertOptimized(add);

// Also passing the params the other way around is supported (both params are
// of type "string or string wrapper").

assertEquals('secondfirst', add(stringWrapper, string));
assertOptimized(add);

assertEquals('firstfirst', add(string, string));
assertOptimized(add);

assertEquals('secondsecond', add(stringWrapper, stringWrapper));
assertOptimized(add);

// Invalidate the protector.
stringWrapper.valueOf = () => 'third';

assertUnoptimized(add);
assertEquals('firstthird', add(string, stringWrapper));
