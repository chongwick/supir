var glob_str = "a" + "b".repeat(50); // non-internalized SeqOneByteString constant

function bar(x, y, cond) {
  if (cond) {
    glob_str = x;
    y === "world";
    glob_str = x;
  }
}

function foo(x, run_store) {
  let x_orig = x;
  return bar(x_orig, x_orig, run_store);
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);

for (let i = 0; i < 40; i++) {
  foo();
}
bar(glob_str, "world", true);

__native_OptimizeMaglevOnNextCall(foo);
foo();
