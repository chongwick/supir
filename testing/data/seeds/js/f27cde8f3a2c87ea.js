function MyObj() {
  this.x = 17;
  this.y = 19;
}
function MyObj2() {
  this.a = 1;
}
function Outer() {
  this.field = 0;
}

function foo() {
  let o = new MyObj();
  let o2 = new MyObj2();
  let o1 = new Outer();
  let o0 = new Outer();

  o.x = o2; // dependency o -> o2

  for (let i = 0; i < 42; i++) {
    o0.field = o1.field;
    o1.field = o2.a;
    o2.a = i;

    if (i != 10) {
      o.y = 23;
    } else {
      o.y = 24;
    }

    if (i == 17) {
      o.z = 37;
    }
  }

  __native_DeoptimizeNow();
  return o0.field;
}

__native_PrepareFunctionForOptimization(MyObj);
__native_PrepareFunctionForOptimization(MyObj2);
__native_PrepareFunctionForOptimization(Outer);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(39, foo());
