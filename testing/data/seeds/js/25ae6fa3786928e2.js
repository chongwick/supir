function f2() {
  const v3 = { 4294967295: "nop" };
  // Add a non-enumerable element.
  Object.defineProperty(v3, "42", { configurable: true, value: 0 });
  v3.a = "nop";
  return v3;
}
const v6 = f2();
function f7(a8) {
  a8.f = 0;
  for (const v9 in a8) {
      delete a8.a;
      gc();
  }
}
f7(f2());
