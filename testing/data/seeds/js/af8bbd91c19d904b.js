var stringWrapper = new String('constant');

function add(a) {
  return a + stringWrapper;
}
__native_PrepareFunctionForOptimization(add);

const string = 'first';

assertEquals('firstconstant', add(string));
__native_OptimizeFunctionOnNextCall(add);

assertEquals('firstconstant', add(string));
assertOptimized(add);

// Invalidate the protector.
stringWrapper.valueOf = () => 'value';

assertUnoptimized(add);
assertEquals('firstvalue', add(string));
