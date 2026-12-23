const arr = [1];
function foo() {
  arr.length = 0;
  arr[0] = 0;
  arr.shift(1);
  return 123;
}

Object.defineProperty(arr, 0, {
  get: foo
});

assertEquals(false, arr.includes(undefined));
assertEquals(-1, arr.indexOf(undefined));
