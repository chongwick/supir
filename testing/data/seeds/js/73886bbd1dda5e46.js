function foo(){
  // __proto__ is a setter that is defined to return undefined.
  return __proto__ = 5;
}
assertEquals(foo(), 5);
assertEquals(foo(), 5);

__native_EnsureFeedbackVectorForFunction(foo);
assertEquals(foo(), 5);
assertEquals(foo(), 5);

__native_CompileBaseline(foo);
assertEquals(foo(), 5);
assertEquals(foo(), 5);
