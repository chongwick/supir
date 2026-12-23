let subject = null;

function makeExternal(s) {
  const str = createExternalizableString(s);
  externalizeString(str, true);
  return str;
}

function indexOfAndDropSubject(search) {
  const s = subject;
  subject = null;
  // Make the allocation that flattens {search} trigger a GC.
  __native_SimulateNewspaceFull();
  return s.indexOf(search);
}

__native_PrepareFunctionForOptimization(indexOfAndDropSubject);
for (let i = 0; i < 3; i++) {
  subject = makeExternal('a'.repeat(64));
  indexOfAndDropSubject('b' + 'c');
}
__native_OptimizeFunctionOnNextCall(indexOfAndDropSubject);

subject = makeExternal('A'.repeat(20 * 1024));
// A cons string, so that indexOf has to flatten it.
const search = 'B'.repeat(1024) + 'C'.repeat(1024);
assertEquals(-1, indexOfAndDropSubject(search));
