function bar(a) {
  return a[0];
}

function foo(...args) {
  return bar(args, holey_doubles);
}

const holey_doubles = [,3.14,5.1];

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);

bar(holey_doubles)
bar(["ab", 5]    )
bar(holey_doubles)
bar(["ab", 5]    )

assertEquals(1, foo(1, 3.14));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo(1, 3.14));
