const s = new Set();

function foo(s) {
  const i = s[Symbol.iterator]();
  i.next();
  return i;
};
__native_PrepareFunctionForOptimization(foo);
console.log(foo(s));
console.log(foo(s));
__native_OptimizeFunctionOnNextCall(foo);
console.log(foo(s));
