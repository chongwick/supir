let escape;
function makeChain(tag) {
  return new Function('a, b',
                      'var x = (a|0) + 1;' +
                      'var y = (b|0) + 1;' +
                      'var small = x + (-4294967296);' +
                      'var big = y + 9007197107257343;' +
                      'var sum = small + big;' +
                      'escape = big;' +
                      'return sum | 0;  //' + tag);
}

// Identical `new Function` sources share a SharedFunctionInfo, so each copy
// needs a distinct body.
const reference = makeChain('ref');
__native_NeverOptimizeFunction(reference);
const chain = makeChain('opt');

// Warm up with heap numbers, so that `| 0` keeps accepting them, and with
// small values, so the additions stay in the Int32 range they are built from.
__native_PrepareFunctionForOptimization(chain);
chain(1.5, 1.5);
__native_OptimizeMaglevOnNextCall(chain);
chain(1.5, 1.5);

assertEquals(reference(2147483646, 2), chain(2147483646, 2));
assertEquals(2 + 1 + 9007197107257343, escape);
