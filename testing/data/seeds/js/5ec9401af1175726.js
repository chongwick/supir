const arr = [];

async function f() {
  try {
  } finally {
    return arr.push("b");
  }
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f().then();
