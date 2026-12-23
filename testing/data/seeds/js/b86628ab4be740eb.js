function a(b, c) {
  if (c != b) 'xxxxxxxxxxxxxxxxx' + c
}

__native_PrepareFunctionForOptimization(a);

(function () {
  a("", ".")
})();

(function () {
  for (d = 2000; d; --d) {
    e = "123";
  }
  a(3, e.length)
})();
