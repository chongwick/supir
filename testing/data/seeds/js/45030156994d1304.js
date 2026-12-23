function makeChain(tag) {
  return new Function('a, b, c, d, e',
                      'var s = (a|0) + (b|0) + (c|0) + (d|0) + (e|0);' +
                      'var m = s * 1000003;' +
                      'return m | 0;  //' + tag);
}

// Identical `new Function` sources share a SharedFunctionInfo, so each copy
// needs a distinct body.
const reference = makeChain('ref');
__native_NeverOptimizeFunction(reference);
const chain = makeChain('opt');

// Warm up with heap numbers, so that `| 0` keeps accepting them, with sums
// that stay Smi sized, so the additions keep SignedSmall feedback and become
// Int32AddWithOverflow, and with a product that does not, so the
// multiplication gets Number feedback and becomes Float64Multiply.
__native_PrepareFunctionForOptimization(chain);
for (let i = 0; i < 100; i++) chain(400.5, 400.5, 400.5, 400.5, 400.5);
__native_OptimizeMaglevOnNextCall(chain);
chain(400.5, 400.5, 400.5, 400.5, 400.5);

const v = 2147483647.5;
assertEquals(reference(v, v, v, v, v), chain(v, v, v, v, v));
