class C extends Object {
  bla() {}
}

const bla = C.prototype.bla;

function bar(c) {
  __native_TurbofanStaticAssert(c.bla === bla);
}

function foo() {
  let c = new C(...arguments);
  bar(c);
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(main);
__native_PrepareFunctionForOptimization(foo);

bar({});
bar({a:1});
bar({aa:1});
bar({aaa:1});
bar({aaaa:1});
bar({aaaaa:1});

function main() {
  return foo(1,2,3);
};

main();
main();
__native_OptimizeFunctionOnNextCall(main);
main();
