function bar(a) {
  var x = a[0];
  return x == undefined;
}

__native_PrepareFunctionForOptimization(bar);
// Make the keyed load be polymorphic on holey smi and holey fast.
bar([, 2, 3]);
bar([, 'two', 'three']);
bar([, 2, 3]);

__native_OptimizeFunctionOnNextCall(bar);
bar([, 2, 3]);
// Verify that loading the hole doesn't cause deoptimization.
assertOptimized(bar);
