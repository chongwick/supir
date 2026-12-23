let deopt_now = true;
deopt_now = false;

// Neither branch returns normally during compilation: the untaken `if` branch
// emits an unconditional soft deopt and the `else` branch throws, so when
// inlined at the start of `mid`, the rest of `mid` is unreachable in `outer`
// and `mid` only appears as a parent frame in `outer`'s deopt frame chains.
function inner_deopt() {
  if (deopt_now) {
    return deopt_now.prop;
  }
  throw "warmup";
}

function nop() {}

// After `inner_deopt` deoptimizes and returns into the materialized `mid`
// frame, `mid` OSRs to Sparkplug on its loop backedge and pushes 2,000
// outgoing call arguments without a per-call stack check.
const many_args = new Array(2000).fill("0").join(",");
const mid = new Function("call_inner", "inner_deopt", "nop", `
  if (call_inner) {
    inner_deopt();
  }
  for (let i = 0; i < 2; i++) {}
  nop(${many_args});
`);

function outer() {
  mid(true, inner_deopt, nop);
}

__native_CompileBaseline(mid);
__native_PrepareFunctionForOptimization(inner_deopt);
__native_PrepareFunctionForOptimization(mid);
__native_PrepareFunctionForOptimization(outer);

mid(false, inner_deopt, nop);
try {
  outer();
} catch (e) {}

__native_OptimizeFunctionOnNextCall(outer);
try {
  outer();
} catch (e) {}
deopt_now = true;

function run_near_stack_limit() {
  try {
    run_near_stack_limit();
  } catch (e) {
    outer();
  }
}
try {
  run_near_stack_limit();
} catch (e) {}
