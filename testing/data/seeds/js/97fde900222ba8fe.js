function fastaRandom(n, table) {
  var line = new Array(5);
  while (n > 0) {
    if (n < line.length) line = new Array(n);
    __native_OptimizeOsr();
    line[0] = n;
    n--;
    __native_PrepareFunctionForOptimization(fastaRandom);
  }
}

print("---BEGIN 1");
__native_PrepareFunctionForOptimization(fastaRandom);
assertEquals(undefined, fastaRandom(6, null));
print("---BEGIN 2");
__native_PrepareFunctionForOptimization(fastaRandom);
assertEquals(undefined, fastaRandom(6, null));
print("---END");
