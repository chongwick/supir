function f() { this.x = 1; }
for (var i = 0; i < 10; i++) new f();

function foo() {
  var obj = new f();
  obj.y = -1073741825;
  return obj;
}

function bar(t) {
  var arr = [];
  for (var p in t){
    arr.push([ t[p]]);
  }
  return arr;
}

function test() {
  return bar(foo());
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(test);
assertEquals([[1], [-1073741825]], test(foo, bar));
__native_OptimizeFunctionOnNextCall(test);
assertEquals([[1], [-1073741825]], test(foo, bar));
