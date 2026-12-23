const test_maglev_source_vt_ff = eval(
    '(function test_maglev_source_vt_ff(x) {\x0b let s = x + 1;\x0c return s; })');
__native_PrepareFunctionForOptimization(test_maglev_source_vt_ff);
test_maglev_source_vt_ff(1);
test_maglev_source_vt_ff(2);
__native_OptimizeMaglevOnNextCall(test_maglev_source_vt_ff);
test_maglev_source_vt_ff(3);

// 2. Object literal and class method names with quotes, backslashes,
// newlines, and control characters, including Maglev inlined deopt frames.
const methodHolder = {
  'lit"fn\n\x01'(x) {
    return x + 1;
  }
};
class MethodClass {
  'cls"fn\n\x01'(x) {
    return x + 2;
  }
}
const methodInstance = new MethodClass();
function test_maglev_inlined_names(x) {
  return methodHolder['lit"fn\n\x01'](x) +
      methodInstance['cls"fn\n\x01'](x);
}
__native_PrepareFunctionForOptimization(methodHolder['lit"fn\n\x01']);
__native_PrepareFunctionForOptimization(MethodClass.prototype['cls"fn\n\x01']);
__native_PrepareFunctionForOptimization(test_maglev_inlined_names);
test_maglev_inlined_names(1);
test_maglev_inlined_names(2);
__native_OptimizeMaglevOnNextCall(test_maglev_inlined_names);
test_maglev_inlined_names(3);

// 3. UTF-8 characters in JS function name (Maglev disassembly).
const utf8Holder = {
  'test_maglev_caf\u00e9'(x) {
    return x + 1;
  }
};
const utf8Fn = utf8Holder['test_maglev_caf\u00e9'];
__native_PrepareFunctionForOptimization(utf8Fn);
utf8Fn(1);
utf8Fn(2);
__native_OptimizeMaglevOnNextCall(utf8Fn);
utf8Fn(3);
