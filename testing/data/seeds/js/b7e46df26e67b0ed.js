function makeSeqString(bigInt) {
  return bigInt.toString();
}

let x = 2512n;
let s0 = makeSeqString(x);
let s1 = makeSeqString(x);
let s2 = makeSeqString(x);
let s3 = makeSeqString(x);

__native_InternalizeString(s0);
__native_InternalizeString(s1);
__native_InternalizeString(s2);
__native_InternalizeString(s3);

function opt(x) {
  let o = {};
  o[s0] = -x;
  o[s1] = -x;
  o[s2] = -x;
  o[s3] = -x;
  return o;
}

__native_PrepareFunctionForOptimization(opt);
opt(1234n);
__native_OptimizeMaglevOnNextCall(opt, "concurrent");
opt(1234n);

// Use a randomized delay (1-30ms) to scan the timing spectrum.
// This makes the test highly robust and machine-independent, as it has a
// high chance of hitting the microscopic race window on any CPU.
// This delay is intentionally randomized to maximize the chance of flakily
// catching issues on different machines and CI buildbots.
const delay = Math.floor(Math.random() * 30) + 1;
print("Using random delay: " + delay + " ms");

const start = performance.now();
while (performance.now() - start < delay) {}

gc({type: "major"});
