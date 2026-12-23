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

// Pass a JSPrimitiveWrapper which is not a string wrapper.
assertEquals('first123', add(string, new Number(123)));
assertUnoptimized(add);
