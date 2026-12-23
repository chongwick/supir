function main() {

  function func(arr) {
    for (let i = 0; i < 256; i++) {
      arr[i] = x;
      var x = i;
      for (let j = 0; j < 8; j++) {
          x >>= 1;
      }
      arr[i] = x;
    }
  }

  __native_PrepareFunctionForOptimization(func);
  var arr = [];
  for (let i = 0; i < 256; ++i) { arr[i] = i; }
  func(arr);
}

main();
main();
