try {

const long = "O37".padStart(536870888);

function foo() {
  try {
  long + 'more';
  } catch (e) {}
}
__native_PrepareFunctionForOptimization(foo);

foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();

} catch (e) {

}
