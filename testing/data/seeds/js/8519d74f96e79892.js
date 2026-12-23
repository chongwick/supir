function make_callee() {
  let vars = "";
  let code = `(function() { ${vars} return function callee() {
  }; })()`;
  return eval(code);
}
const global_callee = make_callee();
function mycall(f) {
  return f();
}
function get_f(flag) {
  let s = 0;
  for(let i=0; i<100; i++) s++;
  return flag ? global_callee : global_callee;
}
function foo() {
  let f = get_f();
  return mycall(f);
}
__native_PrepareFunctionForOptimization(mycall);
__native_PrepareFunctionForOptimization(foo);
mycall(() =>{length: 1});
foo();
__native_OptimizeFunctionOnNextCall(foo);
"Result: " + foo();
