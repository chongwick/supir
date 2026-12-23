let a = 42;
function* f() {
  try {
    let a = 10;
    yield 2;
    () => a;
    return "fail"
  } catch (e) {
    return a;
  }
}

__native_PrepareFunctionForOptimization(f);
let g = f();
assertEquals({value:2, done:false}, g.next());
assertEquals({value:42, done:true}, g.throw("hello"));

__native_OptimizeFunctionOnNextCall(f);
g = f();
assertEquals({value:2, done:false}, g.next());
assertEquals({value:42, done:true}, g.throw("hello"));
