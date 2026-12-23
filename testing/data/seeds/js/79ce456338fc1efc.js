length = 1 << 16;
a = new Array(length);

function insert_element(key) {
  a[key] = 42;
};
__native_PrepareFunctionForOptimization(insert_element);
insert_element(1);
__native_OptimizeFunctionOnNextCall(insert_element);
insert_element(new Object());
count = 0;
for (var i = 0; i < length; i++) {
  if (a[i] != undefined) count++;
}
assertEquals(1, count);
