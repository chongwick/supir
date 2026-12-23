var cons_string = __native_ConstructConsString("", "aaaaaaaaaaaaaa");
new RegExp(cons_string);

// Same thing but using TF lowering.

function make_cons_string(s) {
  return s + 'aaaaaaaaaaaaaa';
};
__native_PrepareFunctionForOptimization(make_cons_string);
make_cons_string('');
__native_OptimizeFunctionOnNextCall(make_cons_string);
var cons_str = make_cons_string("");
new RegExp(cons_str);
