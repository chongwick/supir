function f() {
  return 42;
}

function g() {
  return 52;
}

__native_NeverOptimizeFunction(f);

function foo(cond) {
  let func;
  if (cond) {
    func = f;
  } else {
    func = g;
  }
  func();
}

__native_PrepareFunctionForOptimization(foo);
foo(true);
foo(false);
__native_OptimizeFunctionOnNextCall(foo);
foo(true);
foo(false);

// Just a sanitary check, we have a DCHECK in js-inlining.cc to make sure
// f is not inlined into foo.
assertUnoptimized(f);
