const one_byte = 'AAAAAAAA';
const two_byte = 'ሴሴሴሴሴሴሴሴ';

const one_byte_cons = __native_ConstructConsString(one_byte, one_byte);
const two_byte_cons = __native_ConstructConsString(two_byte, two_byte);

function foo(str) {
  // Create ConsString without constant map.
  const cons = str + 'XXXXXXXX';
  return cons + cons;
}

function test() {
  assertTrue(__native_HaveSameMap(one_byte_cons, foo(one_byte)));
  assertTrue(__native_HaveSameMap(two_byte_cons, foo(two_byte)));
}

__native_PrepareFunctionForOptimization(foo);
test();
__native_OptimizeFunctionOnNextCall(foo);
test();
