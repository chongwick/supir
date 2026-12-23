function get_a() {
  return 'aaaaaaaaaaaaaa';
}
function get_b() {
  return 'bbbbbbbbbbbbbb';
}

function get_string() {
  return get_a() + get_b();
}

function prefix(s) {
  return s + get_string();
};
__native_PrepareFunctionForOptimization(prefix);
prefix("");
prefix("");
__native_OptimizeFunctionOnNextCall(prefix);
var s = prefix("");
assertFalse(s === "aaaaaaaaaaaaaabbbbbbbbbbbbbc");
