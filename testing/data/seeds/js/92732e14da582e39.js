const holder = { pad: null, y: null, prev: null };

function candidate() {
  let object;
  let sink = 0;
  let i = 0;
  while (true) {
    holder.prev = holder.y;
    object = { target: null };
    holder.y = object;
    if (i < 6) {
      object.target = 0x42;
      sink = sink ^ i ^ (sink << 1) ^ (sink << 2) ^ (sink << 3) ^ (sink << 4) ^
             (sink << 5) ^ (sink << 6) ^ (sink << 7) ^ (sink << 8) ^ (sink << 9) ^
             (sink << 10) ^ (sink << 11) ^ (sink << 12) ^ (sink << 13) ^
             (sink << 14) ^ (sink << 15);
      i = (i + 1) | 0;
    } else {
      break;
    }
  }
  object.target = 0x43;
  return [object, sink];
}

__native_PrepareFunctionForOptimization(candidate);
candidate();
candidate();

__native_OptimizeFunctionOnNextCall(candidate);
candidate();

assertEquals(0x42, holder.prev.target);
