var a = new Array(10);

function test_load_set_smi(a) {
  return a[0] = a[0] = 1;
}

test_load_set_smi(a);
test_load_set_smi(a);
test_load_set_smi(123);

function test_load_set_smi_2(a) {
  return a[0] = a[0] = 1;
};
__native_PrepareFunctionForOptimization(test_load_set_smi_2);
test_load_set_smi_2(a);
__native_OptimizeFunctionOnNextCall(test_load_set_smi_2);
test_load_set_smi_2(a);
test_load_set_smi_2(0);
__native_DeoptimizeFunction(test_load_set_smi_2);
__native_ClearFunctionFeedback(test_load_set_smi_2);

var b = new Object();

function test_load_set_smi_3(b) {
  return b[0] = b[0] = 1;
}

test_load_set_smi_3(b);
test_load_set_smi_3(b);
test_load_set_smi_3(123);

function test_load_set_smi_4(b) {
  return b[0] = b[0] = 1;
};
__native_PrepareFunctionForOptimization(test_load_set_smi_4);
test_load_set_smi_4(b);
__native_OptimizeFunctionOnNextCall(test_load_set_smi_4);
test_load_set_smi_4(b);
test_load_set_smi_4(0);
__native_DeoptimizeFunction(test_load_set_smi_4);
__native_ClearFunctionFeedback(test_load_set_smi_4);
