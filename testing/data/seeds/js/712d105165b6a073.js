function g() {}

var count = 0;
function f() {
  try {
    f();
  } catch(e) {
    print(e.stack);
  }
  if (count < 100) {
    count++;
    __native_DebugGetLoadedScriptIds();
  }
}
f();
g();
