function F1() { }

function bar(str) {
  str.toLocaleUpperCase();
  F1 + str;
  return bar;
}

__native_PrepareFunctionForOptimization(bar);
bar("abc");
try { bar(bar); } catch(e) {}

function foo() {
  const arr = [1347035734,-2];
  arr.slice(0, 0).forEach(bar);

  const proxy = new Proxy(arr, {});
  return proxy.pop();
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();

__native_OptimizeMaglevOnNextCall(foo);
foo();
