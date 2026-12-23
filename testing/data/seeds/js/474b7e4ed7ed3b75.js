function __f_2(b, value) {
  b[1] = value;
}
function __f_9() {
 var arr = [1.5, 0, 0];
  // Call with a double, so the expected element type is double.
  __f_2(1.5);
  // Call with an object, which triggers transition from FAST_double
  // to Object for the elements type.
  __f_2(arr);
}
__f_9();
