var calls = 0;

var num = new Number;
num.toString = function() {
  calls++;
  return '';
};
num.valueOf = function() {
  assertUnreachable();
};

JSON.stringify('', [num]);
assertEquals(1, calls);
