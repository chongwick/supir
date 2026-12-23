function SmiTaggingCanOverflow(x) {
  x = x | 0;
  if (x == 0) return;
  return x;
};
__native_PrepareFunctionForOptimization(SmiTaggingCanOverflow);
SmiTaggingCanOverflow(2147483647);
SmiTaggingCanOverflow(2147483647);
__native_OptimizeFunctionOnNextCall(SmiTaggingCanOverflow);
assertEquals(2147483647, SmiTaggingCanOverflow(2147483647));

// -----------------------------------------------------------------------------

function ModILeftCanBeNegative() {
  var x = 0;
  for (var i = -1; i < 0; ++i) x = i % 2;
  return x;
};
__native_PrepareFunctionForOptimization(ModILeftCanBeNegative);
ModILeftCanBeNegative();
__native_OptimizeFunctionOnNextCall(ModILeftCanBeNegative);
assertEquals(-1, ModILeftCanBeNegative());

// -----------------------------------------------------------------------------

function ModIRightCanBeZero() {
  var x = 0;
  for (var i = -1; i <= 0; ++i) x = 2 % i | 0;
  return x;
};
__native_PrepareFunctionForOptimization(ModIRightCanBeZero);
ModIRightCanBeZero();
__native_OptimizeFunctionOnNextCall(ModIRightCanBeZero);
ModIRightCanBeZero();
