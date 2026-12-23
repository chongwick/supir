function Obj() {
  this.x = 1.5;
}

var arr = [];

function f() {
  let a = new Obj();
  let b = new Obj();
  let c = new Obj();
  for (let i = 0; i < 42; i++) {
    b.x = c.x;
    arr[1048182] = {};
    a.x = b.x;
  }
  return a.x;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(1.5, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1.5, f());
