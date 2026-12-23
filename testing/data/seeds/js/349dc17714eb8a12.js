const dummy_obj = {};
dummy_obj.my_property = 'some HeapObject';
dummy_obj.my_property = 'some other HeapObject';

function gaga() {
  const obj = {};
  // Store a HeapNumber and then a Smi.
  // This must happen in a loop, even if it's only 2 iterations:
  for (let j = -3_000_000_000; j <= -1_000_000_000; j += 2_000_000_000) {
    obj.my_property = j;
  }
  // Trigger (soft) deopt.
  if (!__native_IsBeingInterpreted()) obj + obj;
}

__native_PrepareFunctionForOptimization(gaga);
gaga();
gaga();
__native_OptimizeFunctionOnNextCall(gaga);
gaga();
