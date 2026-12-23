class Base {}
class Subclass extends Base {
  constructor() {
    __native_DeoptimizeNow();
    super();
  }
}
__native_PrepareFunctionForOptimization(Subclass);
new Subclass();
new Subclass();
__native_OptimizeFunctionOnNextCall(Subclass);
new Subclass();
