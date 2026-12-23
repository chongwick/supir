const kJSFunctionType = Sandbox.getInstanceTypeIdFor('JS_FUNCTION_TYPE');
const kSharedFunctionInfoOffset =
    Sandbox.getFieldOffset(kJSFunctionType, 'shared_function_info');
const memory = new DataView(new Sandbox.MemoryView(0, 0x100000000));

function donor(n, do_swap) {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    if (i === 20) do_swap();
    if (i === 21) __native_OptimizeOsr();
    sum += i;
  }
  return sum + ({a: 1}).a + ({b: 2}).b + ({c: 3}).c;
}

function victim(n, do_swap) {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    if (i === 20) do_swap();
    if (i === 21) __native_OptimizeOsr();
    sum += i;
  }
  return sum;
}

function swap_sfi() {
  const donor_sfi = memory.getUint32(
      Sandbox.getAddressOf(donor) + kSharedFunctionInfoOffset, true);
  memory.setUint32(
      Sandbox.getAddressOf(victim) + kSharedFunctionInfoOffset, donor_sfi,
      true);
}

__native_PrepareFunctionForOptimization(donor);
__native_PrepareFunctionForOptimization(victim);
donor(5, () => {});
victim(5, () => {});

victim(30, swap_sfi);
