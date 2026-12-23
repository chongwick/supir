function foo() {
  var a = [''];
  print(a[0]);
  return a;
}

function bar(a) {
  a[0] = 'bazinga!';
};
__native_PrepareFunctionForOptimization(bar);
for (var i = 0; i < 5; i++) bar([]);

__native_OptimizeFunctionOnNextCall(bar);
bar(foo());
assertEquals([''], foo());
