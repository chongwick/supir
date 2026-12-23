function foo() {
  const a = {};
  const b = [];
  const unused = {__proto__: [], p1: a, p2: 0, p3: 0, p4: 0};

  function inline(x) { x.gaga; }

  inline(a);
  inline(b);

  b.p1 = 42;
}


__native_PrepareFunctionForOptimization(foo);
for (var i = 0; i < 10; i++) foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
