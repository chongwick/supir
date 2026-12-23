function foo(s) {
  return s.charCodeAt(12);
}

var extern = "internalized dummy";
extern = createExternalizableString(
    '1234567890qiaipppiúöäöáœba' +
    'jalsdjasldjasdlasjdalsdjasldk');
externalizeString(extern);
__native_PrepareFunctionForOptimization(foo);
assertEquals(97, foo(extern));
assertEquals(97, foo(extern));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(97, foo(extern));
