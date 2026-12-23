function Wrapper(val) {
  this.f = val;
}

function test() {
  const wrapper = new Wrapper(0);

  for (let i = 0; i < 2; i++) {

    for (let j = 0; j < 2; j++) {
      let cur = wrapper.f;
      wrapper.f = 100;
    }

    wrapper.f = 42;
  }
}

__native_PrepareFunctionForOptimization(Wrapper);
__native_PrepareFunctionForOptimization(test);
test();

__native_OptimizeFunctionOnNextCall(test);
test();
