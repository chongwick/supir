function MyObj() {
  this.x = 17;
}

function Outer() {
  this.field = 0;
}

function foo(cond) {
  let o1 = new Outer();
  let o = new MyObj();

  if (cond) {
    o.x = 19;
  } else {
    o.x = 23;
  }

  // A phi for `o.x` is created here, at the merge.
  // o1 stores this Phi.
  o1.field = o.x;

  // Now o escapes!
  global_o = o;

  // Deoptimize to reconstruct o1
  __native_DeoptimizeNow();

  return o1.field;
}

let global_o;

__native_PrepareFunctionForOptimization(MyObj);
__native_PrepareFunctionForOptimization(Outer);
__native_PrepareFunctionForOptimization(foo);

foo(true);
foo(false);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(19, foo(true));
assertEquals(23, foo(false));
