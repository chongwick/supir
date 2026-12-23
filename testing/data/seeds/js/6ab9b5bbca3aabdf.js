function foo() {
  let val = [];
  val.__proto__ = RegExp();
  return Math.max(...val);
}

__native_PrepareFunctionForOptimization(foo);
assertThrows(() => foo(), TypeError,
             "Spread syntax requires ...iterable[Symbol.iterator] to be a function");

__native_OptimizeFunctionOnNextCall(foo);
assertThrows(() => foo(), TypeError,
             "Spread syntax requires ...iterable[Symbol.iterator] to be a function");
assertUnoptimized(foo);


__native_OptimizeFunctionOnNextCall(foo);
assertThrows(() => foo(), TypeError,
             "Spread syntax requires ...iterable[Symbol.iterator] to be a function");
// TF should not have speculatively optimized CallWithSpread.
assertOptimized(foo);
