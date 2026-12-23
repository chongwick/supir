function foo(c, o, other) {

  let base = o.x;
  let initial_y = base.y;
  let ret = initial_y;

  let loop_phi = base;

  for (let i = 0; i < 42; i++) {
    // First iteration: no replacement for {loop_phi}.
    // Second iteration: {loop_phi} has {base} has replacement

    // First iteration: {inner_phi} will have {base} as replacement.
    // Second iteration: no replacement (because {o.x} gets invalidated later).
    let inner_phi = c ? o.x : base;

    // First iteration: not load eliminated because {loop_phi} has no
    // replacement.
    // Second iteration: replaced by {initial_y} since {loop_phi} is replaced
    // by {base}.
    ret = loop_phi.y;

    // Invalidate {o.x}, this will trigger initial revisit of the loop.
    o.x = other;

    loop_phi = inner_phi;
  }

  return ret;
}

let o1 = { x : { y : 17 } };
let o2 = { y : 29 };

__native_PrepareFunctionForOptimization(foo);
assertEquals(29, foo(true, o1, o2));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(29, foo(true, o1, o2));
