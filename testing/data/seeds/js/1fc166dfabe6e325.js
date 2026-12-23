var arr = new Array(2e5);

for (var i = 0; i < 10; i++) {
  arr[i] = i;
}

var arr2 = [...arr];
assertTrue(arr2.hasOwnProperty(10));
assertEquals(undefined, arr2[10]);
assertEquals(9, arr2[9]);
