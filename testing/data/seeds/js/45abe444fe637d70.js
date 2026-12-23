{
  let log = [];
  const sym = Symbol('my-symbol');

  const obj = {
    [Symbol.toPrimitive](hint) {
      log.push(`toPrimitive hint: ${hint}`);
      return sym;
    }
  };

  function add_string_and_symbol_obj(o) {
    return "prefix-" + o;
  }

  __native_PrepareFunctionForOptimization(add_string_and_symbol_obj);

  // Test non-optimized code.
  log = [];
  assertThrows(() => add_string_and_symbol_obj(obj), TypeError);
  assertEquals(['toPrimitive hint: default'], log);

  __native_OptimizeFunctionOnNextCall(add_string_and_symbol_obj);

  // Test optimized code.
  log = [];
  assertThrows(() => add_string_and_symbol_obj(obj), TypeError);
  assertEquals(['toPrimitive hint: default'], log);

  // Also test with the object on the left.
  function add_symbol_obj_and_string(o) {
    return o + "-suffix";
  }

  __native_PrepareFunctionForOptimization(add_symbol_obj_and_string);

  log = [];
  assertThrows(() => add_symbol_obj_and_string(obj), TypeError);
  assertEquals(['toPrimitive hint: default'], log);

  __native_OptimizeFunctionOnNextCall(add_symbol_obj_and_string);

  log = [];
  assertThrows(() => add_symbol_obj_and_string(obj), TypeError);
  assertEquals(['toPrimitive hint: default'], log);
}
