var stringConstant = 'a long enough string constant';
function foo(s) {
  return stringConstant + s;
}
__native_PrepareFunctionForOptimization(foo);

foo(new String(' and more stuff'));

__native_OptimizeFunctionOnNextCall(foo);

let result = foo(new String(' and more'));
assertFalse(__native_StringIsFlat(result));
assertOptimized(foo);
