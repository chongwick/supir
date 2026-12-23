var f = {apply: function(a, b) {}};

function test(a) {
  f.apply(this, arguments);
}

// Initialize ICs.
;
__native_PrepareFunctionForOptimization(test);
test(1);
test(1);

__native_OptimizeFunctionOnNextCall(test);

// Kaboom!
test(1);
