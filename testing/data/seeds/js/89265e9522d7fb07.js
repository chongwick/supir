function deopt() {
  try {
  } catch (e) {
  }  // Avoid inlining.
  __native_DeoptimizeFunction(outer);
  for (var i = 0; i < 10; i++) gc();  // Force code flushing.
}

function outer(should_deopt) {
  inner(should_deopt);
};
__native_PrepareFunctionForOptimization(outer);
function inner(should_deopt) {
  if (should_deopt) deopt();
}

outer(false);
outer(false);
__native_OptimizeFunctionOnNextCall(outer);
outer(true);
