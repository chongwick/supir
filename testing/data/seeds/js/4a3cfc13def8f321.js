function foo(o) {
  return "x" in o;
}

__native_PrepareFunctionForOptimization(foo);
let o1 = new String("abc");
assertEquals(false, foo(o1));

let o2 = new String("def");
o2.x = 17;
assertEquals(true, foo(o2));
print(foo(o2));

__native_OptimizeFunctionOnNextCall(foo);
let o3 = new String("ghi");
assertEquals(false, foo(o3));
o3.x = 42;
assertEquals(true, foo(o3));
