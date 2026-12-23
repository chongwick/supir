(function() { var a = 10; a++; })();

function opt_me() {
  deopt();
}

// Make sure we don't inline this function
__native_NeverOptimizeFunction(deopt);
function deopt() {
  __native_DeoptimizeFunction(opt_me);
  gc();
}


opt_me();
