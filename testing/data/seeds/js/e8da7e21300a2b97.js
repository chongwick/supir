(function() { var a = 10; a++; })();

function opt_me() {
  deopt();
}

function deopt() {
  // Make sure we don't inline this function
  try { var a = 42; } catch(o) {};
  __native_DeoptimizeFunction(opt_me);
  gc();
}


opt_me();
