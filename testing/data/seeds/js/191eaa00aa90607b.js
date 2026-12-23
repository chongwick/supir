function f3() {
  __native_DebugTraceMinimal();
}

function f2() {
  f3();
}

function f1() {
  f2();
}

f1();
