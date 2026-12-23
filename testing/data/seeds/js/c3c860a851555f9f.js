function foo(o) {
  o.x = 42;
}

__native_PrepareFunctionForOptimization(foo);
let o1 = new String("abc");
foo(o1);
assertEquals(42, o1.x);

let o2 = new String("def");
o2.y = 17;
foo(o2);
assertEquals(42, o2.x);

__native_OptimizeFunctionOnNextCall(foo);
let o3 = new String("ghi");
foo(o3);
assertEquals(42, o3.x);
