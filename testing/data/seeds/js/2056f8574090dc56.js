(function() {
  var X = 5;
  var Y = 10;
  function F() {}
  F.prototype.max = function() {
    return X > Y ? X : Y;
  }
  F.prototype.run = function() {
    return this.max();
  }
  var f = new F();
  __native_PrepareFunctionForOptimization(f.run);
  for (var i=0; i<5; i++) f.run();
  __native_OptimizeFunctionOnNextCall(f.run);
  assertEquals(10, f.run());
})();
