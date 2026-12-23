function smi_field() {
  // Assign twice to make the field non-constant.
  var o = {smi: 1};
  o.smi = 0;
  return o;
}

function check_smi_repr(o, d1, d2) {
  var s = o.smi;
  var d = d1 - d2;
  s = s + d;
  o.smi = s;
  return o;
};
__native_PrepareFunctionForOptimization(check_smi_repr);
var test = smi_field();
check_smi_repr(smi_field(), 5, 3);
check_smi_repr(smi_field(), 6, 2);
__native_OptimizeFunctionOnNextCall(check_smi_repr);
var val = check_smi_repr(smi_field(), 8, 1);
assertTrue(__native_HaveSameMap(val, test));

function tagged_smi_field() {
  var o = {'tag': false};
  o.tag = 10;
  return o;
}

function check_smi_repr_from_tagged(o, o2) {
  var t = o2.tag;
  o.smi = t;
  return o;
};
__native_PrepareFunctionForOptimization(check_smi_repr_from_tagged);
check_smi_repr_from_tagged(smi_field(), tagged_smi_field());
check_smi_repr_from_tagged(smi_field(), tagged_smi_field());
__native_OptimizeFunctionOnNextCall(check_smi_repr_from_tagged);
var val = check_smi_repr_from_tagged(smi_field(), tagged_smi_field());
assertTrue(__native_HaveSameMap(val, test));
var overflow = tagged_smi_field();
overflow.tag = 0x80000000;
var val = check_smi_repr_from_tagged(smi_field(), overflow);
