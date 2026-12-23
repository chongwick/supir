class A extends Array {
  a = 1;
}

let flag = false;
function bar() {
  if (flag) {
    o.a = 2;
  }
  return 0;
}
function g() {
  return o.a + bar() + o.a;
}

let o = new A();
let o2 = new A();
o2.b = 2;
__native_PrepareFunctionForOptimization(g);
g();
g();
g();
g();
__native_OptimizeFunctionOnNextCall(g);
assertEquals(2, g());
flag = true;
assertEquals(3, g());
