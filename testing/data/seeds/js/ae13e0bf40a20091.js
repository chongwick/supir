function ConstructorA() {
  this.f = 42;
}

function ConstructorB() {
  this.f = 42;
}

function Wrapper(val) {
  this.f = val;
}

function test_while(cond) {
  const o1 = new ConstructorA();
  const o2 = new ConstructorB();

  const wrapper = new Wrapper(0);

  for (let i = 0; i < 3; i++) {
    let j = 0;
    if (cond) {
      wrapper.f = o1;
    } else {
      wrapper.f = o2;
    }

    while (j < 5) {
      let cur = wrapper.f;
      wrapper.f = 0;
      j++;
    }
  }
}

__native_PrepareFunctionForOptimization(ConstructorA);
__native_PrepareFunctionForOptimization(ConstructorB);
__native_PrepareFunctionForOptimization(Wrapper);
__native_PrepareFunctionForOptimization(test_while);
test_while(true);
test_while(false);
__native_OptimizeFunctionOnNextCall(test_while);
test_while(true);
