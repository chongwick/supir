function boom() {
  function getargs() {
    return arguments;
  }
  function f(ar, p) {
    ar[p] = 5.5;
  }
  let arr = getargs(1, 2, 3, 45);
  arr.a1 = 6.6;
  __native_PrepareFunctionForOptimization(f);
  f(arr, 'a1');
  f([5,6,7], 5);
  f(arr, 4);

  return arr[5];
}
boom();
