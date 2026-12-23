function literals_sharing_test(warmup, optimize) {
  function closure() {
    // Ensure small array literals start in specific element kind mode.
    assertTrue(__native_HasSmiElements([]));
    assertTrue(__native_HasSmiElements([1]));
    assertTrue(__native_HasSmiElements([1, 2]));
    assertTrue(__native_HasDoubleElements([1.1]));
    assertTrue(__native_HasDoubleElements([1.1, 2]));

    var a = [1, 2, 3];
    if (warmup) {
      // Transition elements kind during warmup...
      assertTrue(__native_HasSmiElements(a));
      assertEquals(4, a.push(1.3));
    }
    // ... and ensure that the information about transitioning is
    // propagated to the next closure.
    assertTrue(__native_HasDoubleElements(a));
  };
  __native_PrepareFunctionForOptimization(closure);
  ;
  __native_EnsureFeedbackVectorForFunction(closure);
  if (optimize) __native_OptimizeFunctionOnNextCall(closure);
  closure();
}


function test() {
  var warmup = true;
  for (var i = 0; i < 3; i++) {
    print('iter: ' + i + ', warmup: ' + warmup);
    literals_sharing_test(warmup, false);
    warmup = false;
  }
  print("iter: " + i + ", opt: true");
  literals_sharing_test(warmup, true);
}

test();
