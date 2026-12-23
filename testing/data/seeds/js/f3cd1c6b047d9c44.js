let additional_input_count = 2**16-1-12-3;
let fun_str = 'function foo(should_return, a';
for (let i = 0; i < additional_input_count; i++) {
  fun_str += `, v${i}`;
}
fun_str += `) {
  let s1 = a + a;
  let s2 = s1 + a;
  let s3 = s2 + a;
  let s4 = s3 + a;
  let s5 = s4 + a;
  let s6 = s5 + a;
  let s7 = s6 + a;
  let s8 = s7 + a;
  let s9 = s8 + a;
  let s10 = s9 + a;
  let s11 = s10 + a;
  let s12 = s11 + a;
  if (should_return) {
    // We won't record feedback for this, which means that
    // we'll have an unconditional deopt here.
    return s12 + a;
  }
}`;

eval(fun_str);

__native_PrepareFunctionForOptimization(foo);
foo(false, "a");
foo(false, "a");

__native_OptimizeFunctionOnNextCall(foo);
foo(false, "a");
assertOptimized(foo);

// Passing `true` to `foo`, which will cause it to return the string (and,
// deopt, since we didn't record feedback for this.
assertEquals("aaaaaaaaaaaaaa", foo(true, "a"));
