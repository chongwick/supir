function bar(do_throw) {
  if (do_throw) {
    throw 'lol';
  }
}

let arr = [1.5, undefined];

function foo(index, do_throw) {
    let undef = arr[index];
    try {
      bar(do_throw);
      undef = 42;
      bar();
    } catch {
      return undef;
    }
}

__native_PrepareFunctionForOptimization(foo);
foo(1, false);
foo(1, true);
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(undefined, foo(1, true));
