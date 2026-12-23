function f() {
  return globalThis;
}
class C extends f {
  ["vvv"] = 5;
  vv = 5;
}
new C();
for (i = 0; i < 20; i++) {
  new C();
}
