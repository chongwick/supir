var t = 0;
function burn() {
  i = [t, 1];
  var M = [i[0], Math.cos(t) + i[7074959]];
  t += .05;
};
__native_PrepareFunctionForOptimization(burn);
for (var j = 0; j < 5; j++) {
  if (j == 2) __native_OptimizeFunctionOnNextCall(burn);
  burn();
}
