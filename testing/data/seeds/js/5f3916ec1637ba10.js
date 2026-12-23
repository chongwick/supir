function Fuu() {
  this.x = this.x.x;
};
__native_PrepareFunctionForOptimization(Fuu);
Fuu.prototype.x = {
  x: 1
};
new Fuu();
new Fuu();
__native_OptimizeFunctionOnNextCall(Fuu);
new Fuu();
