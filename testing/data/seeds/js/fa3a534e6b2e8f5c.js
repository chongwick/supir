function delete_prop_strict(o) {
  'use strict';
  delete o.x;
}

let o = { x : 25, y : 42 };

__native_PrepareFunctionForOptimization(delete_prop_strict);
delete_prop_strict(o);
assertEquals({y:42}, o);

o.x = 25;
__native_OptimizeFunctionOnNextCall(delete_prop_strict);
delete_prop_strict(o);
assertEquals({y:42}, o);
assertOptimized(delete_prop_strict);
