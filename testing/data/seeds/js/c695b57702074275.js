var stringWrapper = new String('constant');

function add(a) {
  return a + stringWrapper;
}
__native_PrepareFunctionForOptimization(add);

const string = 'first';

assertEquals('firstconstant', add(string));
__native_OptimizeMaglevOnNextCall(add);

assertEquals('firstconstant', add(string));
assertMaglevved(add);

// Invalidate the protector.
stringWrapper.valueOf = () => 'value';

assertUnoptimized(add);
assertEquals('firstvalue', add(string));
