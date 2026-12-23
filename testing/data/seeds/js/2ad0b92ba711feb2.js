function makeDeepCons() {
  let s = "aaaaaaaaaaaaa";
  for (let i = 0; i < 900; i++) {
    s += "b";
  }
  return s;
}

const strings = [];
const props = [];
for (let i = 0; i < 50; i++) {
  const s = makeDeepCons();
  strings.push(s);
  const name = "s" + i;
  Object.defineProperty(globalThis, name, { value: s, writable: false });
  props.push(name);
}

const foo = new Function("return [" + props.join(", ") + "];");

__native_PrepareFunctionForOptimization(foo);
assertEquals(strings, foo());

if (__native_IsMaglevEnabled() && __native_IsConcurrentRecompilationSupported() &&
    (__native_GetOptimizationStatus(foo) &
     V8OptimizationStatus.kOptimizeMaglevOptimizesToTurbofan) === 0) {
  __native_BlockAt("MaglevDeadCodeMarking", 1000);
  __native_OptimizeMaglevOnNextCall(foo, "concurrent");
  foo();
  if (!__native_ActiveTierIsMaglev(foo) &&
      __native_WaitUntilBlocked("MaglevDeadCodeMarking", 1000)) {
    __native_Resume("MaglevDeadCodeMarking");
    for (const s of strings) {
      __native_FlattenString(s);
    }
  } else {
    __native_Resume("MaglevDeadCodeMarking");
  }
  __native_WaitForBackgroundOptimization();
  assertMaglevved(foo);
}

assertEquals(strings, foo());
