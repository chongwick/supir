function MyObj(val) {
  this.f = val;
}

globalThis.escaped = null;
function escape(obj) {
  globalThis.escaped = obj;
}

function foo() {
  let o1 = new MyObj(1);
  let o2 = new MyObj(2);
  let o_escape = new MyObj(3); // Should escape

  // o.f will hold o1 initially, o2 in iteration 0, and o_escape in iteration 1.
  let o = new MyObj(o1);

  for (let i = 0; i < 3; i++) {
    let current = o.f;

    // Escaping the Phi. If we support Phis of candidates, this should
    // escape all inputs of 'current' (o1, o2, o_escape).
    escape(current);

    if (i == 0) {
      o.f = o2;
    } else {
      o.f = o_escape;
    }
  }

  __native_DeoptimizeNow();
  return o_escape.f;
}

__native_PrepareFunctionForOptimization(MyObj);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(3, foo());
assertEquals(3, globalThis.escaped.f);
