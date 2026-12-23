function trigger() {
  let box = { x: 1.1 };
  let o = { field: 1.1 };

  for (let i = 0; i < 2; i++) {
    o.field = box.x;

    for (let j = 0; j < 2; j++) {
      o.field = box.x;
    }

    box.x = {};
  }

  return o.field;
}

__native_PrepareFunctionForOptimization(trigger);
trigger();
trigger();

__native_OptimizeFunctionOnNextCall(trigger);
trigger();
