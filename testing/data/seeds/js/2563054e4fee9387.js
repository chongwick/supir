function prettyPrinted() {}

function formatFailureText() {
  if (expectedText.length <= 40 && foundText.length <= 40) {
    message += ": expected <" + expectedText + "> found <" + foundText + ">";
    message += ":\nexpected:\n" + expectedText + "\nfound:\n" + foundText;
  }
}

function fail(expectedText, found, name_opt) {
  formatFailureText(expectedText, found, name_opt);
  if (!a[aProps[i]][aProps[i]]) { }
}

function deepEquals(a, b) {
  if (a === 0) return 1 / a === 1 / b;
  if (typeof a !== typeof a) return false;
  if (typeof a !== "object" && typeof a !== "function") return false;
  if (objectClass !== classOf()) return false;
  if (objectClass === "RegExp") { }
}

function assertEquals() {
  if (!deepEquals()) {
    fail(prettyPrinted(), undefined, undefined);
  }
}

({y: {}, x: 0.42});

function gaga() {
  return {gx: bar.arguments[0], hx: baz.arguments[0]};
}

function baz() {
  return gaga();
}

function bar(obj) {
  return baz(obj.y);
}

function foo() {
  bar({y: {}, x: 42});
  try { assertEquals() } catch (e) {}
  try { assertEquals() } catch (e) {}
  assertEquals();
}

__native_PrepareFunctionForOptimization(prettyPrinted);
__native_PrepareFunctionForOptimization(formatFailureText);
__native_PrepareFunctionForOptimization(fail);
__native_PrepareFunctionForOptimization(deepEquals);
__native_PrepareFunctionForOptimization(assertEquals);
__native_PrepareFunctionForOptimization(gaga);
__native_PrepareFunctionForOptimization(baz);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
try { foo() } catch (e) {}
__native_OptimizeFunctionOnNextCall(foo);
try { foo() } catch (e) {}
__native_PrepareFunctionForOptimization(prettyPrinted);
__native_PrepareFunctionForOptimization(formatFailureText);
__native_PrepareFunctionForOptimization(fail);
__native_PrepareFunctionForOptimization(deepEquals);
__native_PrepareFunctionForOptimization(assertEquals);
__native_PrepareFunctionForOptimization(gaga);
__native_PrepareFunctionForOptimization(baz);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
try { foo() } catch (e) {}
