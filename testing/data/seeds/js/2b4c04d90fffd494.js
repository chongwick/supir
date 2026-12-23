function typeofDirectly() {
  return typeof{} === 'undefined';
};
__native_PrepareFunctionForOptimization(typeofDirectly);
typeofDirectly();
typeofDirectly();
__native_OptimizeFunctionOnNextCall(typeofDirectly);
typeofDirectly();

function typeofViaVariable() {
  var foo = typeof{};
  return foo === "undefined";
};
__native_PrepareFunctionForOptimization(typeofViaVariable);
typeofViaVariable();
typeofViaVariable();
__native_OptimizeFunctionOnNextCall(typeofViaVariable);
typeofViaVariable();

function typeofMinifiedDirectly() {
  return typeof{}>'u';
};
__native_PrepareFunctionForOptimization(typeofMinifiedDirectly);
typeofMinifiedDirectly();
typeofMinifiedDirectly();
__native_OptimizeFunctionOnNextCall(typeofMinifiedDirectly);
typeofMinifiedDirectly();

function typeofMinifiedNotUndefinedDirectly() {
  return typeof{}<'u';
};
__native_PrepareFunctionForOptimization(typeofMinifiedNotUndefinedDirectly);
typeofMinifiedNotUndefinedDirectly();
typeofMinifiedNotUndefinedDirectly();
__native_OptimizeFunctionOnNextCall(typeofMinifiedNotUndefinedDirectly);
typeofMinifiedNotUndefinedDirectly();

// Test typeof on right side: 'u' < typeof(x) is equivalent to typeof(x) > 'u'
function typeofMinifiedReversed() {
  return 'u'<typeof{};
};
__native_PrepareFunctionForOptimization(typeofMinifiedReversed);
typeofMinifiedReversed();
typeofMinifiedReversed();
__native_OptimizeFunctionOnNextCall(typeofMinifiedReversed);
typeofMinifiedReversed();

// Test typeof in if statement (test context) - should use InvertControlFlow
function typeofInIfStatement(x) {
  if (typeof x < 'u') return 1;
  return 0;
};
__native_PrepareFunctionForOptimization(typeofInIfStatement);
assertEquals(1, typeofInIfStatement("string"));
assertEquals(0, typeofInIfStatement(undefined));
__native_OptimizeFunctionOnNextCall(typeofInIfStatement);
assertEquals(1, typeofInIfStatement("string"));
assertEquals(0, typeofInIfStatement(undefined));

// Test typeof > 'u' in if statement
function typeofGreaterInIfStatement(x) {
  if (typeof x > 'u') return 1;
  return 0;
};
__native_PrepareFunctionForOptimization(typeofGreaterInIfStatement);
assertEquals(0, typeofGreaterInIfStatement("string"));
assertEquals(1, typeofGreaterInIfStatement(undefined));
__native_OptimizeFunctionOnNextCall(typeofGreaterInIfStatement);
assertEquals(0, typeofGreaterInIfStatement("string"));
assertEquals(1, typeofGreaterInIfStatement(undefined));

// Test 'u' > typeof(x) in if statement (equivalent to typeof(x) < 'u')
function typeofReversedInIfStatement(x) {
  if ('u' > typeof x) return 1;
  return 0;
};
__native_PrepareFunctionForOptimization(typeofReversedInIfStatement);
assertEquals(1, typeofReversedInIfStatement("string"));
assertEquals(0, typeofReversedInIfStatement(undefined));
__native_OptimizeFunctionOnNextCall(typeofReversedInIfStatement);
assertEquals(1, typeofReversedInIfStatement("string"));
assertEquals(0, typeofReversedInIfStatement(undefined));
