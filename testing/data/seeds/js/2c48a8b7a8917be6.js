function MyObj() {
  this.x = 17
  this.y = 19;
}

function foo(b) {
  let o = new MyObj();

  for (let i = 0; i < 42; i++) {
    if (i != 10) {
      // Will have both maps in its feedback. This needs to be before the
      // `o.y=23` below so that it actually records the new value of `o.x`
      // before {o} gets marked as escaped (since once {o} is marked as escaped,
      // we store recording the values of its fields).
      o.x = 19;
    } else {
      // Will only have the initial map in its feedback. When revisiting the
      // loop, this will cause {o} to be marked as escaped because we can't
      // guarantee that it will pass the map check.
      o.y = 23;
    }
    // A phi for `o.x` will be inserted here.

    if (i == 17) {
      // Conditionally transitioning.
      o.z = 37;
    }

  }

  return o.x;
}

__native_PrepareFunctionForOptimization(MyObj);
__native_PrepareFunctionForOptimization(foo);
foo(true);
foo(true);

__native_OptimizeFunctionOnNextCall(foo);
foo(true);
