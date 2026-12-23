function F0() {
  try { new F0(); } catch (e) {}
}

__native_PrepareFunctionForOptimization(F0);
new F0();

corrupt(F0, 1494921241);

__native_OptimizeFunctionOnNextCall(F0);
new F0();


function corrupt(obj) {
  let buffer = new Sandbox.MemoryView(0, 0x100000000);
  let memory = new DataView(buffer);

  const kJSFunctionSfiOffset = Sandbox.getFieldOffset(
      Sandbox.getInstanceTypeIdFor('JS_FUNCTION_TYPE'), 'shared_function_info');
  const kSfiUntrustedFunctionDataOffset = Sandbox.getFieldOffset(
      Sandbox.getInstanceTypeIdFor('SHARED_FUNCTION_INFO_TYPE'),
      'untrusted_function_data');

  let addr =
      memory.getUint32(Sandbox.getAddressOf(obj) + kJSFunctionSfiOffset, true) - 1;
  memory.setUint32(addr + kSfiUntrustedFunctionDataOffset, 0x42, true);
}
