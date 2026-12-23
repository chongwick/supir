function foo() {
  const o1 = {};
  o1.self = o1;

  for (let i = 0; i < 5; i++) { }

  const o2 = o1.self;
  o2.self = undefined;

  return o2;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals({self:undefined}, foo());
assertEquals({self:undefined}, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals({self:undefined}, foo());
