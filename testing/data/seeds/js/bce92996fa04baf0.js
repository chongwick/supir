const obj = {aaaaaaaaaaaaa: 42};

function f(s, cond) {
  // The key check compares string contents, so strings other than the
  // internalized key pass it.
  obj[s];
  // Both operands are long enough for the result to be a ConsString.
  const t = cond ? 'bbbbbbbbbbbbb' : 'ccccccccccccc';
  return s + t;
}

__native_PrepareFunctionForOptimization(f);
f('aaaaaaaaaaaaa', false);
f('aaaaaaaaaaaaa', true);
__native_OptimizeMaglevOnNextCall(f);
f('aaaaaaaaaaaaa', false);

const two_byte = createExternalizableTwoByteString('aaaaaaaaaaaaa');
assertFalse(isOneByteString(two_byte));
const cons = f(two_byte, false);
// The encoding of a ConsString must match its parts: rebuilding it from them
// must not change it.
assertEquals(
    isOneByteString(cons), isOneByteString(createExternalizableString(cons)));
// Let the heap verifier see the ConsString before the comparison below
// flattens it.
gc();
assertEquals('aaaaaaaaaaaaaccccccccccccc', cons);
