function f(restIsArray, rest) {
  var arr;
  if (typeof rest === "object" && (rest instanceof Array)) {
    arr = rest;
  } else {
    arr = arguments;
  }
  var i = arr.length;
  while (--i >= 0) arr[i];
  var arrIsArguments = (arr[1] !== rest);
  assertEquals(restIsArray, arrIsArguments);
}
__native_PrepareFunctionForOptimization(f);

__native_PrepareFunctionForOptimization(f);
f(false, 'b', 'c');
f(false, 'b', 'c');
f(false, 'b', 'c');
__native_OptimizeFunctionOnNextCall(f);
f(true, ['b', 'c']);
