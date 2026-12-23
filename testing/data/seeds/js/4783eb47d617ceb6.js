function deopt(f) {
  return { valueOf : function() { __native_DeoptimizeFunction(f); return 1.1; } };
}

function or_zero(o) {
  return o|0;
}

function multiply_one(o) {
  return +o;
}

function multiply_one_symbol() {
  return +Symbol();
}

assertThrows(multiply_one_symbol, TypeError);
assertEquals(1, or_zero(deopt(or_zero)));
assertEquals(1.1, multiply_one(deopt(multiply_one)));
