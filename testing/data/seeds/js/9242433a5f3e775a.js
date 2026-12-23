function foo() {
  obj = Object();
  obj.x = Math.floor();
  return obj.x;
}

__native_EnsureFeedbackVectorForFunction(foo);
assertNotEquals(undefined, foo());
assertNotEquals(undefined, foo());
