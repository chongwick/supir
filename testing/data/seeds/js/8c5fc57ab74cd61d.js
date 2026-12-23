function createContainer() {
  let registry = [];
  return {
    register() {
      registry.push(1);
    },
    process() {
      this.register();
    }
  };
}
function test() {
    let container = createContainer();
    container.process();
}

__native_PrepareFunctionForOptimization(test);
for (let i = 0; i < 11; i++) { test(); }
__native_OptimizeFunctionOnNextCall(test);
test();
