function delete_prop_sloppy(o) {
  delete o.y;
}

o = { x : 25, y : 42 };
__native_PrepareFunctionForOptimization(delete_prop_sloppy);
delete_prop_sloppy(o);
assertEquals({x:25}, o);

o.y = 42;
__native_OptimizeFunctionOnNextCall(delete_prop_sloppy);
delete_prop_sloppy(o);
assertEquals({x:25}, o);
assertOptimized(delete_prop_sloppy);
