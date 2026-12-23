function SingleLoop() {
  for (var a = 0; a < 2; a++) {
    try { throw 'The exception should have been caught.'; }
    catch(e) {}
    for (var b = 0; b < 1; b++) {
      __native_OptimizeOsr();
      __native_PrepareFunctionForOptimization(SingleLoop);
    }
  }
}
__native_PrepareFunctionForOptimization(SingleLoop);


// These function could also fail if the exception handlers are not updated at
// the right time: a JSStackCheck gets created for the print, just after the
// bytecode for the while LoopHeader. If the OSR phase did not exit properly
// the exception before visiting the bytecode for the print, it will fail
// because some IfSuccess gets created for nothing (the IfException will
// become dead code and removed).
function EmptyBody() {
  try {; } catch(e) {; }
  var a = 0;
  while (1) {
    __native_OptimizeOsr();
    print("foo");

    if (a == 1) break;
    a++;
    __native_PrepareFunctionForOptimization(EmptyBody);
  }
}
__native_PrepareFunctionForOptimization(EmptyBody);

function NestedLoops() {
  for (var a = 0; a < 2; a++) {
    try {; } catch(e) {; }
    __native_OptimizeOsr();
    var b = 0;
    while (1) {
      print("bar");

      if (b == 1) break;
      b++;
    }
    __native_PrepareFunctionForOptimization(NestedLoops);
  }
}
__native_PrepareFunctionForOptimization(NestedLoops);


SingleLoop();
EmptyBody();
NestedLoops();
