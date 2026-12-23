class C extends Object {
  bla() {}
}

const bla = C.prototype.bla;

function bar(c) {
  __native_TurbofanStaticAssert(c.bla === bla);
}

const boundC = C.bind(null);
function foo() {
  let c = new boundC();
  bar(c);
}
__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(C);
bar({});
bar({a:1});
bar({aa:1});
bar({aaa:1});
bar({aaaa:1});
bar({aaaaa:1});
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
