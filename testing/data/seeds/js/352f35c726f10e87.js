var count = 1e5;
var arr = new Array(count);
assertFalse(__native_HasDoubleElements(arr));
for (var i = 0; i < count; i++) {
  arr[i] = 0;
}
assertFalse(__native_HasDoubleElements(arr));
assertTrue(__native_HasSmiElements(arr));
