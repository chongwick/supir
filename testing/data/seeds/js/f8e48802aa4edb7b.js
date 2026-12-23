const kOffsetOfPropertyX = 12;

const holder = { x: 1.1 };
const heap_number =
    Sandbox.dereferenceTaggedPointerField(holder, kOffsetOfPropertyX);

// Corrupt the kConst double field's HeapNumber with the hole NaN bit pattern.
const kHoleNaN =
    (BigInt(__native_GetHoleNaNUpper()) << 32n) | BigInt(__native_GetHoleNaNLower() >>> 0);
Sandbox.corruptObjectField(heap_number, 'value', kHoleNaN, 64);

let test_id = 0;
function test(optimize) {
  const opt = (0, eval)(`(function opt_${test_id++}(deopt) {
    const arr = new Array({}, holder.x);
    const obj = { val: holder.x };
    const holey_doubles = [1.1, , 2.2];
    if (deopt) {
      deopt.z;
      return [arr, obj, holey_doubles];
    }
    return 0;
  })`);

  __native_PrepareFunctionForOptimization(opt);
  for (let i = 0; i < 10; i++) opt(false);
  optimize(opt);
  const [arr, obj, holey_doubles] = opt({ z: 1 });
  assertTrue(Number.isNaN(arr[1]));
  assertTrue(Number.isNaN(obj.val));
  assertFalse(1 in holey_doubles);
  assertEquals(undefined, holey_doubles[1]);
}

test(fn => __native_OptimizeMaglevOnNextCall(fn));
test(fn => __native_OptimizeFunctionOnNextCall(fn));
